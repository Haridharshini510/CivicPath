import { NavLink } from "react-router-dom";
import { ExternalLink, Phone } from "lucide-react";
import voteLogo from "../../assets/votelogo.png";

export default function Footer() {
  return (
    <footer className="mt-auto bg-navy pb-6 pt-14 text-white/65">
      <div className="mx-auto mb-10 grid max-w-[1100px] grid-cols-1 gap-12 px-6 md:grid-cols-3 xl:grid-cols-[2fr_1fr_1fr]">
        <div>
          <div className="mb-1.5 flex items-center gap-0">
            <img src={voteLogo} alt="VoteGuide" className="h-24 w-auto" />
            <span className="font-display text-[1.15rem] font-bold text-white">Civic<em className="italic text-saffron-light">Path</em></span>
          </div>
          <p className="mb-4 max-w-[280px] text-[0.85rem] leading-7">AI-powered educational assistant for Indian elections. Not affiliated with ECI.</p>
          <a href="tel:1950" className="inline-flex items-center gap-1.5 rounded-md border border-saffron/30 bg-saffron/15 px-3.5 py-1.5 text-[0.82rem] font-semibold text-saffron-light no-underline"><Phone size={13}/>Voter Helpline: 1950</a>
        </div>

        <div>
          <h4 className="mb-3.5 font-display text-[0.85rem] font-bold uppercase tracking-wider text-white">Features</h4>
          <div className="flex flex-col gap-2">
            {[["/chat","AI Assistant"],["/eligibility","Eligibility Checker"],["/how-to-vote","How to Vote"],["/election-types","Election Types"],["/resources","Resources"]].map(([to,label]) => <NavLink key={to} to={to} className="inline-flex items-center gap-1 text-[0.85rem] text-white/55 no-underline transition-colors hover:text-saffron-light">{label}</NavLink>)}
          </div>
        </div>

        <div>
          <h4 className="mb-3.5 font-display text-[0.85rem] font-bold uppercase tracking-wider text-white">Official Sources</h4>
          <div className="flex flex-col gap-2">
            {[ ["https://eci.gov.in","ECI Official"], ["https://voters.eci.gov.in","Voters Portal"], ["https://www.nvsp.in","NVSP Portal"] ].map(([href,label]) => <a key={href} href={href} target="_blank" rel="noopener" className="inline-flex items-center gap-1 text-[0.85rem] text-white/55 no-underline transition-colors hover:text-saffron-light">{label}<ExternalLink size={11}/></a>)}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1100px] border-t border-white/8 px-6 pt-6">
        <p className="mb-2.5 text-[0.78rem] leading-7 text-white/40">Disclaimer: Educational assistant only. Verify final details on <a href="https://eci.gov.in" target="_blank" rel="noopener" className="text-white/55 underline">ECI website</a>.</p>
        <p className="text-[0.74rem] text-white/25">© {new Date().getFullYear()} VoteGuide India · Educational use only</p>
      </div>
    </footer>
  );
}
