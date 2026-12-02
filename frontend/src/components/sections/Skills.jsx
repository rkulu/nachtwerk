import Reveal from "../Reveal";
import { SKILLS } from "@/data/portfolio";

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

function MeterRow({ item }) {
  const on = Math.round(item.pct / 5);
  return (
    <div className="grid grid-cols-[112px_1fr_44px] items-center gap-3" data-testid={`skill-meter-${slug(item.name)}`}>
      <span className="font-hud text-[11px] text-[#F1F0EB] truncate">{item.name}</span>
      <div className="flex h-2.5 gap-[3px]">
        {Array.from({ length: 20 }, (_, i) => (
          <div key={i} className={`meter-seg ${i < on ? (item.pct >= 85 ? "on hot" : "on") : ""}`} />
        ))}
      </div>
      <span className="font-hud text-xs text-[#F2B66D] text-right">{item.pct}%</span>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="ch-03" data-testid="chapter-03" className="relative py-[24vh]">
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14">
        <Reveal>
          <div className="font-hud text-[10px] tracking-[0.35em] text-[#55C8D5] uppercase flex items-center gap-3">
            <span className="text-[#F2B66D]">03</span> — The tools behind the system
          </div>
          <h2 className="font-display font-black uppercase tracking-tight text-3xl sm:text-4xl lg:text-5xl text-[#F1F0EB] mt-4">
            The Toolkit
          </h2>
          <p className="text-sm sm:text-base text-[#929CA3] mt-4 max-w-2xl leading-relaxed">
            Teknologi yang saya gunakan untuk mengubah ide menjadi aplikasi utuh — dari logika server
            hingga database, dari antarmuka hingga alur deploy.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-5 mt-12">
          {SKILLS.map((g, gi) => (
            <Reveal key={g.idx} delay={gi * 0.08}>
              <div className="hud-panel p-6 sm:p-7 h-full hover:border-[#55C8D5]/60 transition-colors duration-300">
                <div className="flex items-baseline justify-between mb-1.5">
                  <span className="font-hud text-[10px] tracking-[0.25em] text-[#55C8D5]">SYS.{g.idx} // {g.tag}</span>
                  <span className="font-hud text-[10px] tracking-[0.2em] text-[#929CA3]">
                    {String(g.items.length).padStart(2, "0")} MODUL
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-[#F1F0EB]">{g.name}</h3>
                <p className="text-xs sm:text-sm text-[#929CA3] mt-1.5 mb-6">{g.desc}</p>
                <div className="space-y-3.5">
                  {g.items.map((item) => (
                    <MeterRow key={item.name} item={item} />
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
