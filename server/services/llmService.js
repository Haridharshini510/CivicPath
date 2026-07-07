import { InferenceClient } from "@huggingface/inference";
import dotenv from "dotenv";

const DEFAULT_MODEL = "Qwen/Qwen3-32B";
dotenv.config();

function createClient() {
  const apiKey = process.env.HF_API_KEY;
  if (!apiKey || apiKey === "your_key_here") return null;
  return new InferenceClient(apiKey);
}

function inferStatusFromMessage(message) {
  const text = (message || "").toLowerCase();
  if (
    text.includes("401") ||
    text.includes("unauthorized") ||
    text.includes("invalid token") ||
    text.includes("invalid credentials")
  )
    return 401;
  if (text.includes("503") || text.includes("currently loading")) return 503;
  return null;
}

// Qwen3 emits a <think>...</think> reasoning block before its final answer
// when thinking mode is on; strip it so only the answer reaches the user.
function stripThinkTags(text) {
  return text.replace(/<think>[\s\S]*?<\/think>/gi, "").trim();
}

/**
 * Call the Hugging Face-hosted LLM with optional RAG context injected into the prompt.
 *
 * @param {string} systemPrompt  - System instructions for the assistant
 * @param {string} userMessage   - The user's question
 * @param {string} context       - Pre-retrieved knowledge chunks (from MongoDB RAG).
 *                                 When provided, the model uses this as its primary source.
 * @returns {Promise<{ answer: string, sources: Array, hadContext: boolean }>}
 */
export async function callLLM(systemPrompt, userMessage, context = "") {
  const model = process.env.HF_MODEL || DEFAULT_MODEL;

  const contextSection = context
    ? `\n\n=== RETRIEVED OFFICIAL CONTEXT ===\n${context}\n=== END OF RETRIEVED CONTEXT ===\n`
    : "";

  const client = createClient();

  if (!client) {
    throw new Error(
      "Hugging Face is not configured. Set HF_API_KEY in server/.env " +
        "(get a free token at https://huggingface.co/settings/tokens)"
    );
  }

  let response;
  try {
    response = await client.chatCompletion({
      model,
      messages: [
        { role: "system", content: `${systemPrompt}${contextSection}` },
        { role: "user", content: userMessage },
      ],
      temperature: 0.35,
      top_p: 0.9,
      max_tokens: 600,
    });
  } catch (err) {
    const status = inferStatusFromMessage(err?.message);
    const wrapped = new Error(err?.message || "Hugging Face request failed");
    if (status) wrapped.response = { status };
    throw wrapped;
  }

  const raw = response?.choices?.[0]?.message?.content || "";
  const answer = stripThinkTags(raw);

  return {
    answer,
    sources: [],
    hadContext: false,
  };
}
