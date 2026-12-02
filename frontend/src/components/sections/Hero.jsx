import { useEffect, useState } from "react";
import { IDENTITY } from "@/data/portfolio";

function useTelemetry() {
  const [d, setD] = useState({ clock: "—", freq: 50.0, mw: 45.2, rpm: 3000, vib: 2.1 });
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Makassar",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () =>
      setD({
        clock: fmt.format(new Date()) + " WITA",
        freq: 50 + (Math.random() - 0.5) * 0.08,
        mw: 44 + Math.random() * 4,
        rpm: 3000 + Math.round((Math.random() - 0.5) * 6),
        vib: 1.8 + Math.random() * 0.8,
      });
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return d;
}

const Row = ({ k, v, unit, accent }) => (
  <div className="flex items-center justify-between py-2 border-b border-[#34434B]/40 last:border-0">
    <span className="font-hud text-[10px] tracking-[0.25em] text-[#929CA3] uppercase">{k}</span>
    <span className={`font-hud text-sm ${accent ? "text-[#55C8D5]" : "text-[#F2B66D]"}`} data-testid={`telemetry-${k.toLowerCase().replace(/[^a-z]+/g, "-")}`}>
      {v} <span className="text-[#929CA3] text-[10px]">{unit}</span>
    </span>
  </div>
);

export default function Hero() {
  const t = useTelemetry();
  const enter = () => document.getElementById("ch-02")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="ch-01" data-testid="chapter-01" className="relative h-screen">
      <div className="absolute inset-x-0 bottom-0 h-1/3 lg:h-3/4 bg-gradient-to-t from-[#0A0E13]/90 via-[#0A0E13]/40 to-transparent pointer-events-none" />
      <div className="relative h-full max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 pt-24 pb-20 flex flex-col justify-end">
        <div className="grid lg:grid-cols-12 gap-10 items-end w-full">
          <div className="lg:col-span-7">
            <div className="font-hud text-[10px] sm:text-xs tracking-[0.35em] text-[#55C8D5] uppercase flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#55C8D5]/70" />
              Portfolio / 2026 — Open to collaboration
            </div>
            <h1 className="font-display font-black uppercase leading-[0.92] tracking-tight text-[clamp(2.7rem,8.5vw,6.5rem)] mt-5 text-[#F1F0EB]">
              Ridwan<br />
              <span className="bg-gradient-to-r from-[#F2B66D] via-[#D5A66F] to-[#55C8D5] bg-clip-text text-transparent">
                Y. Kulu
              </span>
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-hud text-xs sm:text-sm tracking-[0.22em] uppercase">
              <span className="text-[#F2B66D]">Backend Developer</span>
              <span className="text-[#34434B]">/</span>
              <span className="text-[#F2B66D]">DCS Turbine Operator</span>
            </div>
            <p className="font-cinzel text-lg sm:text-2xl text-[#D5A66F] mt-6 tracking-wide">
              BETWEEN CODE &amp; POWER
            </p>
            <p className="text-sm sm:text-base text-[#929CA3] max-w-xl mt-5 leading-relaxed">
              Lulusan Sistem Informasi dan Operator Turbin DCS di PLTU Sulbagut-1. Di luar operasi
              pembangkit, saya membangun API, database, dan solusi otomasi dengan Docker dan CI/CD.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <button
                data-testid="hero-enter-complex-button"
                onClick={enter}
                className="font-hud text-[11px] tracking-[0.22em] uppercase px-6 py-3.5 bg-[#F2B66D] text-[#070A0D] hover:bg-[#55C8D5] transition-colors duration-300"
              >
                Masuk ke Kompleks ↓
              </button>
              <a
                data-testid="hero-download-cv-button"
                href={IDENTITY.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="font-hud text-[11px] tracking-[0.22em] uppercase px-6 py-3.5 border border-[#34434B] text-[#F1F0EB] hover:border-[#F2B66D] hover:text-[#F2B66D] transition-colors duration-300"
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="hidden lg:block lg:col-span-5">
            <div className="hud-panel p-6 w-full max-w-sm ml-auto flicker" data-testid="hero-telemetry">
              <div className="flex items-center justify-between mb-3">
                <span className="hud-label">Unit 01 — Steam Turbine</span>
                <span className="font-hud text-[9px] tracking-[0.2em] text-[#48C774] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#48C774] blink-dot" /> LIVE
                </span>
              </div>
              <Row k="Frekuensi" v={t.freq.toFixed(2)} unit="Hz" accent />
              <Row k="Beban" v={t.mw.toFixed(1)} unit="MW / 2×50" />
              <Row k="Rotor Speed" v={t.rpm} unit="rpm" accent />
              <Row k="Vibrasi" v={t.vib.toFixed(1)} unit="mm/s" />
              <Row k="Jam Lokal" v={t.clock} unit="" />
              <div className="font-hud text-[9px] tracking-[0.2em] text-[#929CA3]/70 uppercase mt-3">
                * Readout simulasi — bukan data operasi riil
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="font-hud text-[9px] tracking-[0.35em] text-[#929CA3] uppercase">Scroll untuk masuk</span>
          <div className="w-[1px] h-10 bg-[#929CA3]/30 overflow-hidden">
            <div className="w-full h-full bg-[#F2B66D] scroll-line" />
          </div>
        </div>
      </div>
    </section>
  );
}
