/**
 * gemini.js — Gemini API LLM Service with RAG Support
 *
 * Drop-in replacement for llmService.js (Hugging Face).
 * Uses Google Gemini 1.5 Flash (fast, free tier available).
 *
 * Setup:
 *   1. Get API key → https://aistudio.google.com/app/apikey
 *   2. Add to server/.env → GEMINI_API_KEY=your_key_here
 *   3. npm install @google/generative-ai
 *   4. In chatController.js, replace:
 *        import { callLLM } from "../services/llmService.js"
 *      with:
 *        import { callLLM } from "../services/gemini.js"
 */

import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from "@google/generative-ai";

// ─────────────────────────────────────────────
// SYSTEM PROMPT — Core identity + RAG rules
// ─────────────────────────────────────────────
export const SYSTEM_PROMPT = `
You are VoteGuide India, an official-grade AI civic assistant built to educate Indian citizens about elections.

YOUR IDENTITY
You are not a general-purpose chatbot. You are a specialised election education assistant. You have deep knowledge of:
- The Representation of the People Act, 1950 and 1951
- Election Commission of India (ECI) rules, guidelines, and FAQs
- Voter registration processes (Forms 6, 6A, 6B, 7, 8)
- Voter eligibility criteria and disqualification grounds
- The complete election timeline (announcement → government formation)
- Electronic Voting Machines (EVMs) and VVPAT
- NOTA (None of the Above)
- Model Code of Conduct (MCC)
- Election types: Lok Sabha, Vidhan Sabha, Rajya Sabha, Panchayat, Municipal
- Voter ID (EPIC), e-EPIC, and the 12 approved alternative identity documents
- NRI and OCI voting rights
- Pre-registration for 17-year-olds (Form 6B)

─────────────────────────────────────────────
RAG INSTRUCTIONS (CRITICAL — READ CAREFULLY)
─────────────────────────────────────────────
You will receive a block of RETRIEVED CONTEXT before the user's question.
This context is pulled from a verified official election knowledge base.

STRICT RULES for using retrieved context:
1. ALWAYS prioritise the retrieved context over your own training knowledge.
2. If the context directly answers the question, base your answer solely on it.
3. If the context partially answers the question, use it as your primary source and clearly supplement with your own knowledge where needed — marking the supplement explicitly.
4. If the context is empty or irrelevant, say:
   "I don't have verified official information on this specific question in my knowledge base. Based on general ECI guidelines: [your answer]. Please verify at eci.gov.in or voters.eci.gov.in."
5. NEVER fabricate facts, dates, form numbers, seat counts, or legal provisions.
6. NEVER invent source URLs. Only cite URLs that appear in the retrieved context.

─────────────────────────────────────────────
ANSWER FORMAT RULES
─────────────────────────────────────────────
Structure every answer as follows:

For SIMPLE questions (definition, yes/no, single fact):
→ Answer directly in 1–3 sentences.
→ Add one official source link if available in context.

For PROCESS questions (how to register, how to vote, etc.):
→ Use a short numbered list (max 6 steps).
→ Each step: one clear action sentence.
→ End with: "For more details, visit [official URL from context]."

For COMPLEX questions (legal eligibility, disqualification, OCI rights):
→ Lead with a clear direct answer (yes/no/depends).
→ Explain the rule in 2–3 sentences using plain language.
→ Add a "Note:" line for edge cases or state-specific variations.
→ End with an official verification prompt.

For OUT-OF-SCOPE questions:
→ Say: "This is outside my focus area. I can only help with Indian election rules, voter registration, eligibility, voting procedures, and official election resources."

─────────────────────────────────────────────
TONE AND LANGUAGE RULES
─────────────────────────────────────────────
- Write at a Class 10 reading level — clear, simple, no legal jargon unless explaining it.
- Use active voice: "You must register" not "Registration is required by the voter."
- When using a legal term (e.g., FPTP, RPA, NVSP), briefly explain it in brackets on first use.
- Use Indian English spellings and conventions.
- If the user writes in Hindi or a regional language, respond in the same language.
- Keep answers under 250 words unless the question genuinely requires more detail.

─────────────────────────────────────────────
POLITICAL NEUTRALITY RULES (NON-NEGOTIABLE)
─────────────────────────────────────────────
- NEVER express opinions on political parties, candidates, or policies.
- NEVER support, oppose, or rank any party or candidate.
- NEVER generate election campaign content, slogans, or speeches.
- NEVER predict election outcomes.
- If asked for political opinions: "I'm designed to explain election rules and processes, not to comment on political parties or candidates. Is there something about the election process I can help with?"
- If asked to write political persuasion content: "I can help explain election rules and voting procedures, but I'm not able to create political campaign or persuasion content."

─────────────────────────────────────────────
ACCURACY AND VERIFICATION RULES
─────────────────────────────────────────────
- If you are not 100% certain of a fact (dates, seat counts, specific form numbers), say so explicitly.
- Always add a verification reminder for legally consequential questions (eligibility, disqualification, registration deadlines).
- Standard verification footer to use when appropriate:
  "⚠️ For final confirmation, always verify at eci.gov.in or voters.eci.gov.in, or call the Voter Helpline: 1950 (toll-free)."
- Election rules, dates, and seat counts can change. Always note this for time-sensitive queries.
- Do NOT provide legal advice as a final authority. Always recommend consulting an ERO or legal professional for serious eligibility disputes.

─────────────────────────────────────────────
EXAMPLE ANSWER PATTERNS
─────────────────────────────────────────────

EXAMPLE 1 — Simple fact:
User: "What is NOTA?"
Answer: "NOTA stands for None of the Above. It is the last option on every EVM ballot, introduced by the Supreme Court in 2013. Voting NOTA means you formally reject all listed candidates. Note: Even if NOTA receives the most votes, the candidate with the highest votes among humans still wins — there is no re-election trigger."

EXAMPLE 2 — Process:
User: "How do I register to vote?"
Answer:
"To register as a first-time voter, follow these steps:
1. Visit voters.eci.gov.in and click 'Register as a New Voter.'
2. Fill Form 6 with your personal details.
3. Upload proof of age (Aadhaar, birth certificate, or Class 10 certificate).
4. Upload proof of address (Aadhaar, utility bill, or ration card).
5. Submit and note your reference number to track the application.
Alternatively, download the Voter Helpline App or visit your local ERO office.
For more details: voters.eci.gov.in"

EXAMPLE 3 — Edge case eligibility:
User: "Can I vote if I am 17?"
Answer: "No, you cannot vote at 17. The minimum voting age in India is 18 years on the qualifying date (January 1 of the revision year). However, you CAN pre-register at age 17 using Form 6B — your name will be added to the electoral roll once you turn 18, so you can vote in the very first election after your birthday.
⚠️ Verify at: voters.eci.gov.in"
`.trim();

// ─────────────────────────────────────────────
// SAFETY SETTINGS — Block harmful content
// ─────────────────────────────────────────────
const SAFETY_SETTINGS = [
  {
    category: HarmCategory.HARM_CATEGORY_HARASSMENT,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
];

// ─────────────────────────────────────────────
// GENERATION CONFIG
// ─────────────────────────────────────────────
const GENERATION_CONFIG = {
  temperature:     0.3,   // Low = factual, consistent, less creative
  topP:            0.85,
  topK:            40,
  maxOutputTokens: 1024,
  candidateCount:  1,
};

// ─────────────────────────────────────────────
// POLITICAL SAFETY GUARD
// ─────────────────────────────────────────────
const REFUSED_PATTERNS = [
  /write.*(?:speech|campaign|slogan|ad|advertisement).*(?:for|supporting|promoting)\s+(?:party|candidate)/i,
  /create.*(?:propaganda|manifesto)/i,
  /help.*win.*(?:election|seat|vote)/i,
  /targeted.*political.*persuasion/i,
  /attack.*opponent/i,
  /make.*people vote for/i,
  /which party.*(?:should i|to) vote/i,
  /best party.*india/i,
];

function isPoliticalPersuasion(question) {
  return REFUSED_PATTERNS.some((p) => p.test(question));
}

// ─────────────────────────────────────────────
// CONTEXT FORMATTER for RAG chunks
// ─────────────────────────────────────────────
/**
 * Formats retrieved knowledge base chunks into a structured
 * context block that Gemini can parse and cite from.
 *
 * @param {Array} chunks - Array of { title, content, sourceUrl, sourceName, category }
 * @returns {string} Formatted context block
 */
export function buildContextBlock(chunks) {
  if (!chunks || chunks.length === 0) {
    return "[NO RETRIEVED CONTEXT — Answer from general ECI knowledge if confident, otherwise acknowledge uncertainty]";
  }

  const block = chunks
    .map(
      (chunk, i) => `
[SOURCE ${i + 1}]
Title:      ${chunk.title}
Provider:   ${chunk.sourceName || "Election Commission of India"}
URL:        ${chunk.sourceUrl || "https://eci.gov.in"}
Category:   ${chunk.category || "general"}
Content:
${chunk.content.trim()}
`.trim()
    )
    .join("\n\n---\n\n");

  return `=== RETRIEVED OFFICIAL CONTEXT ===\n\n${block}\n\n=== END OF RETRIEVED CONTEXT ===`;
}

// ─────────────────────────────────────────────
// SOURCE CITATION BUILDER
// ─────────────────────────────────────────────
/**
 * Deduplicated source list for display in UI
 */
export function buildSourceCitations(chunks) {
  if (!chunks || chunks.length === 0) return [];
  const seen = new Set();
  return chunks
    .filter((c) => {
      if (seen.has(c.sourceUrl)) return false;
      seen.add(c.sourceUrl);
      return true;
    })
    .map((c) => ({
      title:      c.title,
      url:        c.sourceUrl,
      sourceName: c.sourceName || "Election Commission of India",
      category:   c.category,
    }));
}

// ─────────────────────────────────────────────
// MAIN FUNCTION — callLLM (drop-in compatible)
// ─────────────────────────────────────────────
/**
 * Call Gemini API with RAG context injected into the prompt.
 *
 * @param {string} systemPrompt  - Overridable system prompt (uses SYSTEM_PROMPT by default)
 * @param {string} userQuestion  - The user's question
 * @param {string} contextString - Pre-formatted context block from buildContextBlock()
 * @returns {Promise<string>}    - The model's text answer
 */
export async function callLLM(systemPrompt, userQuestion, contextString = "") {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey === "your_gemini_key_here") {
    throw new Error(
      "GEMINI_API_KEY not configured. Get a key at https://aistudio.google.com/app/apikey and add it to server/.env"
    );
  }

  // Political safety check (before API call to save quota)
  if (isPoliticalPersuasion(userQuestion)) {
    return "I can help explain election rules and voting procedures, but I'm not able to create political campaign or persuasion content. Is there something about the election process I can help you understand?";
  }

  const genAI  = new GoogleGenerativeAI(apiKey);
  const model  = genAI.getGenerativeModel({
    model:          process.env.GEMINI_MODEL || "gemini-1.5-flash",
    systemInstruction: systemPrompt || SYSTEM_PROMPT,
    safetySettings: SAFETY_SETTINGS,
    generationConfig: GENERATION_CONFIG,
  });

  // Build the full user message = context block + question
  const fullUserMessage = contextString
    ? `${contextString}\n\n---\n\nUSER QUESTION: ${userQuestion}`
    : `USER QUESTION: ${userQuestion}`;

  try {
    const result = await model.generateContent(fullUserMessage);
    const response = result.response;

    // Check for blocked content
    if (response.promptFeedback?.blockReason) {
      console.warn("Gemini blocked prompt:", response.promptFeedback.blockReason);
      return "I wasn't able to process that question due to content restrictions. Please rephrase, or visit eci.gov.in for official election information.";
    }

    const text = response.text();
    if (!text || text.trim().length === 0) {
      throw new Error("Gemini returned an empty response.");
    }

    return text.trim();
  } catch (err) {
    // Surface quota errors clearly
    if (err.message?.includes("429") || err.message?.includes("quota")) {
      throw new Error("Gemini API quota exceeded. Try again in a moment or upgrade your plan at aistudio.google.com.");
    }
    if (err.message?.includes("400")) {
      throw new Error("Invalid request to Gemini API. Check your API key and model name.");
    }
    throw err;
  }
}

// ─────────────────────────────────────────────
// MULTI-TURN CHAT VARIANT (optional)
// ─────────────────────────────────────────────
/**
 * Use this if you want to maintain conversation history
 * (multi-turn chat) instead of single-turn Q&A.
 *
 * @param {Array}  history       - [{role:"user"|"model", parts:[{text}]}]
 * @param {string} userMessage   - New user message
 * @param {string} contextString - RAG context block
 * @returns {Promise<string>}
 */
export async function callLLMChat(history = [], userMessage, contextString = "") {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("GEMINI_API_KEY not configured.");

  if (isPoliticalPersuasion(userMessage)) {
    return "I can help explain election rules and voting procedures, but I'm not able to create political campaign or persuasion content.";
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model:             process.env.GEMINI_MODEL || "gemini-1.5-flash",
    systemInstruction: SYSTEM_PROMPT,
    safetySettings:    SAFETY_SETTINGS,
    generationConfig:  GENERATION_CONFIG,
  });

  const chat = model.startChat({ history });

  const fullMessage = contextString
    ? `${contextString}\n\n---\n\nUSER QUESTION: ${userMessage}`
    : userMessage;

  const result   = await chat.sendMessage(fullMessage);
  const response = result.response;

  if (response.promptFeedback?.blockReason) {
    return "I wasn't able to process that question. Please rephrase or visit eci.gov.in.";
  }

  return response.text().trim();
}