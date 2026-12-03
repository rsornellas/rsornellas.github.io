"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { scrollToTarget } from "@/lib/lenis";
import { site } from "@/content/site";
import { useApp } from "./Providers";
import { Magnetic } from "./Magnetic";

export function Contact() {
  const { t } = useApp();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create("[data-big]", { type: "chars,lines", mask: "lines" });
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 65%" } });
        tl.from(split.chars, { yPercent: 120, rotate: 8, stagger: 0.03, duration: 1, ease: "expo.out" })
          .from("[data-c]", { y: 30, autoAlpha: 0, stagger: 0.08, duration: 0.8 }, "<0.4");
        gsap.to("[data-sun]", { rotate: 360, duration: 30, ease: "none", repeat: -1 });
        return () => split.revert();
      });
    },
    { scope: root },
  );

  const links = [
    { label: "LinkedIn", href: site.linkedin },
    { label: "GitHub", href: site.github },
  ];

  return (
    <section id="contact" ref={root} className="relative overflow-hidden bg-accent px-5 pb-10 pt-28 text-ink md:px-10 md:pt-40">
      <svg
        data-sun
        aria-hidden
        viewBox="0 0 200 200"
        className="pointer-events-none absolute -right-24 top-24 h-[28rem] w-[28rem] opacity-90 md:right-10 md:top-32"
      >
        <defs>
          <path id="ring" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
        </defs>
        <text className="fill-ink font-mono text-[11px] uppercase tracking-[0.3em]">
          <textPath href="#ring">Tech Lead · Full Stack · Fintech · B2B · Node · React · AWS ·</textPath>
        </text>
        <text x="100" y="118" textAnchor="middle" className="fill-ink text-[48px]">✦</text>
      </svg>
      <div className="relative mx-auto max-w-[1600px]">
        <p data-c className="kicker flex items-center gap-3 !text-ink">
          <span className="text-ink/60">08</span>
          <span className="inline-block h-px w-8 bg-ink" />
          {t.contact.kicker}
        </p>
        <h2 data-big className="font-display mt-6 text-[clamp(4.5rem,17vw,18rem)]">
          {t.contact.title[0]}
          <br />
          <span className="[-webkit-text-stroke:1.5px_var(--color-ink)] text-transparent">{t.contact.title[1]}</span>
        </h2>
        <p data-c className="mt-8 max-w-xl text-lg font-medium text-ink/80">
          {t.contact.text}
        </p>
        <div data-c className="mt-10">
          <Magnetic strength={0.2}>
            <a
              href={`mailto:${site.email}`}
              data-cursor="Mail"
              className="inline-block break-all border-b-2 border-ink pb-2 text-[clamp(1.4rem,3.5vw,3.2rem)] font-semibold transition-colors hover:text-paper"
            >
              {site.email}
            </a>
          </Magnetic>
        </div>
        <div data-c className="mt-12 flex flex-wrap gap-3">
          {links.map((l) => (
            <Magnetic key={l.label}>
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border-2 border-ink px-6 py-4 font-semibold transition-colors hover:bg-ink hover:text-accent"
              >
                {l.label} <span aria-hidden>↗</span>
              </a>
            </Magnetic>
          ))}
          <Magnetic>
            <a
              href={site.cv}
              download
              className="inline-flex items-center gap-2 rounded-sm bg-ink px-6 py-4 font-semibold text-paper transition-colors hover:bg-paper hover:text-ink"
            >
              {t.contact.cv} <span aria-hidden>↓</span>
            </a>
          </Magnetic>
        </div>

        <footer className="mt-40 flex flex-col justify-between gap-4 border-t border-ink/40 pt-6 font-mono text-xs uppercase tracking-[0.15em] text-ink md:flex-row md:items-center">
          <span>© 2026 Raphael Ornellas</span>
          <span>{t.contact.footer}</span>
          <button type="button" onClick={() => scrollToTarget(0)} className="text-left uppercase hover:underline">
            ↑ Top
          </button>
        </footer>
      </div>
    </section>
  );
}
