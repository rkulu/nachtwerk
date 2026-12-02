import Reveal from "../Reveal";
import { JOURNEY } from "@/data/portfolio";

export default function Journey() {
  return (
    <section id="ch-05" data-testid="chapter-05" className="relative py-[22vh]">
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14">
        <Reveal>
          <div className="font-hud text-[10px] tracking-[0.35em] text-[#55C8D5] uppercase flex items-center gap-3">
            <span className="text-[#F2B66D]">05</span> — From learning to operating
          </div>
          <h2 className="font-display font-black uppercase tracking-tight text-3xl sm:text-4xl lg:text-5xl text-[#F1F0EB] mt-4">
            The Journey
          </h2>
          <p className="text-sm sm:text-base text-[#929CA3] mt-4 max-w-2xl leading-relaxed">
            Perjalanan dari bangku sekolah hingga ruang kontrol — langkah kecil yang membentuk cara
            saya bekerja hari ini.
          </p>
        </Reveal>

        <div className="relative max-w-3xl mt-14 pl-9 sm:pl-12">
          <div className="absolute left-[5px] top-2 bottom-2 w-[2px] timeline-line" />
          {JOURNEY.map((j, i) => (
            <Reveal key={j.year} delay={i * 0.05}>
              <div className="relative mb-12 last:mb-0" data-testid={`timeline-node-${j.year}`}>
                <div
                  className={`absolute -left-9 sm:-left-12 top-1.5 w-3 h-3 rotate-45 border-2 ${
                    j.current
                      ? "bg-[#F2B66D] border-[#F2B66D]"
                      : "bg-[#070A0D] border-[#929CA3]/70"
                  }`}
                  style={{ boxShadow: j.current ? "0 0 10px rgba(242,182,109,.8)" : "none" }}
                />
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className={`font-hud text-xs tracking-[0.25em] ${j.current ? "text-[#F2B66D]" : "text-[#55C8D5]"}`}>
                    {j.period}
                  </span>
                  <span className="font-hud text-[9px] tracking-[0.2em] text-[#929CA3] uppercase border border-[#34434B]/70 px-2 py-0.5">
                    INSPEKSI {j.year}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-[#F1F0EB] mt-2.5">{j.title}</h3>
                <div className="text-xs sm:text-sm text-[#D5A66F] mt-1">{j.org}</div>
                <p className="text-sm text-[#929CA3] mt-2.5 leading-relaxed">{j.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
