import { useRef, useState } from "react";
import Reveal from "../Reveal";
import { IDENTITY } from "@/data/portfolio";
import { useLang } from "@/lib/LangContext";

const DIRS = ["left", "right", "up", "down"];

function RevealPhoto() {
  const { t } = useLang();
  const previous = useRef({ x: 50, y: 50 });
  const [pointer, setPointer] = useState({ x: 50, y: 50 });
  const [direction, setDirection] = useState("right");
  const [hovering, setHovering] = useState(false);
  const [workPhoto, setWorkPhoto] = useState(IDENTITY.photo);

  const onPointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));
    const dx = x - previous.current.x;
    const dy = y - previous.current.y;
    const nextDirection = Math.abs(dx) >= Math.abs(dy)
      ? dx >= 0 ? "right" : "left"
      : dy >= 0 ? "down" : "up";

    previous.current = { x, y };
    setPointer({ x, y });
    if (Math.abs(dx) + Math.abs(dy) > 0.4) setDirection(nextDirection);
  };

  const onPointerEnter = () => {
    setHovering(true);
    previous.current = pointer;
  };

  const onPointerLeave = () => {
    setHovering(false);
    setPointer({ x: 50, y: 50 });
    previous.current = { x: 50, y: 50 };
  };

  return (
    <div
      data-testid="operator-photo-reveal"
      onPointerMove={onPointerMove}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      className="operator-photo relative max-w-sm lg:ml-auto cursor-crosshair select-none"
      title={t.opPhotoHint}
    >
      <span className="operator-photo__hudcorner operator-photo__hudcorner--tl" aria-hidden="true" />
      <span className="operator-photo__hudcorner operator-photo__hudcorner--tr" aria-hidden="true" />
      <span className="operator-photo__hudcorner operator-photo__hudcorner--bl" aria-hidden="true" />
      <span className="operator-photo__hudcorner operator-photo__hudcorner--br" aria-hidden="true" />

      <div className="relative aspect-[4/5] overflow-hidden border border-[#34434B] bg-[#101820] shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
        <img
          src={workPhoto}
          onError={() => setWorkPhoto("/nachtwerk/card-front.png")}
          alt="Ridwan Kulu on duty"
          className="operator-photo__base absolute inset-0 h-full w-full object-cover object-center"
        />
        <img
          src="/nachtwerk/ridwan-kulu.png"
          alt="Ridwan Kulu formal portrait"
          className="operator-photo__reveal absolute inset-0 h-full w-full object-contain object-center"
          style={{
            transform: "scale(1.14) translateY(-1.5%)",
            clipPath: hovering
              ? `circle(38% at ${pointer.x}% ${pointer.y}%)`
              : `circle(0% at ${pointer.x}% ${pointer.y}%)`,
          }}
        />
        <div className="operator-photo__shade absolute inset-0 pointer-events-none" />
        <div className="operator-photo__scanline absolute left-0 right-0 pointer-events-none" style={{ top: `${pointer.y}%` }} aria-hidden="true" />

        <span className="operator-photo__dirs" aria-hidden="true">
          {DIRS.map((d) => (
            <i key={d} className={`operator-photo__dir operator-photo__dir--${d} ${direction === d && hovering ? "is-on" : ""}`} />
          ))}
        </span>

        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3 pointer-events-none">
          <div className="operator-photo__id">
            <span className="operator-photo__name font-display-bold block">Ridwan Kulu</span>
            <span className="operator-photo__state font-hud uppercase block">
              {hovering ? `${t.opPhotoScan} // ${t.opDirs[direction]}` : t.opPhotoHint}
            </span>
          </div>
          <span className="operator-photo__tag font-hud uppercase">
            {hovering ? t.opPhotoPortrait : t.opPhotoDuty}
          </span>
        </div>
      </div>

      <div className="operator-photo__legend font-hud">
        <span className="uppercase">{t.opPhotoCaption}</span>
        <span className="operator-photo__legenddir uppercase">{t.opDirs[direction]}</span>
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
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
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

              <Reveal delay={0.12}>
                <div className="op-based" data-testid="operator-location">
                  <span className="op-based__line" aria-hidden="true" />
                  <div>
                    <span className="op-based__k hud-label block">{t.opLocLabel}</span>
                    <span className="op-based__v font-display-bold">{t.locationValue}</span>
                  </div>
                  <span className="op-based__coords font-hud" aria-hidden="true">0.54° N · 123.06° E</span>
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
