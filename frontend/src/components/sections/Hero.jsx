import { useEffect, useState } from "react";
import { IDENTITY } from "@/data/portfolio";
import { useLang } from "@/lib/LangContext";

function useTelemetry() {
  const [d, setD] = useState({ clock: "—", freq: 50.0, mw: 45.0, rpm: 3000, vib: 2.1, latency: 14 });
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
        latency: 12 + Math.round(Math.random() * 6),
      });
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return d;
}

const Row = ({ k, v, unit, accent, testid }) => (
  <div className="unit-row">
    <span className="unit-row__k font-hud">{k}</span>
    <span className={`unit-row__v font-hud ${accent ? "is-cyan" : "is-warm"}`} data-testid={testid}>
      {v} <span className="unit-row__unit font-hud">{unit}</span>
    </span>
  </div>
);

export default function Hero() {
  const tm = useTelemetry();
  const { t } = useLang();

  const enter = (event) => {
    event?.preventDefault();
    const target = document.getElementById("ch-02");
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    else window.location.hash = "ch-02";
  };

  return (
    <section id="ch-01" data-testid="chapter-01" className="hero-section relative min-h-screen">
      <div className="hero-grid absolute inset-0 pointer-events-none" />
      <div className="hero-beam absolute pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 lg:h-3/4 bg-gradient-to-t from-[#0A0E13]/90 via-[#0A0E13]/40 to-transparent pointer-events-none" />

      <div className="relative h-full min-h-screen max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-14 pt-32 pb-16 flex flex-col justify-center">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center w-full">
          <div className="hero-copy lg:col-span-7">
            <div className="hero-kicker font-hud text-[10px] sm:text-xs tracking-[0.35em] text-[#55C8D5] uppercase flex items-center gap-3">
              <span className="hero-kicker__dot" aria-hidden="true" />
              <span className="w-8 h-[1px] bg-[#55C8D5]/70" />
              {t.heroKicker}
            </div>

            <h1 className="hero-title tracking-tight text-[clamp(2.6rem,7.5vw,5.8rem)] leading-[0.95] mt-5">
              <span className="font-display-bold text-[#F1F0EB]">RIDWAN</span>
              <br />
              <span className="font-cinzel font-medium text-[#F2B66D] tracking-wide">Y. KULU</span>
            </h1>

            <div className="hero-roles font-hud mt-6">
              <span className="hero-roles__item">
                <i aria-hidden="true" className="hero-roles__mark hero-roles__mark--warm" />
                {t.role1}
              </span>
              <span className="hero-roles__sep" aria-hidden="true">/</span>
              <span className="hero-roles__item">
                <i aria-hidden="true" className="hero-roles__mark hero-roles__mark--cyan" />
                {t.role2}
              </span>
            </div>

            <p className="text-sm sm:text-base text-[#929CA3] max-w-xl mt-6 leading-relaxed">{t.heroLead}</p>

            <div className="flex flex-wrap gap-4 mt-9">
              <a
                href="#ch-02"
                data-testid="hero-enter-complex-button"
                onClick={enter}
                className="hero-cta btn-future-solid cursor-pointer pointer-events-auto font-hud text-[11px] tracking-[0.22em] uppercase px-7 py-3.5 font-bold"
                aria-label={`${t.ctaEnter} — ${t.opTitle}`}
              >
                <span>{t.ctaEnter}</span><span aria-hidden="true">↓</span>
              </a>
              <a
                data-testid="hero-download-cv-button"
                href={IDENTITY.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-cta btn-future font-hud text-[11px] tracking-[0.22em] uppercase px-7 py-3.5"
              >
                <span>{t.ctaCv}</span><span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          {/* unit 01 telemetry */}
          <div className="hero-telemetry-wrap hidden lg:block lg:col-span-5">
            <div className="unit-panel p-5 sm:p-6 w-full max-w-md mx-auto lg:mx-0 lg:ml-auto" data-testid="hero-telemetry">
              <span className="unit-panel__notch" aria-hidden="true" />
              <span className="unit-panel__notch unit-panel__notch--br" aria-hidden="true" />

              <div className="unit-panel__head">
                <div className="min-w-0">
                  <span className="unit-panel__label hud-label block">{t.unitName}</span>
                  <span className="unit-panel__plant font-hud block">{t.unitPlant}</span>
                </div>
                <span className="unit-status">
                  <span className="unit-status__dot blink-dot" aria-hidden="true" />
                  <span className="unit-status__text font-hud">{t.telemetryLive}</span>
                </span>
              </div>

              <div className="unit-panel__rule" aria-hidden="true" />

              <div className="unit-readouts">
                <Row k={t.tFreq} v={tm.freq.toFixed(2)} unit="Hz" accent testid="telemetry-frequency" />
                <Row k={t.tLoad} v={tm.mw.toFixed(1)} unit="MW" testid="telemetry-load" />
                <Row k={t.tRpm} v={tm.rpm} unit="rpm" accent testid="telemetry-rotor-speed" />
                <Row k={t.tVib} v={tm.vib.toFixed(1)} unit="mm/s" testid="telemetry-vibration" />
              </div>

              <div className="unit-statusbar">
                <span className="unit-statusbar__group">
                  <span className="unit-statusbar__k font-hud">{t.tTime}</span>
                  <span className="unit-statusbar__v font-hud" data-testid="telemetry-local-time">{tm.clock}</span>
                </span>
                <span className="unit-statusbar__group">
                  <span className="unit-statusbar__k font-hud">{t.tLatency}</span>
                  <span className="unit-statusbar__v font-hud">{tm.latency} {t.latencyUnit}</span>
                  <span className="unit-statusbar__bars" aria-hidden="true">
                    <i /><i /><i /><i />
                  </span>
                </span>
              </div>

              <div className="unit-panel__note font-hud">{t.telemetryNote}</div>
            </div>
          </div>
        </div>

        <div className="hero-scroll absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="font-hud text-[9px] tracking-[0.35em] text-[#929CA3] uppercase">{t.scroll}</span>
          <div className="w-[1px] h-10 bg-[#929CA3]/30 overflow-hidden">
            <div className="w-full h-full bg-[#F2B66D] scroll-line" />
          </div>
        </div>
      </div>
    </section>
  );
}
