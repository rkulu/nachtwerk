import Reveal from "../Reveal";
import { JOURNEY } from "@/data/portfolio";
import { useLang } from "@/lib/LangContext";

export default function Journey() {
  const { t, lang } = useLang();
  return (
    <section id="ch-05" data-testid="chapter-05" className="relative py-[22vh]">
      <div className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-14">
        <Reveal>
          <div className="font-hud text-[10px] tracking-[0.35em] text-[#55C8D5] uppercase flex items-center gap-3">
            <span className="text-[#F2B66D]">05</span> — {t.jyKicker.split("— ")[1] || t.jyKicker}
          </div>
          <h2 className="font-display uppercase tracking-tight text-3xl sm:text-4xl lg:text-6xl text-[#F1F0EB] mt-4">
            The <span className="text-[#55C8D5]">Journey</span>
          </h2>
          <p className="text-sm sm:text-base text-[#929CA3] mt-4 max-w-2xl leading-relaxed">{t.jyLead}</p>
        </Reveal>

        <div className="relative max-w-3xl mt-14 pl-9 sm:pl-12">
          <div className="absolute left-[5px] top-2 bottom-2 w-[2px] timeline-line" />
          {JOURNEY.map((j, i) => (
            <Reveal key={j.year} delay={i * 0.05}>
              <div className={`journey-item relative mb-12 last:mb-0 ${j.current ? "journey-item--current" : ""}`} data-testid={`timeline-node-${j.year}`}>
                <div
                  className={`journey-node absolute -left-9 sm:-left-12 top-5 w-3 h-3 rotate-45 border-2 ${
                    j.current ? "bg-[#F2B66D] border-[#F2B66D]" : "bg-[#070A0D] border-[#929CA3]/70"
                  }`}
                  style={{ boxShadow: j.current ? "0 0 10px rgba(242,182,109,.8)" : "none" }}
                />
                <div className="journey-item__card p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className={`font-hud text-xs tracking-[0.25em] ${j.current ? "text-[#F2B66D]" : "text-[#55C8D5]"}`}>
                      {j.period[lang] || j.period}
                    </span>
                    {j.current && <span className="journey-current font-hud text-[8px] tracking-[0.18em] text-[#48C774] uppercase">{t.jyCurrent}</span>}
                  </div>
                  <h3 className="font-display-bold text-xl sm:text-2xl text-[#F1F0EB] mt-2.5">{j.title[lang] || j.title}</h3>
                  <div className="text-xs sm:text-sm text-[#D5A66F] mt-1">{j.org[lang] || j.org}</div>
                  <p className="text-sm text-[#929CA3] mt-2.5 leading-relaxed">{j.detail[lang]}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
