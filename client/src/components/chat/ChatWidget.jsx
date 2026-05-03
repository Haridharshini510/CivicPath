import { useState, useEffect, useRef, useCallback } from "react";
import { X, Send, Trash2, ExternalLink, Loader, AlertCircle, CheckCircle } from "lucide-react";
import { sendChat } from "../../data/api.js";

const SESSION_ID = `session_${Date.now()}`;
const STARTERS = ["Am I eligible to vote?", "How do I register as a voter?", "What is NOTA?"];

function SourceList({ sources }) {
  if (!sources?.length) return null;
  return (
    <div className="mt-2 border-t border-navy/10 pt-2">
      <span className="mb-1.5 block font-mono text-[0.68rem] uppercase tracking-wider text-navy/40">Sources</span>
      <div className="flex flex-wrap gap-1.5">{sources.map((s, i) => <a key={i} href={s.url} target="_blank" rel="noopener noreferrer" className="source-chip"><CheckCircle size={10} />{s.sourceName || s.title}<ExternalLink size={9} /></a>)}</div>
    </div>
  );
}

export default function ChatWidget({ isOpen, onClose, pendingPrompt, onPromptConsumed }) {
  const [messages, setMessages] = useState([{ role: "assistant", content: "Namaste! I’m VoteGuide — ask me about Indian elections.", sources: [] }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading]);
  useEffect(() => { if (pendingPrompt && isOpen) { ask(pendingPrompt); onPromptConsumed?.(); } }, [pendingPrompt, isOpen]);

  const ask = useCallback(async (text) => {
    const q = (text || input).trim();
    if (!q || loading) return;
    setInput("");
    setMessages((p) => [...p, { role: "user", content: q }]);
    setLoading(true);
    try {
      const { data } = await sendChat(q, SESSION_ID);
      setMessages((p) => [...p, { role: "assistant", content: data.answer, sources: data.sources || [], hadContext: data.hadContext }]);
    } catch {
      setMessages((p) => [...p, { role: "assistant", content: "I encountered an issue. Please verify critical details at eci.gov.in.", sources: [], hadContext: false }]);
    } finally { setLoading(false); }
  }, [input, loading]);

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[950] flex w-[420px] max-h-[640px] animate-fadeUp flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-[0_8px_48px_rgba(13,27,42,0.3)] sm:bottom-0 sm:left-0 sm:right-0 sm:max-h-[82vh] sm:w-full sm:rounded-b-none sm:rounded-t-2xl">
      <div className="flex flex-shrink-0 items-center justify-between bg-navy px-4 py-3.5">
        <div className="flex items-center gap-3">
          <div className="flex h-[34px] w-[34px] items-center justify-center rounded-[9px] bg-saffron text-white"><MessageSquareIcon /></div>
          <div>
            <p className="font-display text-[0.95rem] font-bold text-white">VoteGuide AI</p>
            <p className="mt-0.5 flex items-center gap-1.5 text-[0.7rem] text-white/50"><span className="h-1.5 w-1.5 rounded-full bg-green-400 [animation:pulse_2s_infinite]"/>RAG · Official Sources</p>
          </div>
        </div>
        <div className="flex gap-1">
          <button className="rounded-md p-1.5 text-white/55 transition-all hover:bg-white/10 hover:text-white" onClick={() => setMessages([{ role: "assistant", content: "Chat cleared. Ask anything about Indian elections.", sources: [] }])}><Trash2 size={15} /></button>
          <button className="rounded-md p-1.5 text-white/55 transition-all hover:bg-white/10 hover:text-white" onClick={onClose}><X size={16} /></button>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-4 py-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex items-start gap-2 animate-fadeUp ${m.role === "user" ? "flex-row-reverse" : ""}`}>
            {m.role === "assistant" && <div className="mt-0.5 flex h-[26px] w-[26px] flex-shrink-0 items-center justify-center rounded-lg bg-navy text-white"><MessageSquareIcon small /></div>}
            <div className={`${m.role === "assistant" ? "rounded-[4px_14px_14px_14px] bg-cream border border-navy/10" : "rounded-[14px_14px_4px_14px] bg-navy text-white"} max-w-[80%] px-3.5 py-2.5 text-[0.875rem] leading-relaxed`}>
              {m.content}
              {m.role === "assistant" && <p className={`mt-1 inline-flex items-center gap-1 font-mono text-[0.68rem] ${m.hadContext ? "text-green-700" : "text-amber-700"}`}>{m.hadContext ? <CheckCircle size={10} /> : <AlertCircle size={10} />}{m.hadContext ? "Retrieved context" : "General response"}</p>}
              <SourceList sources={m.sources} />
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-start gap-2">
            <div className="mt-0.5 flex h-[26px] w-[26px] items-center justify-center rounded-lg bg-navy text-white"><MessageSquareIcon small /></div>
            <div className="flex items-center gap-1.5 rounded-[4px_14px_14px_14px] border border-navy/10 bg-cream px-4 py-3">
              <span className="h-1.5 w-1.5 rounded-full bg-saffron [animation:bounce_1.1s_infinite]" /><span className="h-1.5 w-1.5 rounded-full bg-saffron [animation:bounce_1.1s_infinite_200ms]" /><span className="h-1.5 w-1.5 rounded-full bg-saffron [animation:bounce_1.1s_infinite_400ms]" />
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {messages.length === 1 && (
        <div className="flex-shrink-0 px-4 pb-0 pt-1">
          <p className="mb-2 font-mono text-[0.7rem] uppercase tracking-widest text-navy/40">Try asking</p>
          <div className="flex flex-wrap gap-1.5">{STARTERS.map((q) => <button key={q} className="rounded-2xl border border-saffron/30 bg-saffron-pale px-3 py-1 font-body text-[0.78rem] font-medium text-navy transition-all hover:border-saffron hover:bg-saffron hover:text-white" onClick={() => ask(q)}>{q}</button>)}</div>
        </div>
      )}

      <div className="flex-shrink-0 border-t border-navy/10 bg-white px-3 py-2.5">
        <div className="flex items-end gap-2">
          <textarea className="max-h-24 flex-1 resize-none rounded-lg border border-navy/10 bg-cream px-3 py-2.5 font-body text-[0.88rem] text-navy focus:border-saffron focus:bg-white focus:outline-none focus:ring-2 focus:ring-saffron/10" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(); } }} rows={1} placeholder="Ask about Indian elections…" />
          <button className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-navy text-white transition-all hover:bg-saffron disabled:opacity-40" onClick={() => ask()} disabled={!input.trim() || loading}>{loading ? <Loader size={16} className="animate-spinSoft" /> : <Send size={16} />}</button>
        </div>
        <p className="mt-1.5 text-center text-[0.68rem] text-navy/40">Powered by Gemini · Verify critical info at eci.gov.in</p>
      </div>
    </div>
  );
}

function MessageSquareIcon({ small = false }) {
  return <svg width={small ? "13" : "16"} height={small ? "13" : "16"} viewBox="0 0 24 24" fill="currentColor"><path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h12v2H3v-2z"/></svg>;
}
