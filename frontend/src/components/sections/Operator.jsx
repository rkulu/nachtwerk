import Reveal from "../Reveal";
import { ABOUT, DCS_DUTIES, IDENTITY } from "@/data/portfolio";

const Fact = ({ k, v }) => (
  <div className="border border-[#34434B]/60 p-4 bg-[#101820]/70">
    <div className="hud-label mb-2">{k}</div>
    <div className="text-sm text-[#F1F0EB] font-medium">{v}</div>
  </div>
);

export default function Operator() {
  return (
    <section id="ch-02" data-testid="chapter-02" className="relative h-[230vh]">
      <div className="lg:sticky lg:top-0 lg:h-screen flex items-center">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 py-24 w-full">
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7">
              <Reveal>
                <div className="font-hud text-[10px] tracking-[0.35em] text-[#55C8D5] uppercase flex items-center gap-3">
                  <span className="text-[#F2B66D]">02</span> — Behind the power
                </div>
                <h2 className="font-display font-black uppercase tracking-tight text-3xl sm:text-4xl lg:text-5xl text-[#F1F0EB] mt-4">
                  The Operator
                </h2>
                <p className="text-sm sm:text-base text-[#D5A66F] mt-5 max-w-2xl leading-relaxed">{ABOUT.en}</p>
                {ABOUT.id.map((p, i) => (
                  <p key={i} className="text-sm sm:text-base text-[#929CA3] mt-4 max-w-2xl leading-relaxed">
                    {p}
                  </p>
                ))}
              </Reveal>
              <div className="grid sm:grid-cols-2 gap-3 mt-8">
                <Reveal delay={0.1}>
                  <Fact k="Lokasi" v={IDENTITY.location} />
                </Reveal>
                <Reveal delay={0.15}>
                  <Fact k="Fokus" v={IDENTITY.focus} />
                </Reveal>
                <Reveal delay={0.2}>
                  <Fact k="Pendidikan" v="S1 Sistem Informasi · UIGU" />
                </Reveal>
                <Reveal delay={0.25}>
                  <Fact k="Saat Ini" v="Operator DCS (Turbine) · PLTU Sulbagut-1" />
                </Reveal>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.15}>
                <div className="hud-panel p-3 max-w-md lg:ml-auto">
                  <div className="relative overflow-hidden border border-[#34434B]/50">
                    <img
                      src={IDENTITY.photo}
                      alt="Ridwan Y. Kulu"
                      className="w-full h-64 sm:h-72 object-cover object-top"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070A0D]/70 via-transparent to-transparent" />
                  </div>
                  <div className="flex items-center justify-between px-2 pt-3 pb-1">
                    <span className="font-hud text-[10px] tracking-[0.25em] text-[#F1F0EB] uppercase">
                      Ridwan Kulu
                    </span>
                    <span className="font-hud text-[10px] tracking-[0.2em] text-[#55C8D5]">DCS // UNIT-1</span>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.25}>
                <div className="hud-panel p-6 max-w-md lg:ml-auto mt-6">
                  <div className="hud-label mb-4">Tanggung Jawab Operasi — DCS</div>
                  <ul className="space-y-2.5">
                    {DCS_DUTIES.map((d) => (
                      <li key={d} className="flex items-start gap-3 text-sm text-[#929CA3] leading-snug">
                        <span className="w-1.5 h-1.5 rotate-45 bg-[#55C8D5] mt-1.5 shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
