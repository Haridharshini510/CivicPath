import { useEffect, useState } from "react";
import { ExternalLink, Phone, Search, MessageSquare, Loader } from "lucide-react";
import { getResources } from "../data/api.js";

const CATEGORY = {
  registration: { label: "Registration", iconBg: "bg-navy-mid", text: "text-navy-mid" },
  voting: { label: "Voting", iconBg: "bg-success", text: "text-success" },
  official: { label: "Official ECI", iconBg: "bg-navy", text: "text-navy" },
  helpline: { label: "Helpline", iconBg: "bg-warning", text: "text-warning" },
  forms: { label: "Forms", iconBg: "bg-violet-700", text: "text-violet-700" },
  default: { label: "General", iconBg: "bg-slate-600", text: "text-slate-600" },
};

export default function Resources({ openChat }) {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => { getResources().then((r) => setResources(r.data || [])).catch(() => setResources([])).finally(() => setLoading(false)); }, []);

  const filtered = resources.filter((r) => (filter === "all" || r.category === filter) && (!search || `${r.title} ${r.description}`.toLowerCase().includes(search.toLowerCase())));

  return (
    <main className="min-h-screen px-6 pb-20 pt-24">
      <div className="mx-auto max-w-[1100px]">
        <div className="mb-8 flex flex-wrap items-center gap-4 rounded-2xl bg-navy px-6 py-[18px] text-white">
          <Phone size={20} />
          <div>
            <p className="mb-0.5 text-base font-semibold">Voter Helpline: 1950</p>
            <p className="text-[0.78rem] leading-snug text-white/55">Toll-free support for voter registration, booth info, and assistance.</p>
          </div>
          <a href="tel:1950" className="btn btn-accent btn-sm ml-auto">Call 1950</a>
        </div>

        <div className="mb-7 flex flex-wrap items-center gap-4">
          <div className="relative min-w-[200px] flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-navy/40" />
            <input className="form-input pl-9" placeholder="Search resources" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className="flex flex-wrap gap-2">
            {["all", ...Object.keys(CATEGORY).filter((k) => k !== "default")].map((cat) => <button key={cat} className={`btn btn-sm ${filter === cat ? "btn-primary" : "btn-outline"}`} onClick={() => setFilter(cat)}>{cat === "all" ? "All" : CATEGORY[cat].label}</button>)}
          </div>
        </div>

        {loading ? (
          <div className="py-16 text-center"><Loader className="mx-auto animate-spinSoft text-saffron" /></div>
        ) : (
          <div className="mb-8 grid grid-cols-3 gap-4 lg:grid-cols-2 sm:grid-cols-1">
            {filtered.map((r) => {
              const c = CATEGORY[r.category] || CATEGORY.default;
              return (
                <div key={r.id} className="card flex flex-col transition-all hover:-translate-y-0.5 hover:shadow-md">
                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-3.5 flex items-center justify-between">
                      <div className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-[10px] text-white ${c.iconBg}`}><ExternalLink size={16} /></div>
                      <span className={`badge badge-category ${c.text}`}>{c.label}</span>
                    </div>
                    <h3 className="mb-1.5 font-display text-[0.95rem] font-semibold leading-snug text-navy">{r.title}</h3>
                    <p className="mb-4 flex-1 text-[0.82rem] leading-relaxed text-navy/40">{r.description}</p>
                    <div className="mt-auto flex flex-wrap gap-2">
                      {r.url.startsWith("tel:") ? <a href={r.url} className="btn btn-primary btn-sm"><Phone size={13}/>Call</a> : <a href={r.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm"><ExternalLink size={13}/>Open</a>}
                      <button className="btn btn-ghost btn-sm" onClick={() => openChat?.(`Tell me more about ${r.title}`)}><MessageSquare size={13}/>Ask AI</button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="rounded-2xl bg-cream-alt px-5 py-4 text-center text-[0.8rem] leading-relaxed text-navy/40">VoteGuide provides educational guidance. For final updates and official notifications, always verify directly on eci.gov.in.</div>
      </div>
    </main>
  );
}
