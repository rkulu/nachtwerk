import { useEffect, useRef, useState } from "react";
import Reveal from "../Reveal";
import { IDENTITY } from "@/data/portfolio";
import { useLang } from "@/lib/LangContext";

function RevealPhoto() {
  const wrap = useRef(null);
  const canvasRef = useRef(null);
  const [mode, setMode] = useState("work"); // "work" | "formal"

  useEffect(() => {
    const workImg = new Image();
    workImg.src = IDENTITY.photo;
    const formalImg = new Image();
    formalImg.src = "/nachtwerk/ridwan-kulu.png";

    let blobs = [];
    const NUM = 26;
    const init = () => {
      const el = wrap.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const size = 200;
      canvasRef.current.width = rect.width;
      canvasRef.current.height = rect.height;
      const cell = Math.ceil(rect.width / NUM);
      blobs = [];
      for (let y = 0; y < Math.ceil(rect.height / cell); y++) {
        for (let x = 0; x < NUM; x++) {
          blobs.push({ x: x * cell, y: y * cell, s: cell, a: 0 });
        }
      }
      draw();
    };

    const draw = () => {
      const c = canvasRef.current;
      if (!c) return;
      const ctx = c.getContext("2d");
      ctx.clearRect(0, 0, c.width, c.height);
      const img = mode === "work" ? workImg : formalImg;
      const iw = img.naturalWidth || img.width;
      const ih = img.naturalHeight || img.height;
      if (!iw || !ih) return;
      const scale = Math.max(c.width / iw, c.height / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (c.width - dw) / 2;
      const dy = (c.height - dh) / 2;
      ctx.globalAlpha = 0.15;
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.globalAlpha = 1;
      blobs.forEach((b) => {
        if (b.a <= 0) return;
        ctx.globalAlpha = b.a;
        ctx.drawImage(img, b.x, b.y, b.s, b.s, b.x, b.y, b.s, b.s);
      });
      ctx.globalAlpha = 1;
    };

    const onMove = (e) => {
      const rect = wrap.current.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      blobs.forEach((b) => {
        const cx = b.x + b.s / 2;
        const cy = b.y + b.s / 2;
        const d = Math.hypot(cx - mx, cy - my);
        b.a = Math.max(0, 1 - d / 120);
      });
      draw();
    };

    init();
    const el = wrap.current;
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", () => { blobs.forEach(b => b.a = 0); draw(); });
    window.addEventListener("resize", init);
    return () => {
      el.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", init);
    };
  }, [mode]);

  return (
    <div
      ref={wrap}
      data-testid="operator-photo-reveal"
      onClick={() => setMode((m) => (m === "work" ? "formal" : "work"))}
      className="relative max-w-sm lg:ml-auto cursor-pointer select-none"
      title="Click to switch photo"
    >
      <canvas ref={canvasRef} className="w-full aspect-[4/5] block rounded-xl" />
      <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-[#070A0D]/70 via-transparent to-transparent pointer-events-none" />
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
        <span className="font-display-bold text-lg text-[#F1F0EB]">Ridwan Kulu</span>
        <span className="font-hud text-[8px] tracking-[0.2em] text-[#F2B66D] uppercase bg-[#070A0D]/70 backdrop-blur px-2.5 py-1.5 rounded-full border border-[#F2B66D]/40">
          {mode === "work" ? "ON DUTY // PLTU SULBAGUT-1" : "FORMAL PORTRAIT"}
        </span>
      </div>
    </div>
  );
}

export default function Operator() {
  const { t } = useLang();

  return (
    <section id="ch-02" data-testid="chapter-02" className="relative h-[230vh]">
      <div className="lg:sticky lg:top-0 lg:h-screen flex items-center">
        <div className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-14 py-28 w-full">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <Reveal>
                <div className="font-hud text-[10px] tracking-[0.35em] text-[#55C8D5] uppercase flex items-center gap-3">
                  <span className="text-[#F2B66D]">02</span> — {t.opKicker.split("— ")[1] || t.opKicker}
                </div>
                <h2 className="font-display uppercase tracking-tight text-3xl sm:text-4xl lg:text-6xl text-[#F1F0EB] mt-4">
                  The <span className="text-[#F2B66D]">Operator</span>
                </h2>
                <p className="text-base sm:text-lg text-[#D5A66F] mt-6 max-w-2xl leading-relaxed">{t.opLead}</p>
                <p className="text-sm sm:text-base text-[#929CA3] mt-4 max-w-2xl leading-relaxed">{t.opBody}</p>
                <p className="text-sm sm:text-base text-[#929CA3] mt-4 max-w-2xl leading-relaxed">{t.opBody2}</p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-10 max-w-2xl border-l-2 border-[#F2B66D] pl-5" data-testid="operator-location">
                  <span className="hud-label">{t.opLocLabel}</span>
                  <div className="font-display-bold text-2xl sm:text-3xl text-[#F1F0EB] mt-1.5">
                    {IDENTITY.location}
                  </div>
                  <div className="font-hud text-[10px] tracking-[0.25em] text-[#55C8D5] mt-2 uppercase">
                    DCS (Turbine) Operator · PLTU Sulbagut-1
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.2}>
                <RevealPhoto />
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
