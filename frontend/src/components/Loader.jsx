import { useEffect, useState } from "react";

/* Self-contained SVG "lottie-like" animation of the PLTU complex:
   cooling towers with steam, a chimney, turbine hall, flickering windows. */
function PlantScene() {
  return (
    <svg
      className="boot__scene"
      viewBox="0 0 320 120"
      role="img"
      aria-label="Power plant complex illustration"
    >
      <defs>
        <linearGradient id="bootSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b131b" />
          <stop offset="1" stopColor="#070a0d" />
        </linearGradient>
        <linearGradient id="bootGround" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b2833" />
          <stop offset="1" stopColor="#0d141a" />
        </linearGradient>
        <linearGradient id="bootWarm" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f2b66d" stopOpacity="0" />
          <stop offset="0.5" stopColor="#f2b66d" stopOpacity="0.55" />
          <stop offset="1" stopColor="#55c8d5" stopOpacity="0.4" />
        </linearGradient>
        <radialGradient id="bootHaze" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#f2b66d" stopOpacity="0.22" />
          <stop offset="1" stopColor="#f2b66d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bootSteam" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#dfe7ec" stopOpacity="0.5" />
          <stop offset="1" stopColor="#dfe7ec" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="320" height="120" fill="url(#bootSky)" />
      <ellipse cx="120" cy="66" rx="150" ry="46" fill="url(#bootHaze)" />

      {/* stars */}
      <g className="boot__stars" fill="#929ca3">
        <circle cx="24" cy="16" r="0.8" />
        <circle cx="62" cy="9" r="0.6" />
        <circle cx="101" cy="20" r="0.7" />
        <circle cx="148" cy="12" r="0.6" />
        <circle cx="206" cy="18" r="0.8" />
        <circle cx="252" cy="10" r="0.6" />
        <circle cx="291" cy="22" r="0.7" />
        <circle cx="272" cy="34" r="0.5" />
      </g>

      {/* far line of structures */}
      <path d="M0 84 L0 74 H18 V68 H30 V84 Z" fill="#101820" />
      <path d="M290 84 V70 H304 V76 H320 V84 Z" fill="#101820" />

      {/* turbine hall */}
      <path d="M150 84 V62 H232 V84 Z" fill="#141d25" stroke="#27343d" strokeWidth="0.6" />
      <g className="boot__windows" fill="#f2b66d">
        <rect x="156" y="68" width="6" height="4" />
        <rect x="167" y="68" width="6" height="4" />
        <rect x="178" y="68" width="6" height="4" />
        <rect x="189" y="68" width="6" height="4" />
        <rect x="200" y="68" width="6" height="4" />
        <rect x="211" y="68" width="6" height="4" />
        <rect x="222" y="68" width="6" height="4" />
      </g>

      {/* chimney */}
      <path d="M138 84 L140 30 H152 L154 84 Z" fill="#1b2630" stroke="#2c3a45" strokeWidth="0.6" />
      <rect x="138" y="46" width="16" height="2.5" fill="#f2b66d" opacity="0.75" />
      <rect x="139" y="64" width="15" height="1.5" fill="#55c8d5" opacity="0.6" />
      <g className="boot__smoke">
        <circle className="boot__puff boot__puff--1" cx="146" cy="24" r="3.2" fill="#dfe7ec" />
        <circle className="boot__puff boot__puff--2" cx="146" cy="24" r="4.2" fill="#dfe7ec" />
        <circle className="boot__puff boot__puff--3" cx="146" cy="24" r="5.2" fill="#dfe7ec" />
      </g>

      {/* cooling towers */}
      <path d="M40 84 C46 70 44 60 38 46 C36 41 35 38 34 34 L58 34 C57 38 56 41 54 46 C48 60 46 70 52 84 Z" fill="#16212a" stroke="#2c3a45" strokeWidth="0.7" />
      <path d="M80 84 C86 70 84 60 78 46 C76 41 75 38 74 34 L98 34 C97 38 96 41 94 46 C88 60 86 70 92 84 Z" fill="#16212a" stroke="#2c3a45" strokeWidth="0.7" />
      <g className="boot__steam">
        <path className="boot__wisp boot__wisp--1" d="M46 34 C40 24 54 18 46 8 C40 1 52 -4 46 -12" stroke="url(#bootSteam)" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path className="boot__wisp boot__wisp--2" d="M86 34 C80 24 94 18 86 8 C80 1 92 -4 86 -12" stroke="url(#bootSteam)" strokeWidth="6" strokeLinecap="round" fill="none" />
      </g>

      {/* ground */}
      <path d="M0 84 H320 V120 H0 Z" fill="url(#bootGround)" />
      <line x1="0" y1="84" x2="320" y2="84" stroke="url(#bootWarm)" strokeWidth="0.8" />

      {/* foreground lamps */}
      <g className="boot__lamps">
        <circle cx="60" cy="94" r="1.6" fill="#f2b66d" />
        <circle cx="122" cy="94" r="1.6" fill="#55c8d5" />
        <circle cx="190" cy="94" r="1.6" fill="#f2b66d" />
        <circle cx="256" cy="94" r="1.6" fill="#f2b66d" />
      </g>

      {/* scan beam */}
      <rect className="boot__scan" x="0" y="20" width="320" height="1.2" fill="#55c8d5" opacity="0.5" />
    </svg>
  );
}

export default function Loader({ ready }) {
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [leaving, setLeaving] = useState(false);

  // Ease toward 92% on its own; the exact 100% waits for the scene.
  useEffect(() => {
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const el = (now - start) / 1000;
      setProgress(Math.floor(92 * (1 - Math.exp(-el / 1.6))));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const finish = setTimeout(() => setProgress(100), 250);
    const hold = setTimeout(() => setLeaving(true), 900);
    const hide = setTimeout(() => setHidden(true), 1700);
    return () => {
      clearTimeout(finish);
      clearTimeout(hold);
      clearTimeout(hide);
    };
  }, [ready]);

  useEffect(() => {
    document.body.style.overflow = hidden ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [hidden]);

  return (
    <div
      data-testid="loader"
      className={`boot ${leaving ? "boot--leaving" : ""} ${hidden ? "boot--hidden" : ""}`}
      aria-busy={!leaving}
      aria-live="polite"
      style={{ visibility: hidden ? "hidden" : "visible" }}
    >
      <div className="boot__grid" aria-hidden="true" />

      <div className="boot__inner">
        <div className="boot__top font-hud">
          <span className="boot__tag">PT. SHANDONG LICUN POWER PLANT &amp; TECHNOLOGY</span>
          <span className="boot__tag boot__tag--right">PLTU SULBAGUT-1 · 2×50 MW</span>
        </div>

        <div className="boot__scene-wrap">
          <PlantScene />
          <div className="boot__scene-corner boot__scene-corner--tl" aria-hidden="true" />
          <div className="boot__scene-corner boot__scene-corner--tr" aria-hidden="true" />
          <div className="boot__scene-corner boot__scene-corner--bl" aria-hidden="true" />
          <div className="boot__scene-corner boot__scene-corner--br" aria-hidden="true" />
        </div>

        <div className="boot__brand">
          <span className="boot__mark font-display" aria-hidden="true">RK</span>
          <div>
            <div className="font-display text-3xl sm:text-4xl tracking-tight text-[#F1F0EB]">
              Ridwan<span className="text-[#F2B66D]">Kulu</span>
            </div>
            <div className="boot__sub font-hud">Between Code &amp; Power</div>
          </div>
        </div>

        <div className="boot__bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-label="Loading progress">
          <div className="boot__bar-track">
            <div className="boot__bar-fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="boot__ticks" aria-hidden="true">
            {Array.from({ length: 9 }, (_, i) => (
              <span key={i} className="boot__tick" />
            ))}
          </div>
        </div>

        <div className="boot__meta font-hud">
          <span data-testid="loader-progress">{String(progress).padStart(3, "0")}%</span>
          <span className="boot__meta-status">
            <span className="boot__dot blink-dot" aria-hidden="true" />
            {leaving ? "SYSTEM READY" : "INITIALIZING SCENE"}
          </span>
          <span>WEBGL · REACT · THREE.JS</span>
        </div>
      </div>
    </div>
  );
}
