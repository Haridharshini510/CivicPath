import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

const DEFAULT_MODEL = "gemini-2.5-flash";
dotenv.config();

function createApiKeyClient() {
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!apiKey || apiKey === "your_key_here") return null;
  return new GoogleGenAI({ apiKey });
}

function isNetworkOrTlsError(message) {
  const text = (message || "").toLowerCase();
  return (
    text.includes("ssl") ||
    text.includes("tls") ||
    text.includes("socket hang up") ||
    text.includes("fetch failed") ||
    text.includes("econnreset") ||
    text.includes("etimedout")
  );
}

/**
 * Call Gemini with optional RAG context injected into the prompt.
 *
 * @param {string} systemPrompt  - System instructions for the assistant
 * @param {string} userMessage   - The user's question
 * @param {string} context       - Pre-retrieved knowledge chunks (from MongoDB RAG).
 *                                 When provided, Gemini uses this as its primary source.
 *                                 When empty, Gemini's googleSearch tool fills the gap.
 * @returns {Promise<{ answer: string, sources: Array, hadContext: boolean }>}
 */
export async function callLLM(systemPrompt, userMessage, context = "") {
  const preferredModel = process.env.GEMINI_MODEL || DEFAULT_MODEL;
  const modelCandidates = [
    preferredModel,
    "gemini-2.5-flash",
    "gemini-1.5-flash",
  ].filter((value, index, arr) => value && arr.indexOf(value) === index);

  // ── Build the full prompt ─────────────────────────────────────────────────
  // When RAG context is present, it is injected before the question so Gemini
  // treats it as the primary authoritative source. The system prompt already
  // instructs Gemini to prioritise retrieved context over its training data.
  const contextSection = context
    ? `\n\n=== RETRIEVED OFFICIAL CONTEXT ===\n${context}\n=== END OF RETRIEVED CONTEXT ===\n`
    : "";

  const prompt = `${systemPrompt}${contextSection}\n\nUser question:\n${userMessage}`;

  // ── Resolve auth client ───────────────────────────────────────────────────
  const client = createApiKeyClient();

  if (!client) {
    throw new Error(
      "Gemini is not configured. Set GEMINI_API_KEY in server/.env " +
        "(get a free key at https://aistudio.google.com/app/apikey)"
    );
  }

  // ── Call Gemini, try model candidates in order ────────────────────────────
  let response;
  let lastError;

  for (const model of modelCandidates) {
    try {
      response = await client.models.generateContent({
        model,
        contents: prompt,
        config: {
          temperature: 0.35,   // slightly lower = more faithful to retrieved context
          topP: 0.9,
          maxOutputTokens: 600,
          // googleSearch stays on as a live-web fallback for questions
          // not covered by the RAG knowledge base
          tools: [{ googleSearch: {} }],
        },
      });
      break;
    } catch (err) {
      const message = err?.message || "";
      const isModelNotFound =
        message.includes("Publisher Model") ||
        message.includes("NOT_FOUND") ||
        message.includes("model was not found");
      const isTransport = isNetworkOrTlsError(message);

      if (!isModelNotFound && !isTransport) {
        throw err;
      }
      lastError = err;
    }
  }

  if (!response) {
    throw lastError || new Error("No Gemini model could be reached.");
  }

  // ── Extract answer ────────────────────────────────────────────────────────
  const answer = (response?.text || "").trim();

  // ── Extract live web sources from Gemini's grounding metadata ────────────
  // These supplement (but don't replace) the RAG sources returned by the controller.
  const chunks =
    response?.candidates?.[0]?.groundingMetadata?.groundingChunks ||
    response?.groundingMetadata?.groundingChunks ||
    [];

  const seen = new Set();
  const sources = [];
  for (const chunk of chunks) {
    const web = chunk?.web || {};
    const url = web.uri || web.url;
    const title = web.title || "Web source";
    if (!url || seen.has(url)) continue;
    seen.add(url);
    sources.push({
      title,
      url,
      sourceName: "Web",
      category: "live-web",
    });
  }

  return {
    answer,
    sources,           // live web sources only; RAG sources are handled in the controller
    hadContext: sources.length > 0,
  };
}
