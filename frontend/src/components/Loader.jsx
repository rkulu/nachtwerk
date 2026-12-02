import { useEffect, useState } from "react";

export default function Loader({ ready }) {
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [raf, setRaf] = useState(0);

  useEffect(() => {
    let p = 0;
    let last = performance.now();
    let rafId;
    const tick = (now) => {
      const dt = now - last;
      last = now;
      p = Math.min(100, p + dt * 0.055);
      setProgress(Math.floor(p));
      if (p < 100) rafId = requestAnimationFrame(tick);
      else setTimeout(() => setHidden(true), 500);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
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
      <div className="font-display text-4xl sm:text-5xl tracking-tight text-[#F1F0EB]">
        Ridwan<span className="text-[#F2B66D]">Kulu</span>
      </div>
      <div className="w-48 sm:w-56 mt-7 h-[3px] bg-[#34434B]/50 overflow-hidden rounded-full">
        <div
          className="h-full bg-gradient-to-r from-[#F2B66D] to-[#55C8D5] transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="flex items-center justify-between w-48 sm:w-56 mt-3 font-hud text-[10px] tracking-[0.25em] text-[#929CA3]">
        <span>LOADING COMPLEX</span>
        <span className="text-[#55C8D5]" data-testid="loader-progress">{progress}%</span>
      </div>
    </div>
  );
}
