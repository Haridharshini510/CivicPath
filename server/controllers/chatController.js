import { callLLM } from "../services/llmService.js";
import { SYSTEM_PROMPT } from "../utils/promptBuilder.js";
import ChatLog from "../models/ChatLog.js";
import KnowledgeSource from "../models/KnowledgeSource.js";

const REFUSED_PATTERNS = [
  /write.*speech.*for (party|candidate|election campaign)/i,
  /create.*propaganda/i,
  /help.*win.*election/i,
  /targeted.*political.*persuasion/i,
  /attack.*opponent/i,
  /make.*people vote for/i,
];

function isRefusedRequest(question) {
  return REFUSED_PATTERNS.some((p) => p.test(question));
}

/**
 * Step 1 — RAG: query MongoDB knowledge base for relevant chunks.
 * Uses MongoDB full-text search on title, content, and tags.
 */
async function retrieveContext(question) {
  try {
    const chunks = await KnowledgeSource.find(
      { $text: { $search: question } },
      { score: { $meta: "textScore" } }
    )
      .sort({ score: { $meta: "textScore" } })
      .limit(3)
      .lean();

    return chunks;
  } catch (err) {
    console.warn("RAG retrieval failed (MongoDB may be empty — run npm run seed):", err.message);
    return [];
  }
}

/**
 * Step 2 — Format retrieved chunks into a structured context block
 * that Gemini can read, cite from, and prioritise over its own training.
 */
function buildContextString(chunks) {
  if (!chunks || chunks.length === 0) return "";

  return chunks
    .map(
      (c, i) =>
        `[SOURCE ${i + 1}]\n` +
        `Title: ${c.title}\n` +
        `Provider: ${c.sourceName || "Election Commission of India"}\n` +
        `URL: ${c.sourceUrl || "https://eci.gov.in"}\n` +
        `Category: ${c.category}\n\n` +
        `${c.content.trim()}`
    )
    .join("\n\n---\n\n");
}

export const handleChat = async (req, res) => {
  const startTime = Date.now();
  const { question, sessionId } = req.body;

  if (!question || typeof question !== "string" || question.trim().length === 0) {
    return res.status(400).json({ error: "Question is required" });
  }

  const trimmedQuestion = question.trim().slice(0, 1000);

  if (isRefusedRequest(trimmedQuestion)) {
    return res.json({
      answer:
        "I can help explain election rules and voting procedures, but I can't help create targeted political persuasion content or campaign material. Is there something about the election process I can explain for you?",
      sources: [],
      hadContext: false,
    });
  }

  try {
    // ── Step 1: Retrieve relevant knowledge from MongoDB (RAG) ──────────────
    const ragChunks = await retrieveContext(trimmedQuestion);
    const contextString = buildContextString(ragChunks);
    const hadRagContext = ragChunks.length > 0;

    if (hadRagContext) {
      console.log(
        `RAG: ${ragChunks.length} chunk(s) found for: "${trimmedQuestion.slice(0, 60)}..."`
      );
      ragChunks.forEach((c, i) => console.log(`  [${i + 1}] ${c.title}`));
    } else {
      console.log(`RAG: No chunks found — falling back to Gemini live web search`);
    }

    // ── Step 2: Call Gemini LLM with context injected ──────────────────────
    // If RAG found chunks, they are passed as context.
    // Gemini's googleSearch tool also stays active as a live-web fallback.
    let llmResult;
    try {
      llmResult = await callLLM(SYSTEM_PROMPT, trimmedQuestion, contextString);
    } catch (llmError) {
      console.error("LLM error:", llmError.message);
      if (llmError.response?.data) {
        console.error("LLM error details:", JSON.stringify(llmError.response.data));
      }

      if (llmError.response?.status === 503) {
        return res.status(503).json({
          error: "The AI model is loading. Please wait 20-30 seconds and try again.",
        });
      }
      if (llmError.response?.status === 401) {
        return res.status(401).json({
          error: "Invalid Gemini/Google API credentials. Check your server/.env file.",
        });
      }
      throw llmError;
    }

    const answer = llmResult?.answer || "";
    const responseTime = Date.now() - startTime;

    // ── Step 3: Merge sources — RAG chunks first, then any live web results ─
    // RAG sources are official ECI links from the knowledge base.
    // Live web sources come from Gemini's googleSearch grounding metadata.
    const ragSources = ragChunks.map((c) => ({
      title: c.title,
      url: c.sourceUrl,
      sourceName: c.sourceName || "Election Commission of India",
      category: c.category,
    }));

    // Deduplicate: only add live web sources that aren't already in RAG sources
    const liveSources = (llmResult?.sources || []).filter(
      (s) => !ragSources.some((r) => r.url === s.url)
    );

    const sources = [...ragSources, ...liveSources];
    const hadContext = hadRagContext || sources.length > 0;

    // ── Step 4: Log to MongoDB ──────────────────────────────────────────────
    try {
      await ChatLog.create({
        userQuestion: trimmedQuestion,
        retrievedSources: sources.map((s) => ({
          title: s.title,
          url: s.url,
          sourceName: s.sourceName,
          category: s.category,
          relevanceScore: 1,
        })),
        answer,
        responseTime,
        hadContext,
        sessionId: sessionId || null,
      });
    } catch (logErr) {
      console.warn("Chat log save failed:", logErr.message);
    }

    return res.json({
      answer,
      sources,
      hadContext,
      responseTime,
    });
  } catch (err) {
    console.error("Chat controller error:", err.message);
    return res.status(500).json({
      error: "Something went wrong. Please try again.",
      details: process.env.NODE_ENV === "development" ? err.message : undefined,
    });
  }
};

export const getChatStats = async (_req, res) => {
  try {
    const total = await ChatLog.countDocuments();
    const withContext = await ChatLog.countDocuments({ hadContext: true });
    const recent = await ChatLog.find()
      .sort({ createdAt: -1 })
      .limit(10)
      .select("userQuestion createdAt hadContext responseTime")
      .lean();

    res.json({ total, withContext, withoutContext: total - withContext, recent });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
