import { useState } from "react";

const TYPES = [
  {
    id: "lok",
    name: "Lok Sabha",
    subtitle: "House of the People",
    icon: "???",
    bannerClass: "bg-navy",
    accentClass: "text-saffron",
    desc: "National parliamentary election where MPs are directly elected.",
    facts: [{ label: "Seats", value: "543" }, { label: "Term", value: "5 years" }, { label: "System", value: "FPTP" }],
    details: [["Majority", "272+ seats form government"], ["Coverage", "All parliamentary constituencies"], ["Authority", "Election Commission of India"]],
  },
  {
    id: "vidhan",
    name: "Vidhan Sabha",
    subtitle: "State Legislative Assembly",
    icon: "???",
    bannerClass: "bg-navy-mid",
    accentClass: "text-saffron",
    desc: "State-level direct elections for MLAs and state governments.",
    facts: [{ label: "Term", value: "5 years" }, { label: "System", value: "FPTP" }, { label: "Scope", value: "State" }],
    details: [["Variation", "Seat counts vary by state"], ["Authority", "ECI + state machinery"], ["Outcome", "CM and state cabinet formation"]],
  },
];

export default function ElectionTypes({ openChat }) {
  const [openId, setOpenId] = useState("lok");

  return (
    <main className="min-h-screen px-6 pb-20 pt-24">
      <div className="mx-auto max-w-[1100px]">
        <div className="mb-10">
          <p className="section-eyebrow">Know the Difference</p>
          <h1 className="section-title">Types of Elections</h1>
          <p className="section-desc">National and state elections have distinct scopes and outcomes.</p>
        </div>

        <div className="mb-12 grid grid-cols-2 gap-5 md:grid-cols-1">
          {TYPES.map((type) => {
            const open = openId === type.id;
            return (
              <div key={type.id} className={`card transition-all ${open ? "border-saffron" : ""}`}>
                <div className={`flex items-center gap-4 px-6 py-5 ${type.bannerClass}`}>
                  <span className="flex-shrink-0 text-[2rem]">{type.icon}</span>
                  <div>
                    <h3 className="font-display text-[1.25rem] font-bold text-white">{type.name}</h3>
                    <p className="mt-0.5 text-[0.78rem] text-white/55">{type.subtitle}</p>
                  </div>
                </div>

                <div className="p-6">
                  <p className="mb-[18px] text-[0.88rem] leading-7 text-navy/55">{type.desc}</p>
                  <div className="mb-[18px] grid grid-cols-3 gap-2.5 sm:grid-cols-2">
                    {type.facts.map((f) => (
                      <div key={f.label} className="rounded-lg bg-cream px-3 py-2.5">
                        <span className={`mb-1 block font-display text-base font-bold leading-none ${type.accentClass}`}>{f.value}</span>
                        <span className="text-[0.7rem] uppercase tracking-wider text-navy/40">{f.label}</span>
                      </div>
                    ))}
                  </div>

                  {open && (
                    <div className="mb-4 mt-1 flex animate-fadeIn flex-col gap-3 border-t border-navy/10 pt-4">
                      {type.details.map(([label, value]) => (
                        <div key={label} className="grid grid-cols-[120px_1fr] items-baseline gap-2.5 sm:grid-cols-1">
                          <span className="font-mono text-[0.7rem] uppercase tracking-wider text-navy/40">{label}</span>
                          <span className="text-[0.85rem] leading-snug text-navy/55">{value}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-1 flex items-center justify-between gap-2.5 border-t border-navy/10 pt-3.5">
                    <button className="btn btn-outline btn-sm" onClick={() => setOpenId(open ? "" : type.id)}>{open ? "Hide details" : "View details"}</button>
                    <button className="btn btn-primary btn-sm" onClick={() => openChat?.(`Explain ${type.name} elections in detail.`)}>Ask AI</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
