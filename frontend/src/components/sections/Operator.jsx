import Reveal from "../Reveal";
import { IDENTITY } from "@/data/portfolio";
import { useLang } from "@/lib/LangContext";

export default function Operator() {
  const { t, lang } = useLang();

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
                <div className="relative max-w-sm lg:ml-auto" data-testid="operator-photo">
                  <div className="absolute -inset-3 border border-[#F2B66D]/25 rounded-2xl" />
                  <div className="absolute -top-2.5 -left-2.5 w-7 h-7 border-t-2 border-l-2 border-[#55C8D5]" />
                  <div className="absolute -bottom-2.5 -right-2.5 w-7 h-7 border-b-2 border-r-2 border-[#55C8D5]" />
                  <img
                    src={IDENTITY.photo}
                    alt="Ridwan Y. Kulu — DCS Turbine Operator"
                    className="w-full aspect-[4/5] object-cover object-top rounded-xl"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-[#070A0D]/70 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <span className="font-display-bold text-lg text-[#F1F0EB]">Ridwan Kulu</span>
                    <span className="font-hud text-[8px] tracking-[0.2em] text-[#F2B66D] uppercase bg-[#070A0D]/70 backdrop-blur px-2.5 py-1.5 rounded-full border border-[#F2B66D]/40">
                      {t.opPhotoTag}
                    </span>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
