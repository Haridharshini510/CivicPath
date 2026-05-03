import { callLLM } from "../services/llmService.js";
import { SYSTEM_PROMPT } from "../utils/promptBuilder.js";
import ChatLog from "../models/ChatLog.js";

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
    let llmResult;
    try {
      llmResult = await callLLM(SYSTEM_PROMPT, trimmedQuestion);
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
    const sources = llmResult?.sources || [];
    const hadContext = !!llmResult?.hadContext;
    const responseTime = Date.now() - startTime;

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
