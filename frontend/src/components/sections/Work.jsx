import Reveal from "../Reveal";
import { PROJECTS } from "@/data/portfolio";
import { useLang } from "@/lib/LangContext";

function ProjectCard({ p, flip }) {
  const { t, lang } = useLang();
  const isJournal = p.id === "fuzzy-ispa";
  return (
    <div
      data-testid={`project-card-${p.id}`}
      className="hud-panel grid lg:grid-cols-12 overflow-hidden rounded-2xl hover:border-[#F2B66D]/60 transition-colors duration-300"
    >
      <a
        href={p.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`sheen lg:col-span-5 bg-[#0B1117] flex items-center justify-center p-10 sm:p-14 border-b lg:border-b-0 border-[#34434B]/50 min-h-[220px] ${
          flip ? "lg:order-2 lg:border-l" : "lg:border-r"
        }`}
        data-testid={`project-image-${p.id}`}
      >
        <img
          src={p.image}
          alt={p.name}
          className="max-h-44 sm:max-h-52 w-auto object-contain drop-shadow-[0_10px_30px_rgba(242,182,109,0.15)] transition-transform duration-500 hover:scale-105"
          loading="lazy"
        />
      </a>
      <div className="lg:col-span-7 p-6 sm:p-9">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-hud text-[10px] tracking-[0.25em] uppercase">
          <span className="text-[#F2B66D] text-3xl font-display-bold">{p.num}</span>
          <span className="text-[#55C8D5] border border-[#55C8D5]/40 px-2.5 py-1 rounded-full">{p.category}</span>
          <span className="text-[#929CA3]">{p.period}</span>
        </div>
        <h3 className="font-display-bold text-2xl sm:text-3xl text-[#F1F0EB] mt-4">{p.name}</h3>
        <div className="font-cinzel text-sm text-[#D5A66F] mt-1 tracking-wide">{p.subtitle}</div>
        <p className="text-sm sm:text-base text-[#929CA3] mt-4 leading-relaxed">{p.desc[lang]}</p>
        <div className="flex flex-wrap gap-2 mt-5">
          {p.tech.map((tc) => (
            <span
              key={tc}
              className="font-hud text-[10px] tracking-[0.15em] text-[#F1F0EB] bg-[#34434B]/50 px-2.5 py-1.5 rounded-md"
            >
              {tc}
            </span>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mt-5">
          {p.features.map((f) => (
            <div key={f} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#929CA3]">
              <span className="w-1 h-1 bg-[#F2B66D] rotate-45 shrink-0" />
              {f}
            </div>
          ))}
        </div>
        <a
          data-testid={`project-link-${p.id}`}
          href={p.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-7 font-hud text-[11px] tracking-[0.2em] uppercase text-[#070A0D] bg-[#F2B66D] hover:bg-[#55C8D5] px-5 py-3 rounded-full transition-colors duration-300"
        >
          {isJournal ? t.readJournal : t.visitProject} ↗
          <span className="text-[9px] opacity-70">{p.urlLabel}</span>
        </a>
      </div>
    </div>
  );
}

export default function Work() {
  const { t } = useLang();
  return (
    <section id="ch-04" data-testid="chapter-04" className="relative py-[22vh]">
      <div className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-14">
        <Reveal>
          <div className="font-hud text-[10px] tracking-[0.35em] text-[#55C8D5] uppercase flex items-center gap-3">
            <span className="text-[#F2B66D]">04</span> — {t.wkKicker.split("— ")[1] || t.wkKicker}
          </div>
          <h2 className="font-display uppercase tracking-tight text-3xl sm:text-4xl lg:text-6xl text-[#F1F0EB] mt-4">
            Selected <span className="text-[#F2B66D]">Work</span>
          </h2>
          <p className="text-sm sm:text-base text-[#929CA3] mt-4 max-w-2xl leading-relaxed">{t.wkLead}</p>
        </Reveal>
        <div className="space-y-8 mt-12">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.id} delay={0.05}>
              <ProjectCard p={p} flip={i % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
