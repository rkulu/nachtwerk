import { useEffect, useState } from "react";
import { CHAPTERS, chapterLabel } from "@/data/portfolio";
import { useLang } from "@/lib/LangContext";
import LangToggle from "./LangToggle";

export default function Nav({ chapter, onJump }) {
  const [scrolled, setScrolled] = useState(false);
  const { lang, t } = useLang();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="main-nav-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? "bg-[#070A0D]/90 backdrop-blur-xl border-b border-[#34434B]/60" : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-[1500px] mx-auto px-5 sm:px-8 h-[64px] flex items-center justify-between gap-4">
        <button
          data-testid="nav-brand-button"
          onClick={() => onJump(0)}
          className="flex items-center gap-2.5 group shrink-0"
        >
          <span className="w-9 h-9 rounded-lg bg-[#F2B66D] text-[#070A0D] font-display text-[13px] font-bold flex items-center justify-center tracking-tight group-hover:bg-[#55C8D5] transition-colors duration-300">
            RK
          </span>
          <span className="hidden sm:block font-hud text-[10px] tracking-[0.28em] text-[#929CA3] group-hover:text-[#F1F0EB] transition-colors uppercase">
            Ridwan Kulu
          </span>
        </button>

        <nav className="hidden lg:flex items-center gap-7" aria-label={t.navTag}>
          {CHAPTERS.map((c, i) => (
            <button
              key={c.n}
              data-testid={`nav-chapter-${c.n}-button`}
              onClick={() => onJump(i)}
              className={`relative font-hud text-[10px] tracking-[0.18em] uppercase py-2 transition-colors duration-300 ${
                chapter === i ? "text-[#F1F0EB]" : "text-[#929CA3] hover:text-[#F1F0EB]"
              }`}
            >
              <span className={`mr-1.5 ${chapter === i ? "text-[#F2B66D]" : "text-[#34434B]"}`}>{c.n}</span>
              {chapterLabel(lang, i)}
              <span
                className={`absolute left-0 -bottom-[1px] h-[2px] bg-[#F2B66D] transition-all duration-300 ${
                  chapter === i ? "w-full" : "w-0"
                }`}
              />
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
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
      </div>
    </header>
  );
}
