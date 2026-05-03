import { useState } from "react";

export default function Chatbox() {
  const [input, setInput] = useState("");
  return (
    <div className="rounded-lg border border-navy/10 bg-white p-4">
      <p className="mb-2 font-display text-xl text-navy">Quick Chat</p>
      <textarea className="mb-2 w-full rounded border border-navy/20 p-2" rows={3} value={input} onChange={(e) => setInput(e.target.value)} />
      <button className="rounded bg-navy px-3 py-2 text-white">Send</button>
    </div>
  );
}
