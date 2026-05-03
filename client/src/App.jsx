import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";
import ChatWidget from "./components/chat/ChatWidget.jsx";
import Home from "./pages/Home.jsx";
import ChatAssistant from "./pages/ChatAssistant.jsx";
import EligibilityChecker from "./pages/EligibilityChecker.jsx";
import ElectionTypes from "./pages/ElectionTypes.jsx";
import HowToVote from "./pages/HowToVote.jsx";
import Resources from "./pages/Resources.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return null;
}

export default function App() {
  const [chatOpen, setChatOpen] = useState(false);
  const [pendingPrompt, setPendingPrompt] = useState(null);
  const openChat = (prompt = null) => { setPendingPrompt(prompt); setChatOpen(true); };

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar onOpenChat={() => openChat()} />
      <Routes>
        <Route path="/" element={<Home openChat={openChat} />} />
        <Route path="/chat" element={<ChatAssistant />} />
        <Route path="/eligibility" element={<EligibilityChecker openChat={openChat} />} />
        <Route path="/election-types" element={<ElectionTypes openChat={openChat} />} />
        <Route path="/how-to-vote" element={<HowToVote openChat={openChat} />} />
        <Route path="/resources" element={<Resources openChat={openChat} />} />
      </Routes>
      <Footer />

      <ChatWidget isOpen={chatOpen} onClose={() => { setChatOpen(false); setPendingPrompt(null); }} pendingPrompt={pendingPrompt} onPromptConsumed={() => setPendingPrompt(null)} />

      <button className="fab fixed bottom-7 right-7 z-[900] flex items-center gap-2.5 rounded-[50px] border-none bg-navy px-5 py-3.5 pl-4 text-[0.9rem] font-semibold text-white shadow-[0_4px_24px_rgba(13,27,42,.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-saffron hover:shadow-[0_8px_32px_rgba(224,123,31,.4)] sm:rounded-full sm:p-3.5" onClick={() => openChat()}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        <span className="sm:hidden">Ask AI</span>
      </button>
    </div>
  );
}
