import { useEffect, useRef, useState } from "react";

export default function Loader({ ready }) {
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);
  const raf = useRef(0);

  useEffect(() => {
    let p = 0;
    let last = performance.now();
    const tick = (now) => {
      const dt = now - last;
      last = now;
      p = Math.min(100, p + dt * 0.055);
      setProgress(Math.floor(p));
      if (p < 100) raf.current = requestAnimationFrame(tick);
      else setTimeout(() => setHidden(true), 500);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, []);

  useEffect(() => {
    document.body.style.overflow = hidden ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [hidden]);

  const done = progress >= 100 && ready;

  return (
    <div
      data-testid="loader"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#070A0D] transition-opacity duration-700 ${
        done ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{ visibility: hidden ? "hidden" : "visible" }}
    >
      <div className="font-hud text-[10px] tracking-[0.4em] text-[#929CA3] uppercase mb-6">
        Nachtwerk — Night Shift 02:40 WITA
      </div>
      <div className="font-display text-6xl sm:text-7xl font-black tracking-tight text-[#F1F0EB]">
        NW
        <span className="text-[#F2B66D]">.</span>
      </div>
      <div className="w-52 sm:w-64 mt-8 h-[3px] bg-[#34434B]/50 overflow-hidden">
        <div
          className="h-full bg-[#F2B66D] transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%`, boxShadow: "0 0 12px rgba(242,182,109,.7)" }}
        />
      </div>
      <div className="flex items-center justify-between w-52 sm:w-64 mt-3 font-hud text-[10px] tracking-[0.25em] text-[#929CA3]">
        <span>MEMUAT KOMPLEKS</span>
        <span className="text-[#55C8D5]" data-testid="loader-progress">{progress}%</span>
      </div>
    </div>
  );
}
