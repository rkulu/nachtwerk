import Reveal from "../Reveal";
import { IDENTITY, LINKS, QUOTE } from "@/data/portfolio";

const contactItems = [
  { label: "Email", value: IDENTITY.email, href: LINKS.email, testid: "contact-link-email" },
  { label: "GitHub", value: "rkulu", href: LINKS.github, testid: "contact-link-github" },
  { label: "LinkedIn", value: "ridwan-kulu", href: LINKS.linkedin, testid: "contact-link-linkedin" },
  { label: "Instagram", value: "@rkulu_", href: LINKS.instagram, testid: "contact-link-instagram" },
];

export default function Afterlight() {
  return (
    <section id="ch-06" data-testid="chapter-06" className="relative min-h-[135vh] flex flex-col">
      <div className="flex-1 flex items-center justify-center px-5 sm:px-8 py-28">
        <div className="max-w-3xl w-full text-center">
          <Reveal>
            <div className="font-hud text-[10px] tracking-[0.35em] text-[#55C8D5] uppercase">
              06 — The power continues
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-cinzel text-2xl sm:text-3xl lg:text-4xl text-[#F1F0EB] leading-snug mt-8">
              “{QUOTE}”
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="hud-panel p-6 sm:p-8 mt-12 text-left" data-testid="contact-terminal">
              <div className="flex items-center justify-between mb-5">
                <span className="hud-label">Get In Touch — Saluran Terbuka</span>
                <span className="font-hud text-[9px] tracking-[0.2em] text-[#48C774] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#48C774] blink-dot" /> ONLINE
                </span>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {contactItems.map((c) => (
                  <a
                    key={c.label}
                    data-testid={c.testid}
                    href={c.href}
                    target={c.href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between border border-[#34434B]/60 bg-[#101820]/60 px-4 py-3.5 hover:border-[#F2B66D]/70 transition-colors duration-300"
                  >
                    <div>
                      <div className="hud-label text-[9px] mb-1">{c.label}</div>
                      <div className="font-hud text-sm text-[#F1F0EB] group-hover:text-[#F2B66D] transition-colors">
                        {c.value}
                      </div>
                    </div>
                    <span className="font-hud text-[#929CA3] group-hover:text-[#F2B66D] group-hover:translate-x-1 transition-all duration-300">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
              <a
                data-testid="contact-download-cv-button"
                href={IDENTITY.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="block mt-3 text-center font-hud text-[11px] tracking-[0.25em] uppercase px-6 py-4 bg-[#F2B66D] text-[#070A0D] hover:bg-[#55C8D5] transition-colors duration-300"
              >
                Download Full CV ↓
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      <footer className="border-t border-[#34434B]/60 px-5 sm:px-8 lg:px-14 py-6">
        <div className="max-w-[1600px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="font-hud text-[10px] tracking-[0.2em] text-[#929CA3] uppercase">
            © 2026 Ridwan Y. Kulu — Crafted with care
          </span>
          <span className="font-hud text-[10px] tracking-[0.3em] text-[#34434B] uppercase">
            React · Three.js · WebGL
          </span>
        </div>
      </footer>
    </section>
  );
}
