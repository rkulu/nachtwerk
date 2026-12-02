import Reveal from "../Reveal";
import { IDENTITY, LINKS } from "@/data/portfolio";
import { useLang } from "@/lib/LangContext";
import { Mail, Github, Linkedin, Instagram, ArrowUpRight, FileDown } from "lucide-react";

export default function Afterlight() {
  const { t } = useLang();
  const items = [
    { label: "Email", value: IDENTITY.email, href: LINKS.email, Icon: Mail, testid: "contact-link-email" },
    { label: "GitHub", value: "rkulu", href: LINKS.github, Icon: Github, testid: "contact-link-github" },
    { label: "LinkedIn", value: "ridwan-kulu", href: LINKS.linkedin, Icon: Linkedin, testid: "contact-link-linkedin" },
    { label: "Instagram", value: "@rkulu_", href: LINKS.instagram, Icon: Instagram, testid: "contact-link-instagram" },
  ];

  return (
    <section id="ch-06" data-testid="chapter-06" className="relative min-h-[135vh] flex flex-col">
      <div className="flex-1 flex items-center justify-center px-5 sm:px-8 py-28">
        <div className="max-w-3xl w-full text-center">
          <Reveal>
            <div className="font-hud text-[10px] tracking-[0.35em] text-[#55C8D5] uppercase">
              {t.afKicker}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-cinzel text-2xl sm:text-3xl lg:text-4xl text-[#F1F0EB] leading-snug mt-8">
              “{t.quote}”
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="hud-panel rounded-2xl p-6 sm:p-8 mt-12 text-left" data-testid="contact-terminal">
              <div className="flex items-center justify-between mb-1">
                <span className="hud-label">{t.afContact}</span>
                <span className="font-hud text-[9px] tracking-[0.2em] text-[#48C774] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#48C774] blink-dot" /> {t.afOnline}
                </span>
              </div>
              <p className="font-hud text-[10px] tracking-[0.15em] text-[#929CA3] uppercase mb-6">{t.afSub}</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {items.map(({ label, value, href, Icon, testid }) => (
                  <a
                    key={label}
                    data-testid={testid}
                    href={href}
                    target={href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3.5 border border-[#34434B]/60 bg-[#101820]/60 rounded-xl px-4 py-4 hover:border-[#F2B66D]/70 hover:bg-[#101820]/90 transition-all duration-300"
                  >
                    <span className="w-10 h-10 rounded-full border border-[#34434B] bg-[#070A0D] flex items-center justify-center shrink-0 group-hover:border-[#F2B66D] group-hover:text-[#F2B66D] text-[#929CA3] transition-colors">
                      <Icon size={16} strokeWidth={1.8} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="hud-label text-[9px] block mb-0.5">{label}</span>
                      <span className="font-hud text-sm text-[#F1F0EB] group-hover:text-[#F2B66D] transition-colors truncate block">
                        {value}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={14}
                      className="text-[#929CA3] group-hover:text-[#F2B66D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                    />
                  </a>
                ))}
              </div>
              <a
                data-testid="contact-download-cv-button"
                href={IDENTITY.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 mt-4 font-hud text-[11px] tracking-[0.25em] uppercase px-6 py-4 rounded-xl bg-[#F2B66D] text-[#070A0D] hover:bg-[#55C8D5] transition-colors duration-300"
              >
                <FileDown size={15} strokeWidth={2.2} /> {t.afCv}
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      <footer className="border-t border-[#34434B]/60 px-5 sm:px-8 lg:px-14 py-6">
        <div className="max-w-[1500px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="font-hud text-[10px] tracking-[0.2em] text-[#929CA3] uppercase">
            © 2026 Ridwan Y. Kulu — {t.footerCrafted}
          </span>
          <span className="font-hud text-[10px] tracking-[0.3em] text-[#34434B] uppercase">
            React · Three.js · WebGL
          </span>
        </div>
      </footer>
    </section>
  );
}
