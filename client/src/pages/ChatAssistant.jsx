import { useState, useCallback } from "react";
import { Send, Trash2, ExternalLink, Loader, AlertCircle, CheckCircle } from "lucide-react";
import { sendChat } from "../data/api.js";

const SESSION_ID = `session_${Date.now()}`;
const SUGGESTED = [
  "How do I register to vote in India?",
  "How does VVPAT verify my vote?",
  "Difference between Lok Sabha and Vidhan Sabha?",
];

export default function ChatAssistant() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Namaste! I'm VoteGuide. Ask me anything about Indian elections.",
      sources: [],
      hadContext: false,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const ask = useCallback(
    async (text) => {
      const q = (text || input).trim();
      if (!q || loading) return;

      setInput("");
      setMessages((p) => [...p, { role: "user", content: q }]);
      setLoading(true);

      try {
        const { data } = await sendChat(q, SESSION_ID);
        setMessages((p) => [
          ...p,
          {
            role: "assistant",
            content: data.answer,
            sources: data.sources || [],
            hadContext: data.hadContext,
            responseTime: data.responseTime,
          },
        ]);
      } catch {
        setMessages((p) => [
          ...p,
          {
            role: "assistant",
            content: "I hit an issue. Please verify at eci.gov.in or call 1950.",
            sources: [],
            hadContext: false,
          },
        ]);
      } finally {
        setLoading(false);
      }
    },
    [input, loading]
  );

  return (
    <main className="min-h-screen bg-cream pt-16">
      <div className="mx-auto grid h-[calc(100vh-64px)] max-w-[1200px] grid-cols-[280px_1fr] gap-6 overflow-hidden px-6">
        <aside className="flex flex-col gap-0 overflow-y-auto py-6 max-md:hidden">
          <div>
            <h2 className="mb-1 font-display text-[1.15rem] font-bold text-navy">VoteGuide AI</h2>
            <p className="mb-5 text-[0.78rem] text-navy/50">Election assistant</p>
          </div>
          <div className="flex flex-col gap-1.5">
            {SUGGESTED.map((q) => (
              <button
                key={q}
                className="rounded-lg border border-navy/10 bg-white px-3 py-2 text-left font-body text-[0.8rem] leading-snug text-navy/55 transition-all hover:border-saffron/30 hover:bg-saffron-pale hover:text-navy disabled:opacity-50"
                onClick={() => ask(q)}
                disabled={loading}
              >
                {q}
              </button>
            ))}
          </div>
          <div className="mt-5 rounded-2xl bg-navy p-3.5 text-center">
            <p className="mb-1.5 font-mono text-[0.7rem] uppercase tracking-widest text-white/40">Voter Helpline</p>
            <a href="tel:1950" className="mb-1 block font-display text-2xl font-bold text-saffron-light no-underline">
              1950
            </a>
            <p className="text-[0.7rem] text-white/35">Toll-free during elections</p>
          </div>
        </aside>

        <section className="relative flex h-full min-h-0 flex-col py-4">
          <div className="absolute right-0 top-4 z-10">
            <button
              className="inline-flex items-center gap-1.5 rounded-md border border-navy/15 bg-white px-2.5 py-1.5 text-[0.82rem] font-medium text-navy/70 transition-all hover:border-navy/25 hover:text-navy"
              onClick={() =>
                setMessages([{ role: "assistant", content: "Chat cleared!", sources: [], hadContext: false }])
              }
            >
              <Trash2 size={14} />
              Clear
            </button>
          </div>

          <div className="mt-10 flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-1 pb-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex items-start gap-2.5 animate-fadeUp ${m.role === "user" ? "flex-row-reverse" : ""}`}>
                {m.role === "assistant" && (
                  <div className="mt-0.5 flex h-[30px] w-[30px] flex-shrink-0 items-center justify-center rounded-lg bg-navy text-white">
                    <BotMark />
                  </div>
                )}
                <div
                  className={`${
                    m.role === "assistant"
                      ? "rounded-[4px_14px_14px_14px] border border-navy/10 bg-white"
                      : "rounded-[14px_14px_4px_14px] bg-navy text-white"
                  } max-w-[76%] px-4 py-3 text-[0.9rem] leading-relaxed`}
                >
                  {m.content}
                  {m.role === "assistant" && (
                    <div className="mt-2 flex items-center justify-between border-t border-navy/10 pt-2">
                      <span
                        className={`inline-flex items-center gap-1 font-mono text-[0.7rem] ${
                          m.hadContext ? "text-green-700" : "text-amber-700"
                        }`}
                      >
                        {m.hadContext ? <CheckCircle size={10} /> : <AlertCircle size={10} />}
                        {m.hadContext ? "Retrieved context" : "General response"}
                      </span>
                      {m.responseTime && (
                        <span className="font-mono text-[0.68rem] text-navy/40">{(m.responseTime / 1000).toFixed(1)}s</span>
                      )}
                    </div>
                  )}
                  {!!m.sources?.length && (
                    <div className="mt-2 border-t border-navy/10 pt-2">
                      <div className="flex flex-wrap gap-1.5">
                        {m.sources.map((s, idx) => (
                          <a key={idx} href={s.url} target="_blank" rel="noopener noreferrer" className="source-chip">
                            <CheckCircle size={10} />
                            {s.sourceName || s.title}
                            <ExternalLink size={9} />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="text-navy/60">
                <Loader size={15} className="mr-1 inline animate-spinSoft" />
                Thinking...
              </div>
            )}
          </div>

          <div className="mt-3">
            <div className="flex items-end gap-2.5 rounded-2xl border border-navy/10 bg-white p-3 transition-all focus-within:border-saffron focus-within:ring-2 focus-within:ring-saffron/10">
              <textarea
                className="max-h-32 flex-1 resize-none border-none bg-transparent font-body text-[0.92rem] text-navy focus:outline-none"
                rows={2}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    ask();
                  }
                }}
                placeholder="Ask about elections, eligibility, registration, EVM, VVPAT..."
              />
              <button
                className="flex h-[42px] w-[42px] flex-shrink-0 items-center justify-center rounded-lg bg-navy text-white hover:bg-saffron disabled:opacity-40"
                onClick={() => ask()}
                disabled={!input.trim() || loading}
              >
                {loading ? <Loader size={17} className="animate-spinSoft" /> : <Send size={17} />}
              </button>
            </div>
            <p className="mt-2 text-center text-[0.72rem] text-navy/40">Powered by Gemini · Verify on eci.gov.in</p>
          </div>
        </section>
      </div>
    </main>
  );
}

function BotMark() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h12v2H3v-2z" />
    </svg>
  );
}
