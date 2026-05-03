import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

const DEFAULT_MODEL = "gemini-2.5-flash";
dotenv.config();

function createApiKeyClient() {
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
}

function createVertexClient() {
  if (!process.env.GOOGLE_CLOUD_PROJECT) return null;
  return new GoogleGenAI({
    vertexai: true,
    project: process.env.GOOGLE_CLOUD_PROJECT,
    location: process.env.GOOGLE_CLOUD_LOCATION || "us-central1",
  });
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

export async function callLLM(systemPrompt, userMessage, context = "") {
  const preferredModel = process.env.GEMINI_MODEL || DEFAULT_MODEL;
  const modelCandidates = [
    preferredModel,
    "gemini-2.5-flash",
    "gemini-1.5-flash",
  ].filter((value, index, arr) => value && arr.indexOf(value) === index);

  const contextSection = context
    ? `\n\n--- RETRIEVED OFFICIAL INFORMATION ---\n${context}\n--- END OF RETRIEVED INFORMATION ---\n`
    : "";

  const prompt = `${systemPrompt}${contextSection}\n\nUser question:\n${userMessage}`;

  const apiClient = createApiKeyClient();
  const vertexClient = createVertexClient();
  const clients = [apiClient, vertexClient].filter(Boolean);

  if (clients.length === 0) {
    throw new Error(
      "Gemini is not configured. Set GEMINI_API_KEY (recommended) or GOOGLE_CLOUD_PROJECT/GOOGLE_CLOUD_LOCATION."
    );
  }

  let response;
  let lastError;

  for (const client of clients) {
    for (const model of modelCandidates) {
      try {
        response = await client.models.generateContent({
          model,
          contents: prompt,
          config: {
            temperature: 0.4,
            topP: 0.9,
            maxOutputTokens: 450,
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

    if (response) break;
  }

  if (!response) {
    throw lastError || new Error("No Gemini model could be used for this project.");
  }

  const answer = (response?.text || "").trim();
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
    sources,
    hadContext: sources.length > 0,
  };
}
