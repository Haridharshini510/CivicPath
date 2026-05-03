import { useState } from "react";

const data = ["Announcement", "Nominations", "Campaign", "Polling", "Counting", "Government Formation"];

export default function Timeline({ openChat }) {
  const [active, setActive] = useState(null);
  return (
    <section className="mx-auto max-w-4xl px-4 py-16">
      <h2 className="mb-4 font-display text-3xl text-navy">Election Timeline</h2>
      <div className="space-y-2">{data.map((d, i) => <button key={d} className="block w-full rounded border border-navy/20 bg-white p-4 text-left" onClick={() => setActive(active === i ? null : i)}><p className="font-semibold text-navy">Phase {i + 1}: {d}</p>{active === i && <p className="mt-1 text-sm text-slate-600">Tap Ask AI for details about this phase.</p>}</button>)}</div>
      <button className="mt-4 rounded bg-navy px-4 py-2 text-white" onClick={() => openChat?.("Explain all election phases in India")}>Ask AI</button>
    </section>
  );
}
