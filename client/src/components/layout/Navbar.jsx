import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { MessageSquare, CheckCircle, BookOpen, Vote, Link2, Menu, X } from "lucide-react";
import voteLogo from "../../assets/votelogo.png";

const NAV = [
  { to: "/chat", label: "AI Assistant", icon: MessageSquare },
  { to: "/eligibility", label: "Eligibility", icon: CheckCircle },
  { to: "/how-to-vote", label: "How to Vote", icon: Vote },
  { to: "/election-types", label: "Election Types", icon: BookOpen },
  { to: "/resources", label: "Resources", icon: Link2 },
];

export default function Navbar({ onOpenChat }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";
  const transparentMode = isHome && !scrolled && !menuOpen;
  const headerClass = transparentMode
    ? "bg-transparent"
    : "bg-navy/95 backdrop-blur-md shadow-[0_2px_20px_rgba(0,0,0,0.25)]";

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  return (
    <header className={`fixed left-0 right-0 top-0 z-[800] flex h-16 items-center transition-all duration-300 ${headerClass}`}>
      <div className="mx-auto flex w-full max-w-[1100px] items-center justify-between gap-4 px-6">
        <NavLink to="/" className="flex flex-shrink-0 items-center gap-0.5 no-underline">
          <img src={voteLogo} alt="VoteGuide" className="h-24 w-auto" />
          <span className="-ml-2 font-display text-[1.2rem] font-bold tracking-tight text-white">Civic<em className="italic text-saffron-light">Path</em></span>
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-white/45">India</span>
        </NavLink>

        <nav className="hidden items-center gap-0.5 md:flex">
          {NAV.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} className={({ isActive }) => `flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[0.83rem] font-medium no-underline transition-all duration-150 ${isActive ? "bg-white/12 text-white" : "text-white/65 hover:bg-white/8 hover:text-white"}`}>
              <Icon size={14} /> {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button className="btn btn-accent btn-sm hidden md:inline-flex" onClick={onOpenChat}><MessageSquare size={14}/> Ask AI</button>
          <button className="flex flex-col gap-1.5 border-none bg-transparent p-1 text-white md:hidden" onClick={() => setMenuOpen((x) => !x)} aria-label="menu">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="absolute left-0 right-0 top-16 flex flex-col gap-1 bg-navy/98 px-4 pb-5 md:hidden">
          {NAV.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} className={({ isActive }) => `flex items-center gap-3 rounded-md px-4 py-3 text-[0.95rem] no-underline ${isActive ? "bg-white/12 text-white" : "text-white/70 hover:bg-white/8 hover:text-white"}`}>
              <Icon size={17} /> {label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
