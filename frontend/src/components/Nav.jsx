import { useEffect, useState } from "react";
import { CHAPTERS } from "@/data/portfolio";
import LangToggle from "./LangToggle";
import { useLang } from "@/lib/LangContext";

export default function Nav({ chapter, onJump }) {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full z-50 px-4 sm:px-8 pt-4">
      <header
        data-testid="main-nav-header"
        className={`max-w-[1500px] mx-auto flex items-center justify-between gap-4 px-4 sm:px-6 py-3 rounded-2xl border transition-all duration-500 ${
          scrolled
            ? "bg-[#0A0E13]/85 backdrop-blur-xl border-[#34434B]/70 shadow-[0_10px_40px_rgba(0,0,0,.5)]"
            : "bg-transparent border-transparent"
        }`}
      >
        <button data-testid="nav-brand-button" onClick={() => onJump(0)} className="text-left group shrink-0">
          <div className="font-display text-base sm:text-lg tracking-tight text-[#F1F0EB] leading-none group-hover:text-[#F2B66D] transition-colors">
            Ridwan<span className="text-[#F2B66D] group-hover:text-[#55C8D5] transition-colors">Kulu</span>
          </div>
          <div className="font-hud text-[8px] tracking-[0.3em] text-[#929CA3] uppercase mt-1 hidden sm:block">
            {t.navTag}
          </div>
        </button>

        <nav className="hidden lg:flex items-center gap-0.5 bg-[#0A0E13]/60 backdrop-blur-md border border-[#34434B]/60 rounded-full px-1.5 py-1">
          {CHAPTERS.map((c, i) => (
            <button
              key={c.n}
              data-testid={`nav-chapter-${c.n}-button`}
              onClick={() => onJump(i)}
              className={`font-hud text-[9px] tracking-[0.16em] uppercase px-3 py-1.5 rounded-full transition-all duration-300 ${
                chapter === i
                  ? "bg-[#F2B66D] text-[#070A0D] font-bold"
                  : "text-[#929CA3] hover:text-[#F1F0EB]"
              }`}
            >
              {c.slug}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
          <nav className="flex lg:hidden items-center gap-1.5" data-testid="nav-mobile-chapters">
            {CHAPTERS.map((c, i) => (
              <button
                key={c.n}
                data-testid={`nav-mobile-chapter-${c.n}-button`}
                onClick={() => onJump(i)}
                className={`font-hud text-[8px] w-5 h-5 rotate-45 border flex items-center justify-center transition-colors duration-300 ${
                  chapter === i
                    ? "bg-[#F2B66D] border-[#F2B66D] text-[#070A0D]"
                    : "border-[#34434B] text-[#929CA3] hover:border-[#55C8D5]"
                }`}
              >
                <span className="-rotate-45">{c.n}</span>
              </button>
            ))}
          </nav>
          <LangToggle />
        </div>
      </header>
    </div>
  );
}
