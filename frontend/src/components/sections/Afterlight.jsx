import { useEffect, useState } from "react";
import Reveal from "../Reveal";
import { IDENTITY, LINKS } from "@/data/portfolio";
import { useLang } from "@/lib/LangContext";
import { Mail, Github, Linkedin, Instagram } from "lucide-react";

function useLocalClock() {
  const [clock, setClock] = useState("--:--");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Makassar",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const tick = () => setClock(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  return clock;
}

export default function Afterlight() {
  const { t } = useLang();
  const clock = useLocalClock();
  const items = [
    { label: "Email", value: IDENTITY.email, href: LINKS.email, Icon: Mail, testid: "contact-link-email" },
    { label: "GitHub", value: "rkulu", href: LINKS.github, Icon: Github, testid: "contact-link-github" },
    { label: "LinkedIn", value: "ridwan-kulu", href: LINKS.linkedin, Icon: Linkedin, testid: "contact-link-linkedin" },
    { label: "Instagram", value: "@rkulu_", href: LINKS.instagram, Icon: Instagram, testid: "contact-link-instagram" },
  ];

  const socials = items.slice(1);
  const [email] = items;
  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section id="ch-06" data-testid="chapter-06" className="relative flex flex-col">
      <div className="afterlight-hero">
        <div className="afterlight-hero__glow" aria-hidden="true" />
        <div className="relative max-w-3xl mx-auto px-5 sm:px-8 w-full text-center">
          <Reveal>
            <div className="afterlight-hero__kicker font-hud">
              <span className="afterlight-hero__line" aria-hidden="true" />
              {t.afKicker}
              <span className="afterlight-hero__line" aria-hidden="true" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <blockquote className="afterlight-quote">
              <p className="font-cinzel">{t.quote}</p>
            </blockquote>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="afterlight-hero__sig font-hud">
              <span aria-hidden="true">—</span> {t.afSigName}
            </div>
          </Reveal>
        </div>
      </div>

      <footer className="site-footer" data-testid="contact-terminal">
        <div className="site-footer__glow" aria-hidden="true" />
        <span className="site-footer__watermark" aria-hidden="true">RIDWANKULU</span>

        <div className="relative max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-14 pt-16 pb-8">
          <Reveal>
            <div className="connect-panel">
              <div className="connect-panel__intro">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="connect-panel__eyebrow hud-label">{t.connectEyebrow}</span>
                  <span className="connect-panel__status font-hud text-[9px] tracking-[0.2em] text-[#48C774] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#48C774] blink-dot" /> {t.afOnline}
                  </span>
                </div>
                <h3 className="font-display uppercase tracking-tight text-4xl sm:text-5xl lg:text-6xl text-[#F1F0EB] mt-4">
                  Let's <span className="connect-panel__accent">Connect</span>
                </h3>
                <p className="font-hud text-[10px] tracking-[0.15em] text-[#929CA3] uppercase mt-4 max-w-md leading-relaxed">{t.afSub}</p>
                <div className="connect-panel__readouts font-hud text-[9px] tracking-[0.18em] text-[#687078] uppercase">
                  <span>Gorontalo · 0.54° N 123.06° E</span>
                  <span className="connect-panel__dot" />
                  <span>WITA {clock}</span>
                </div>
              </div>

              <div className="connect-panel__links">
                <a
                  data-testid={email.testid}
                  href={email.href}
                  aria-label={email.label}
                  title={email.label}
                  className="connect-mail"
                >
                  <span className="connect-mail__top font-hud text-[9px] tracking-[0.22em] text-[#687078] uppercase">{t.connectLine}</span>
                  <span className="connect-mail__row">
                    <email.Icon size={16} strokeWidth={1.7} />
                    <span>{email.value}</span>
                    <span aria-hidden="true" className="connect-mail__arrow">↗</span>
                  </span>
                </a>

                <div className="connect-panel__socials">
                  <span className="font-hud text-[9px] tracking-[0.22em] text-[#687078] uppercase">{t.connectElsewhere}</span>
                  <div className="connect-icons flex flex-wrap items-center gap-6">
                    {socials.map(({ label, href, Icon, testid }) => (
                      <a
                        key={label}
                        data-testid={testid}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        title={label}
                        className="connect-icon group"
                      >
                        <Icon size={23} strokeWidth={1.6} />
                        <span className="connect-icon__label">{label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="site-footer__bar">
            <div className="site-footer__brand">
              <span className="site-footer__mark" aria-hidden="true">RK</span>
              <div>
                <div className="font-display-bold text-base tracking-[0.1em] text-[#F1F0EB] uppercase">Ridwan Y. Kulu<span className="text-[#F2B66D]">.</span></div>
                <div className="font-hud text-[9px] tracking-[0.2em] text-[#687078] uppercase mt-1.5">{t.brandNacht}</div>
              </div>
            </div>
            <div className="site-footer__signature">
              <div className="font-cinzel text-base text-[#F1F0EB]">{t.footerTagline} <span className="text-[#F2B66D]">&amp;</span> {t.footerTagline2}</div>
              <div className="font-hud text-[9px] tracking-[0.18em] text-[#687078] uppercase mt-1.5">{t.footerCrafted} · React · Three.js</div>
            </div>
            <button type="button" className="site-footer__top" onClick={backToTop} aria-label={t.connectTop}>
              <span className="font-hud text-[9px] tracking-[0.2em] uppercase">{t.connectTop}</span>
              <span aria-hidden="true" className="site-footer__top-arrow">↑</span>
            </button>
          </div>
        </div>
      </footer>
    </section>
  );
}
