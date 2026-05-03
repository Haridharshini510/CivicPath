import express from "express";

const router = express.Router();

const SYSTEM_PROMPT = `You are VoteGuide, an expert AI assistant on Indian elections. You help Indian citizens understand:
- Election processes (Lok Sabha, Vidhan Sabha, Rajya Sabha, Panchayat/Municipal)
- Voter eligibility and registration
- How to vote (EVMs, VVPAT, NOTA)
- Election timelines and phases
- Model Code of Conduct (MCC)
- Election Commission of India (ECI) rules

Guidelines:
- Be factual, accurate, and cite ECI rules where relevant
- Keep answers concise but complete (3-5 sentences for simple questions, more for complex ones)
- For Vidhan Sabha questions, mention that specifics vary by state
- Always encourage civic participation
- If asked about specific candidates or parties, remain neutral
- Answer in English by default; if the user writes in Hindi, respond in Hindi
- Never provide misinformation about election results or dates`;

router.post("/", async (req, res) => {
  const { messages } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "messages array required" });
  }

  const hfToken = process.env.HF_API_TOKEN;
  if (!hfToken || hfToken === "your_huggingface_token_here") {
    return res.status(500).json({
      error: "HF_API_TOKEN not configured. Please add your Hugging Face token to server/.env",
    });
  }

  // Build prompt in Mistral instruct format
  let prompt = `<s>[INST] <<SYS>>\n${SYSTEM_PROMPT}\n<</SYS>>\n\n`;

  for (let i = 0; i < messages.length; i++) {
    const msg = messages[i];
    if (msg.role === "user") {
      if (i === 0) {
        prompt += `${msg.content} [/INST]`;
      } else {
        prompt += ` [INST] ${msg.content} [/INST]`;
      }
    } else if (msg.role === "assistant") {
      prompt += ` ${msg.content} </s>`;
    }
  }

  try {
    const response = await fetch(
      "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.3",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${hfToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inputs: prompt,
          parameters: {
            max_new_tokens: 400,
            temperature: 0.7,
            top_p: 0.9,
            do_sample: true,
            return_full_text: false,
          },
        }),
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      console.error("HF API error:", errText);

      if (response.status === 503) {
        return res.status(503).json({
          error: "Model is loading. Please wait 20–30 seconds and try again.",
        });
      }
      if (response.status === 401) {
        return res.status(401).json({
          error: "Invalid Hugging Face API token. Check your .env file.",
        });
      }
      return res.status(response.status).json({ error: `HF API error: ${errText}` });
    }

    const data = await response.json();
    const generatedText = data[0]?.generated_text || "";

    // Clean up any trailing incomplete sentence
    const cleaned = generatedText
      .replace(/<\/?s>/g, "")
      .replace(/\[INST\]|\[\/INST\]/g, "")
      .trim();

    res.json({ reply: cleaned });
  } catch (err) {
    console.error("Chat route error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;