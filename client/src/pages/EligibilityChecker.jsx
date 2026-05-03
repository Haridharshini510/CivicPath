import { useState } from "react";
import { ArrowRight, AlertCircle } from "lucide-react";

const QUESTIONS = [
  { id: "citizenship", question: "Are you a citizen of India?", options: [{ value: "yes", label: "Yes, I am an Indian citizen" }, { value: "no", label: "No, I am not" }, { value: "oci", label: "I hold OCI status" }] },
  { id: "age", question: "How old are you?", options: [{ value: "18plus", label: "18 years or older" }, { value: "17", label: "I am 17" }, { value: "under17", label: "Under 17" }] },
  { id: "registration", question: "Are you registered in the electoral roll?", options: [{ value: "yes", label: "Yes" }, { value: "no", label: "No" }, { value: "unsure", label: "Not sure" }] },
  { id: "mental", question: "Declared of unsound mind by a competent court?", options: [{ value: "no", label: "No" }, { value: "yes", label: "Yes" }] },
  { id: "disqualified", question: "Any legal disqualification or 2+ years sentence?", options: [{ value: "no", label: "No" }, { value: "yes", label: "Yes" }, { value: "unsure", label: "Unsure" }] },
];

function getResult(a) {
  if (a.citizenship === "no" || a.citizenship === "oci") return { verdict: "ineligible", title: "Not Eligible", reason: "Only Indian citizens can vote.", steps: ["Voting rights are restricted to Indian citizens.", "Check ECI legal guidance for citizenship criteria."], chatPrompt: "What are citizenship requirements for voting in India?" };
  if (a.age === "under17") return { verdict: "ineligible", title: "Too Young to Vote", reason: "Minimum voting age is 18.", steps: ["You can pre-register at 17.", "Apply on voters.eci.gov.in."], chatPrompt: "How can 17-year-olds pre-register to vote?" };
  if (a.age === "17") return { verdict: "preregister", title: "You Can Pre-Register", reason: "You are not yet eligible to vote, but pre-registration is allowed.", steps: ["Use Form 6B where applicable.", "Track your status in Voter Services portal."], chatPrompt: "Explain pre-registration for 17-year-olds in India." };
  if (a.registration === "no") return { verdict: "register", title: "Eligible but Unregistered", reason: "You meet criteria but need registration.", steps: ["Submit Form 6 online.", "Keep ID and address proofs ready."], chatPrompt: "How do I register as a first-time voter in India?" };
  if (a.disqualified === "unsure") return { verdict: "verify", title: "Verify Your Status", reason: "You may be eligible, but verify legal disqualification status.", steps: ["Call 1950 for guidance.", "Contact local ERO/BLO office."], chatPrompt: "How do I verify voting disqualification status in India?" };
  return { verdict: "eligible", title: "You Are Eligible", reason: "You appear to meet the core eligibility criteria.", steps: ["Locate your polling booth.", "Carry approved photo ID.", "Check poll date for your constituency."], chatPrompt: "What should I carry on polling day in India?" };
}

const verdictStyle = {
  eligible: "bg-green-50 border-green-200 text-green-700",
  ineligible: "bg-red-50 border-red-200 text-red-600",
  preregister: "bg-blue-50 border-blue-200 text-blue-600",
  register: "bg-saffron-pale border-saffron/30 text-saffron",
  verify: "bg-amber-50 border-amber-200 text-amber-700",
};

const progressWidth = ["w-0", "w-1/5", "w-2/5", "w-3/5", "w-4/5", "w-full"];

export default function EligibilityChecker({ openChat }) {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const pick = (questionId, value) => {
    const next = { ...answers, [questionId]: value };
    setAnswers(next);
    if (idx < QUESTIONS.length - 1) setIdx((x) => x + 1);
    else setResult(getResult(next));
  };

  return (
    <main className="min-h-screen px-4 pb-10 pt-16">
      <div className="py-[72px]">
        <div className="card mx-auto mb-5 max-w-[600px]">
          <div className="h-1 bg-cream-alt"><div className={`h-full bg-gradient-to-r from-saffron to-saffron-light transition-all duration-500 ${result ? "w-full" : progressWidth[idx]}`} /></div>
          <div className="px-9 pb-7 pt-8">
            {!result ? (
              <>
                <p className="mb-3 font-mono text-[0.72rem] font-medium uppercase tracking-[0.1em] text-saffron">Question {idx + 1} of {QUESTIONS.length}</p>
                <h2 className="mb-2.5 font-display text-[1.35rem] font-bold leading-tight text-navy">{QUESTIONS[idx].question}</h2>
                <p className="mb-5 flex items-start gap-1.5 text-[0.82rem] leading-snug text-navy/50"><AlertCircle size={14} className="mt-px" />Answer based on your current legal and registration status.</p>
                <div className="mb-4 flex flex-col gap-2.5">
                  {QUESTIONS[idx].options.map((opt) => (
                    <button key={opt.value} className="group flex items-center gap-3.5 rounded-2xl border border-navy/10 bg-cream px-4 py-3.5 text-left font-body text-[0.92rem] text-navy transition-all duration-150 hover:translate-x-1 hover:border-saffron hover:bg-saffron-pale" onClick={() => pick(QUESTIONS[idx].id, opt.value)}>
                      <span className="h-[18px] w-[18px] flex-shrink-0 rounded-full border-2 border-navy/10 transition-all group-hover:border-saffron group-hover:bg-saffron" />
                      <span>{opt.label}</span>
                      <ArrowRight size={14} className="ml-auto flex-shrink-0 text-navy/30 transition-transform group-hover:translate-x-1 group-hover:text-saffron" />
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="animate-fadeIn text-center">
                <div className={`mx-auto mb-[18px] flex h-[72px] w-[72px] items-center justify-center rounded-full border-2 ${verdictStyle[result.verdict] || verdictStyle.verify}`}><span className="text-2xl">?</span></div>
                <h3 className={`mb-2.5 font-display text-[1.45rem] font-bold ${(verdictStyle[result.verdict] || "").split(" ").find((c) => c.startsWith("text-"))}`}>{result.title}</h3>
                <p className="mx-auto mb-6 max-w-[460px] text-[0.92rem] leading-7 text-navy/60">{result.reason}</p>
                <div className="mb-[18px] w-full rounded-2xl bg-cream p-[18px] text-left">
                  <p className="mb-3 font-mono text-[0.68rem] uppercase tracking-wider text-navy/40">Next Steps</p>
                  <ul className="flex list-none flex-col gap-2.5">{result.steps.map((s, i) => <li key={i} className="flex gap-2.5 text-[0.88rem] leading-snug text-navy/60"><span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-navy text-[0.68rem] font-bold text-white">{i + 1}</span>{s}</li>)}</ul>
                </div>
                <div className="flex flex-wrap justify-center gap-3"><button className="btn-outline" onClick={() => { setIdx(0); setAnswers({}); setResult(null); }}>Check Again</button><button className="btn-primary" onClick={() => openChat?.(result.chatPrompt)}>Ask AI</button></div>
              </div>
            )}
          </div>
        </div>

        <div className="mx-auto flex max-w-[600px] items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3.5 text-[0.82rem] leading-relaxed text-amber-900"><AlertCircle size={14} className="mt-px flex-shrink-0" />Final eligibility decisions are governed by the Representation of the People Act and official ECI records.</div>
      </div>
    </main>
  );
}
