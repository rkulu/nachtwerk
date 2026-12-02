import { motion } from "framer-motion";
import Reveal from "../Reveal";
import { SKILLS } from "@/data/portfolio";
import { useLang } from "@/lib/LangContext";

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

function SkillBar({ item, delay }) {
  return (
    <div className="skill-row group" data-testid={`skill-meter-${slug(item.name)}`}>
      <div className="skill-row__top">
        <span className="skill-row__name font-hud">{item.name}</span>
        <span className="skill-row__pct font-hud">
          {String(item.pct).padStart(2, "0")}<i>%</i>
        </span>
      </div>
      <div className="skill-track" role="img" aria-label={`${item.name} proficiency ${item.pct} percent`}>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${item.pct}%` }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
          className="skill-fill"
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const { t } = useLang();
  const avg = (g) => Math.round(g.items.reduce((s, i) => s + i.pct, 0) / g.items.length);

  return (
    <section id="ch-03" data-testid="chapter-03" className="relative py-[24vh]">
      <div className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-14">
        <Reveal>
          <div className="font-hud text-[10px] tracking-[0.35em] text-[#55C8D5] uppercase flex items-center gap-3">
            <span className="text-[#F2B66D]">03</span> — {t.tkKicker.split("— ")[1] || t.tkKicker}
          </div>
          <div className="flex flex-wrap items-end justify-between gap-6 mt-4">
            <h2 className="font-display uppercase tracking-tight text-3xl sm:text-4xl lg:text-6xl text-[#F1F0EB]">
              The <span className="text-[#55C8D5]">Toolkit</span>
            </h2>
            <div className="toolkit-meta font-hud text-[9px] tracking-[0.2em] uppercase">
              <span className="text-[#F2B66D]">{String(SKILLS.reduce((s, g) => s + g.items.length, 0)).padStart(2, "0")}</span>
              <span className="text-[#687078]">{t.tkModules}</span>
              <span className="toolkit-meta__dot" />
              <span className="text-[#687078]">{SKILLS.length} {t.tkSubsystems}</span>
            </div>
          </div>
          <div className="toolkit-rule" />
          <p className="text-sm sm:text-base text-[#929CA3] mt-5 max-w-2xl leading-relaxed">{t.tkLead}</p>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-5 mt-12 max-w-5xl">
          {SKILLS.map((g, gi) => (
            <Reveal key={g.idx} delay={gi * 0.08}>
              <div className="toolkit-card p-6 sm:p-7 h-full">
                <div className="toolkit-card__head">
                  <span className="toolkit-card__tag font-hud">{g.tag}</span>
                  <span className="toolkit-card__count font-hud">
                    {String(g.items.length).padStart(2, "0")} {t.tkMod}
                  </span>
                </div>

                <div className="toolkit-card__title">
                  <span className="toolkit-card__index font-display-bold" aria-hidden="true">{g.idx}</span>
                  <h3 className="font-display-bold text-xl sm:text-2xl text-[#F1F0EB] leading-snug">{g.name}</h3>
                </div>

                <div className="space-y-5 mt-7">
                  {g.items.map((item, i) => (
                    <SkillBar key={item.name} item={item} delay={gi * 0.08 + i * 0.06} />
                  ))}
                </div>

                <div className="toolkit-card__foot font-hud">
                  <span>{t.tkFoot}</span>
                  <span className="toolkit-card__footval">{avg(g)}%</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
