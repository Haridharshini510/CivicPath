import { useNavigate } from "react-router-dom";
import { MessageSquare, CheckCircle, BookOpen, Vote, Link2, Search, ArrowRight, Shield, Cpu, Globe } from "lucide-react";

const FEATURES = [
  { icon: MessageSquare, label: "AI Election Assistant", desc: "Live web-grounded answers with source links.", to: "/chat", bg: "bg-navy" },
  { icon: CheckCircle, label: "Eligibility Checker", desc: "5-question guided flow to check voter eligibility.", to: "/eligibility", bg: "bg-green-700" },
  { icon: BookOpen, label: "Election Types", desc: "National, state, and local election formats.", to: "/election-types", bg: "bg-blue-700" },
  { icon: Vote, label: "How to Vote", desc: "7-step walkthrough from booth to VVPAT.", to: "/how-to-vote", bg: "bg-red-700" },
  { icon: Link2, label: "Official Resources", desc: "Verified election links and forms.", to: "/resources", bg: "bg-purple-700" },
];

const RAG_STEPS = [
  { step: "01", icon: MessageSquare, title: "You ask a question", desc: "Ask in plain language about any election topic." },
  { step: "02", icon: Search, title: "Live web retrieval", desc: "The system searches live web sources for current information." },
  { step: "03", icon: Cpu, title: "AI generates answer", desc: "Gemini answers using retrieved web evidence." },
  { step: "04", icon: Globe, title: "Sources shown", desc: "Web citations are shown so you can verify quickly." },
];

export default function Home({ openChat }) {
  const nav = useNavigate();

  return (
    <main>
      <section className="relative flex min-h-screen items-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-navy via-[#1b3a5c] to-[#0f2235]">
          <div className="absolute inset-0 opacity-[0.06] [background-image:repeating-linear-gradient(45deg,_#e07b1f_0,_#e07b1f_1px,_transparent_0,_transparent_50%)] [background-size:28px_28px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1100px] px-6 pb-20 pt-24">
          <p className="mb-5 inline-flex animate-fadeIn items-center gap-2 rounded-full border border-saffron/20 bg-saffron/10 px-3.5 py-1 font-mono text-[0.72rem] font-medium uppercase tracking-[0.12em] text-saffron-light">
            <Shield size={12} /> Retrieval-Augmented · Official Sources · Educational
          </p>
          <h1 className="mb-5 animate-fadeUp font-display text-[clamp(2.2rem,5.5vw,4rem)] font-black leading-[1.08] tracking-tight text-white [animation-delay:100ms]">
            Understand Indian Elections <span className="italic text-saffron-light">with AI Guidance</span>
          </h1>
          <p className="mb-9 max-w-[540px] animate-fadeUp text-[1.05rem] leading-[1.78] text-white/70 [animation-delay:200ms]">Ask questions, check eligibility, and learn the voting process with answers grounded in official Election Commission sources.</p>

          <div className="mb-16 flex flex-wrap gap-3 animate-fadeUp [animation-delay:300ms]">
            <button className="btn-accent btn-lg" onClick={() => openChat()}><MessageSquare size={18} />Ask VoteGuide AI</button>
            <button className="btn btn-lg border border-white/20 bg-white/10 text-white hover:bg-white/20" onClick={() => nav("/eligibility")}><CheckCircle size={18} />Check Eligibility</button>
          </div>

          <div className="flex flex-wrap animate-fadeUp [animation-delay:400ms]">
            {[["543", "Lok Sabha Seats"], ["28+", "State Assemblies"], ["97Cr+", "Registered Voters"], ["1950", "Voter Helpline"]].map(([n, l], i) => (
              <div key={l} className={`flex flex-col px-7 ${i === 0 ? "pl-0" : ""} ${i < 3 ? "border-r border-white/12" : ""}`}>
                <span className="font-display text-[1.7rem] font-bold leading-none text-saffron-light">{n}</span>
                <span className="mt-1 text-[0.73rem] uppercase tracking-wider text-white/45">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-[1100px] px-6">
          <div className="mb-12 text-center"><p className="section-eyebrow justify-center before:hidden">What You Can Do</p><h2 className="section-title">Everything in one place</h2></div>
          <div className="grid grid-cols-3 gap-4 md:grid-cols-2 sm:grid-cols-1">
            {FEATURES.map(({ icon: Icon, label, desc, to, bg }) => (
              <button key={to} className="group card flex w-full cursor-pointer items-center gap-4 p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-saffron/30" onClick={() => nav(to)}>
                <div className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] ${bg} text-white`}><Icon size={20} /></div>
                <div className="flex-1"><h3 className="mb-0.5 font-display text-[0.95rem] font-semibold text-navy">{label}</h3><p className="text-[0.8rem] leading-snug text-navy/50">{desc}</p></div>
                <ArrowRight size={16} className="ml-auto flex-shrink-0 text-navy/30 transition-transform group-hover:translate-x-1 group-hover:text-saffron" />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream-alt/40 py-20">
        <div className="mx-auto max-w-[1100px] px-6">
          <div className="mb-12 text-center"><p className="section-eyebrow justify-center before:hidden">How It Works</p><h2 className="section-title">How VoteGuide answers your questions</h2></div>
          <div className="grid grid-cols-4 gap-6 lg:grid-cols-2 sm:grid-cols-1">
            {RAG_STEPS.map(({ step, icon: Icon, title, desc }, i) => (
              <div key={step} className="card p-6">
                <div className="mb-3.5 flex items-center gap-2.5">
                  <span className="rounded border border-saffron/30 bg-saffron-pale px-1.5 py-0.5 font-mono text-[0.7rem] font-medium text-saffron">{step}</span>
                  <div className="flex h-[34px] w-[34px] items-center justify-center rounded-lg bg-navy text-white"><Icon size={16} /></div>
                  {i < RAG_STEPS.length - 1 && <span className="ml-auto hidden text-xl text-navy/30 lg:block">?</span>}
                </div>
                <h4 className="mb-1.5 font-display text-[0.95rem] font-semibold text-navy">{title}</h4>
                <p className="text-[0.82rem] leading-relaxed text-navy/50">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
