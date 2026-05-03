import { useState } from "react";
import { ChevronDown } from "lucide-react";

const STEPS = [
  { title: "Find Your Polling Booth", desc: "Locate your designated booth before polling day.", detail: "Use voters.eci.gov.in or the Voter Helpline App to locate booth details and part number.", tip: "Keep your constituency and voter details ready." },
  { title: "Carry Valid ID", desc: "Bring EPIC or approved alternate photo ID.", detail: "Accepted IDs include EPIC, Aadhaar, Passport, DL and others notified by ECI.", tip: "Make sure the photo is clear and readable." },
  { title: "Verification", desc: "Officials verify your name on the roll.", detail: "Polling officials verify identity and mark attendance before you proceed.", tip: "Arrive early to avoid long queues." },
  { title: "Indelible Ink", desc: "Ink mark is applied to prevent duplicate voting.", detail: "Ink is applied to your finger as part of anti-duplication safeguards.", tip: "Do not attempt to remove the mark." },
  { title: "Ballot Slip", desc: "Receive slip and enter voting compartment.", detail: "Maintain secrecy while in the voting compartment.", tip: "No photos or recording in the compartment." },
  { title: "Press EVM Button", desc: "Select candidate/NOTA on EVM ballot unit.", detail: "A beep/indicator confirms vote registration.", tip: "Double-check symbol and name before pressing." },
  { title: "Verify VVPAT", desc: "See printed slip in VVPAT window for a few seconds.", detail: "The slip drops into sealed box automatically.", tip: "If mismatch is seen, alert polling staff immediately." },
];

export default function HowToVote({ openChat }) {
  const [open, setOpen] = useState(null);

  return (
    <main className="min-h-screen px-6 pb-20 pt-24">
      <div className="mx-auto max-w-[1100px]">
        <div className="mb-10">
          <p className="section-eyebrow">Step by Step</p>
          <h1 className="section-title">How to Vote</h1>
          <p className="section-desc">A complete polling-day walkthrough from booth lookup to VVPAT verification.</p>
        </div>

        <div className="mx-auto mb-12 flex max-w-[800px] flex-col">
          {STEPS.map((step, i) => {
            const active = open === i;
            return (
              <div key={step.title} className="grid grid-cols-[56px_1fr] gap-4 sm:grid-cols-[40px_1fr] animate-fadeUp">
                <div className="flex flex-col items-center">
                  <button onClick={() => setOpen(active ? null : i)} className={`relative z-10 flex h-12 w-12 flex-shrink-0 flex-col items-center justify-center rounded-full text-white transition-all ${active ? "bg-saffron shadow-[0_0_0_4px_theme(colors.cream),_0_0_0_6px_theme(colors.saffron),_0_4px_14px_rgba(224,123,31,.3)]" : "bg-navy shadow-[0_0_0_4px_theme(colors.cream),_0_0_0_6px_theme(colors.navy/10)] hover:bg-saffron hover:shadow-[0_0_0_4px_theme(colors.cream),_0_0_0_6px_theme(colors.saffron),_0_4px_14px_rgba(224,123,31,.3)]"}`}>
                    <span className="mb-px font-mono text-[0.6rem] leading-none text-white/55">STEP</span>
                    <span className="text-xs font-semibold">{i + 1}</span>
                  </button>
                  {i < STEPS.length - 1 && <div className="min-h-3 w-0.5 flex-1 bg-gradient-to-b from-navy/10 to-transparent" />}
                </div>

                <div className={`card mb-3 cursor-pointer transition-all ${active ? "border-saffron bg-gradient-to-br from-white to-saffron-pale" : ""}`} onClick={() => setOpen(active ? null : i)}>
                  <div className="flex items-start justify-between gap-3 px-[22px] py-[18px]">
                    <div>
                      <p className="mb-1 font-mono text-[0.68rem] uppercase tracking-wider text-saffron">Step {i + 1}</p>
                      <h3 className="mb-1 font-display text-base font-semibold text-navy">{step.title}</h3>
                      <p className="text-[0.85rem] leading-relaxed text-navy/55">{step.desc}</p>
                    </div>
                    <button className="btn-ghost btn-sm flex-shrink-0"><ChevronDown size={14} className={`${active ? "rotate-180" : ""} transition-transform`} /></button>
                  </div>

                  {active && (
                    <div className="animate-fadeIn px-[22px] pb-[18px]">
                      <div className="mx-[22px] mb-4 h-px bg-navy/10" />
                      <p className="mb-3 text-[0.88rem] leading-7 text-navy/55">{step.detail}</p>
                      <p className="rounded-r-md border-l-4 border-saffron bg-amber-50 px-3.5 py-2.5 text-[0.83rem] leading-snug text-amber-900">{step.tip}</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mx-auto flex max-w-[800px] flex-wrap gap-2">
          {["Can EVMs be tampered with?", "What is NOTA?", "What if my name is missing?"].map((q) => (
            <button key={q} className="inline-flex items-center gap-1.5 rounded-2xl border border-saffron/30 bg-saffron-pale px-3.5 py-1.5 font-body text-[0.8rem] font-medium text-navy transition-all hover:-translate-y-px hover:border-navy hover:bg-navy hover:text-white" onClick={() => openChat?.(q)}>{q}</button>
          ))}
        </div>
      </div>
    </main>
  );
}
