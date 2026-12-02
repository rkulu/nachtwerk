import { CHAPTERS, IDENTITY } from "@/data/portfolio";

export default function Nav({ chapter, onJump }) {
  return (
    <header
      data-testid="main-nav-header"
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-[#070A0D]/85 border-b border-[#34434B]/60"
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
        <button
          data-testid="nav-brand-button"
          onClick={() => onJump(0)}
          className="text-left group"
        >
          <div className="font-display font-black text-lg sm:text-xl tracking-tight text-[#F1F0EB] leading-none group-hover:text-[#F2B66D] transition-colors">
            NACHTWERK
          </div>
          <div className="font-hud text-[9px] tracking-[0.3em] text-[#929CA3] uppercase mt-1 hidden sm:block">
            {IDENTITY.name} — Portfolio
          </div>
        </button>

        <nav className="hidden lg:flex items-center gap-1">
          {CHAPTERS.map((c, i) => (
            <button
              key={c.n}
              data-testid={`nav-chapter-${c.n}-button`}
              onClick={() => onJump(i)}
              className={`font-hud text-[10px] tracking-[0.18em] uppercase px-3 py-2 border transition-colors duration-300 ${
                chapter === i
                  ? "text-[#55C8D5] border-[#55C8D5]/50 bg-[#55C8D5]/5"
                  : "text-[#929CA3] border-transparent hover:text-[#F1F0EB] hover:border-[#34434B]"
              }`}
            >
              <span className="text-[#F2B66D]/80 mr-1.5">{c.n}</span>
              {c.slug}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-5">
          <nav className="flex lg:hidden items-center gap-1.5 mr-1" data-testid="nav-mobile-chapters">
            {CHAPTERS.map((c, i) => (
              <button
                key={c.n}
                data-testid={`nav-mobile-chapter-${c.n}-button`}
                onClick={() => onJump(i)}
                className={`font-hud text-[8px] tracking-[0.1em] w-5 h-5 rotate-45 border flex items-center justify-center transition-colors duration-300 ${
                  chapter === i
                    ? "bg-[#F2B66D] border-[#F2B66D] text-[#070A0D]"
                    : "border-[#34434B] text-[#929CA3] hover:border-[#55C8D5]"
                }`}
              >
                <span className="-rotate-45">{c.n}</span>
              </button>
            ))}
          </nav>
          <div className="hidden md:flex items-center gap-2 font-hud text-[9px] tracking-[0.25em] text-[#929CA3] uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[#48C774] blink-dot" />
            SYS ONLINE
          </div>
          <a
            data-testid="nav-download-cv-button"
            href={IDENTITY.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="font-hud text-[10px] tracking-[0.2em] uppercase px-4 py-2 border border-[#F2B66D]/60 text-[#F2B66D] hover:bg-[#F2B66D] hover:text-[#070A0D] transition-colors duration-300 whitespace-nowrap"
          >
            CV ↓
          </a>
        </div>
      </div>
    </header>
  );
}
