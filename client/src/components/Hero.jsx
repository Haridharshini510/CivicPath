export default function Hero({ onOpenChat }) {
  return (
    <section className="rounded-xl bg-navy px-6 py-16 text-white">
      <p className="mb-2 font-mono text-xs uppercase tracking-widest text-saffron-light">Election Commission of India · Voter Education</p>
      <h1 className="mb-3 font-display text-4xl">Your guide to Indian Elections</h1>
      <p className="mb-5 max-w-2xl text-white/80">Understand timelines, eligibility, and voting with official-source grounded guidance.</p>
      <button className="rounded bg-saffron px-4 py-2 font-semibold" onClick={onOpenChat}>Ask a Question</button>
    </section>
  );
}
