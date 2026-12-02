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
    <header
      data-testid="main-nav-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? "bg-[#070A0D]/85 backdrop-blur-xl border-b border-[#34434B]/60" : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-[1500px] mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between gap-4">
        <button data-testid="nav-brand-button" onClick={() => onJump(0)} className="text-left group shrink-0">
          <div className="font-display text-lg sm:text-xl tracking-tight text-[#F1F0EB] leading-none">
            Ridwan<span className="text-[#F2B66D]">Kulu</span>
          </div>
        </button>

        <nav className="hidden lg:flex items-center gap-7">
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
              {c.slug}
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
