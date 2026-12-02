import Reveal from "../Reveal";
import { PROJECTS } from "@/data/portfolio";
import { useLang } from "@/lib/LangContext";

function ProjectCard({ p, flip }) {
  const { t, lang } = useLang();
  const isJournal = p.id === "fuzzy-ispa";
  return (
    <div
      data-testid={`project-card-${p.id}`}
      className="project-card hud-panel"
    >
      <a
        href={p.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`project-card__media sheen ${flip ? "is-flip" : ""}`}
        data-testid={`project-image-${p.id}`}
        aria-label={`${p.name} — ${isJournal ? t.readJournal : t.visitProject}`}
      >
        <img
          src={p.image}
          alt={p.name}
          className="project-card__img"
          loading="lazy"
        />
        <span className="project-card__open font-hud" aria-hidden="true">{t.wkOpen}</span>
      </a>
      <div className="project-card__content">
        <div className="project-card__meta font-hud">
          <span className="project-card__number" aria-hidden="true">{p.num}</span>
          <span className="project-card__category">{p.category}</span>
          <span className="project-card__sep" aria-hidden="true" />
          <span className="project-card__period">{p.period}</span>
        </div>
        <h3 className="project-card__title font-display-bold">{p.name}</h3>
        <div className="project-card__subtitle font-cinzel">{p.subtitle}</div>
        <p className="project-card__desc">{p.desc[lang]}</p>
        <div className="project-card__tech">
          {p.tech.map((tc) => (
            <span key={tc} className="project-card__chip font-hud">{tc}</span>
          ))}
        </div>
        <ul className="project-card__features">
          {p.features.map((f) => (
            <li key={f}>
              <span className="project-card__bullet" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>
        <a
          data-testid={`project-link-${p.id}`}
          href={p.url}
          target="_blank"
          rel="noopener noreferrer"
          className="project-card__cta font-hud"
        >
          <span className="project-card__ctalabel">{isJournal ? t.readJournal : t.visitProject}</span>
          <span className="project-card__ctaurl">{p.urlLabel}</span>
          <span aria-hidden="true" className="project-card__ctaarrow">↗</span>
        </a>
      </div>
    </div>
  );
}

export default function Work() {
  const { t } = useLang();
  return (
    <section id="ch-04" data-testid="chapter-04" className="relative py-[20vh] sm:py-[22vh]">
      <div className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-14">
        <Reveal>
          <div className="font-hud text-[10px] tracking-[0.35em] text-[#55C8D5] uppercase flex items-center gap-3">
            <span className="text-[#F2B66D]">04</span> — {t.wkKicker.split("— ")[1] || t.wkKicker}
          </div>
          <div className="flex flex-wrap items-end justify-between gap-6 mt-4">
            <h2 className="font-display uppercase tracking-tight text-3xl sm:text-4xl lg:text-6xl text-[#F1F0EB]">
              Selected <span className="text-[#F2B66D]">Work</span>
            </h2>
            <div className="work-meta font-hud text-[9px] tracking-[0.2em] uppercase">
              <span className="text-[#F2B66D]">{String(PROJECTS.length).padStart(2, "0")}</span>
              <span className="text-[#687078]">{t.wkCases}</span>
              <span className="work-meta__dot" />
              <span className="text-[#687078]">{t.wkPeriod}</span>
            </div>
          </div>
          <div className="work-rule" />
          <p className="text-sm sm:text-base text-[#929CA3] mt-5 max-w-2xl leading-relaxed">{t.wkLead}</p>
        </Reveal>

        <div className="work-list mt-12">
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
