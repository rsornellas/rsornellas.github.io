"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { scrollToTarget } from "@/lib/lenis";
import { useApp } from "./Providers";

export function Nav() {
  const { t, lang, setLang, ready } = useApp();
  const root = useRef<HTMLElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ready) return;
      gsap.from(root.current, { yPercent: -120, duration: 1, delay: 0.6 });

      let hidden = false;
      const setHidden = (h: boolean) => {
        if (h === hidden) return;
        hidden = h;
        gsap.to(root.current, { yPercent: h ? -120 : 0, duration: 0.45, ease: "power2.out", overwrite: true });
      };

      ScrollTrigger.create({
        start: "top top",
        end: "max",
        onUpdate: (self) => {
          gsap.set(bar.current, { scaleX: self.progress });
          setHidden(self.scroll() > 200 && self.direction === 1);
        },
      });
    },
    { dependencies: [ready], scope: root },
  );

  const links: [string, string][] = [
    ["#about", t.nav.about],
    ["#work", t.nav.work],
    ["#experience", t.nav.experience],
    ["#lab", t.nav.lab],
  ];

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollToTarget(href);
  };

  return (
    <>
    <div ref={bar} aria-hidden className="fixed inset-x-0 top-0 z-[55] h-[2px] origin-left scale-x-0 bg-accent" />
    <header ref={root} className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-ink via-ink/70 to-transparent">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-5 py-4 md:px-10">
        <a
          href="#top"
          onClick={(e) => go(e, "#top")}
          className="font-display text-3xl tracking-wide"
          aria-label="Raphael Ornellas, topo"
        >
          RO<span className="text-accent">.</span>
        </a>
        <nav
          aria-label="Principal"
          className="hidden items-center gap-1 rounded-full border border-line bg-ink/70 px-2 py-1.5 backdrop-blur-md md:flex"
        >
          {links.map(([href, label]) => (
            <a
              key={href}
              href={href}
              onClick={(e) => go(e, href)}
              className="rounded-full px-4 py-1.5 text-sm text-paper/80 transition-colors hover:bg-paper hover:text-ink"
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Idioma / Language"
            className="flex rounded-full border border-line bg-ink/70 p-1 font-mono text-xs backdrop-blur-md"
          >
            {(["pt", "en"] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`rounded-full px-3 py-1.5 uppercase transition-colors ${
                  lang === l ? "bg-accent text-ink" : "text-paper/70 hover:text-paper"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          <a
            href="#contact"
            onClick={(e) => go(e, "#contact")}
            className="hidden rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-ink transition-transform hover:scale-105 sm:block"
          >
            {t.nav.contact}
          </a>
        </div>
      </div>
    </header>
    </>
  );
}
