import { useEffect, useRef } from "react";
import { CHAPTERS, chapterLabel } from "@/data/portfolio";
import { scrollState } from "@/lib/scrollState";
import { useLang } from "@/lib/LangContext";

export default function Rail({ chapter, onJump }) {
  const { t, lang } = useLang();
  const fill = useRef(null);
  const readout = useRef(null);

  useEffect(() => {
    let raf;
    const loop = () => {
      if (fill.current) fill.current.style.transform = `scaleY(${scrollState.t})`;
      if (readout.current)
        readout.current.textContent = `${String(chapter + 1).padStart(2, "0")} / 06`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [chapter]);

  return (
    <div
      data-testid="nav-progress-rail"
      className="fixed right-5 xl:right-8 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-4"
    >
      <div className="font-hud text-[9px] tracking-[0.3em] text-[#929CA3]" style={{ writingMode: "vertical-rl" }}>
        {t.rail}
      </div>
      <div className="rail__track">
        <div ref={fill} className="rail__fill" style={{ transform: "scaleY(0)" }} />
      </div>
      <div className="font-hud text-[10px] text-[#F2B66D]" ref={readout} data-testid="rail-readout">
        01 / 06
      </div>
      <div className="flex flex-col gap-2">
        {CHAPTERS.map((c, i) => (
          <button
            key={c.n}
            data-testid={`rail-chapter-${c.n}-button`}
            onClick={() => onJump(i)}
            title={`${c.n} — ${chapterLabel(lang, i)}`}
            aria-label={`${c.n} — ${chapterLabel(lang, i)}`}
            aria-current={chapter === i ? "step" : undefined}
            className={`rail__dot ${chapter === i ? "is-active" : ""}`}
          >
            <span className="rail__dot-shape" />
            <span className="rail__tip font-hud">
              <i>{c.n}</i>
              {chapterLabel(lang, i)}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
