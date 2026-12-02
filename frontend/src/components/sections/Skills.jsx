import { motion } from "framer-motion";
import Reveal from "../Reveal";
import { SKILLS } from "@/data/portfolio";
import { useLang } from "@/lib/LangContext";

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

function SkillRow({ item }) {
  return (
    <div className="group" data-testid={`skill-meter-${slug(item.name)}`}>
      <div className="flex items-baseline justify-between mb-1.5">
        <span className="font-hud text-xs text-[#F1F0EB] group-hover:text-[#F2B66D] transition-colors">
          {item.name}
        </span>
        <span className="font-hud text-[11px] text-[#F2B66D]">{item.pct}%</span>
      </div>
      <div className="h-[3px] bg-[#34434B]/40 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${item.pct}%` }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full"
          style={{
            background: "linear-gradient(90deg, #F2B66D, #55C8D5)",
            boxShadow: "0 0 10px rgba(85,200,213,.4)",
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const { t } = useLang();
  return (
    <section id="ch-03" data-testid="chapter-03" className="relative py-[24vh]">
      <div className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-14">
        <Reveal>
          <div className="font-hud text-[10px] tracking-[0.35em] text-[#55C8D5] uppercase flex items-center gap-3">
            <span className="text-[#F2B66D]">03</span> — {t.tkKicker.split("— ")[1] || t.tkKicker}
          </div>
          <h2 className="font-display uppercase tracking-tight text-3xl sm:text-4xl lg:text-6xl text-[#F1F0EB] mt-4">
            The <span className="text-[#55C8D5]">Toolkit</span>
          </h2>
          <p className="text-sm sm:text-base text-[#929CA3] mt-4 max-w-2xl leading-relaxed">{t.tkLead}</p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
          {SKILLS.map((g, gi) => (
            <Reveal key={g.idx} delay={gi * 0.08}>
              <div className="hud-panel p-6 h-full hover:border-[#55C8D5]/60 hover:-translate-y-1 transition-all duration-300 rounded-xl">
                <div className="flex items-baseline justify-between mb-1.5">
                  <span className="font-hud text-[9px] tracking-[0.25em] text-[#55C8D5]">{g.tag}</span>
                  <span className="font-hud text-[9px] tracking-[0.2em] text-[#929CA3]">
                    {String(g.items.length).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-display-bold text-lg text-[#F1F0EB] leading-snug min-h-[3.2rem]">{g.name}</h3>
                <div className="space-y-4 mt-5">
                  {g.items.map((item) => (
                    <SkillRow key={item.name} item={item} />
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
