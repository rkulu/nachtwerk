import Reveal from "../Reveal";
import { PROJECTS } from "@/data/portfolio";

function ProjectCard({ p, flip }) {
  return (
    <div
      data-testid={`project-card-${p.id}`}
      className="hud-panel grid lg:grid-cols-12 overflow-hidden hover:border-[#F2B66D]/60 transition-colors duration-300"
    >
      <div className={`lg:col-span-5 bg-[#0B1117] flex items-center justify-center p-8 sm:p-10 border-b lg:border-b-0 border-[#34434B]/50 ${flip ? "lg:order-2 lg:border-l" : "lg:border-r"}`}>
        <img src={p.image} alt={p.name} className="max-h-44 sm:max-h-52 w-auto object-contain" loading="lazy" />
      </div>
      <div className="lg:col-span-7 p-6 sm:p-9">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-hud text-[10px] tracking-[0.25em] uppercase">
          <span className="text-[#55C8D5] border border-[#55C8D5]/40 px-2.5 py-1">{p.category}</span>
          <span className="text-[#F2B66D]">{p.period}</span>
        </div>
        <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#F1F0EB] mt-4">{p.name}</h3>
        <div className="font-cinzel text-sm text-[#D5A66F] mt-1 tracking-wide">{p.subtitle}</div>
        <p className="text-sm sm:text-base text-[#929CA3] mt-4 leading-relaxed">{p.desc}</p>
        <div className="flex flex-wrap gap-2 mt-5">
          {p.tech.map((t) => (
            <span key={t} className="font-hud text-[10px] tracking-[0.15em] text-[#F1F0EB] bg-[#34434B]/50 px-2.5 py-1.5">
              {t}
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
      </div>
    </div>
  );
}

export default function Work() {
  return (
    <section id="ch-04" data-testid="chapter-04" className="relative py-[22vh]">
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14">
        <Reveal>
          <div className="font-hud text-[10px] tracking-[0.35em] text-[#55C8D5] uppercase flex items-center gap-3">
            <span className="text-[#F2B66D]">04</span> — Built beyond the control room
          </div>
          <h2 className="font-display font-black uppercase tracking-tight text-3xl sm:text-4xl lg:text-5xl text-[#F1F0EB] mt-4">
            Selected Work
          </h2>
          <p className="text-sm sm:text-base text-[#929CA3] mt-4 max-w-2xl leading-relaxed">
            Kumpulan proyek yang pernah saya kerjakan — dari aplikasi web hingga publikasi riset.
          </p>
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
