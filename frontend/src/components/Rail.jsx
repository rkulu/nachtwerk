import { useEffect, useRef } from "react";
import { CHAPTERS } from "@/data/portfolio";
import { scrollState } from "@/lib/scrollState";
import { useLang } from "@/lib/LangContext";

export default function Rail({ chapter, onJump }) {
  const { t } = useLang();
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
      <div className="relative w-[2px] h-40 bg-[#34434B]/60">
        <div
          ref={fill}
          className="absolute inset-0 bg-[#55C8D5] origin-top"
          style={{ transform: "scaleY(0)", boxShadow: "0 0 8px rgba(85,200,213,.8)" }}
        />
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
            title={`${c.n} — ${c.slug}`}
            className={`w-2 h-2 rotate-45 border transition-all duration-300 ${
              chapter === i
                ? "bg-[#F2B66D] border-[#F2B66D]"
                : "bg-transparent border-[#929CA3]/60 hover:border-[#55C8D5] hover:bg-[#55C8D5]/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
