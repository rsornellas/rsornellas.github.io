"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useApp } from "./Providers";
import { SectionHeading } from "./SectionHeading";

export function Services() {
  const { t } = useApp();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set("[data-card]", { autoAlpha: 0, y: 80 });
        ScrollTrigger.batch("[data-card]", {
          start: "top 88%",
          once: true,
          onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, stagger: 0.1, duration: 1, ease: "expo.out" }),
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="services" ref={root} className="relative px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <SectionHeading index="01" kicker={t.services.kicker} title={t.services.title} subtitle={t.services.subtitle} />
        <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((s, i) => (
            <article
              key={s.title}
              data-card
              className="group relative isolate overflow-hidden border border-line bg-ink p-8 md:p-10"
            >
              <span
                aria-hidden
                className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-y-100"
              />
              <div className="flex items-start justify-between">
                <span
                  className={`flex h-14 w-14 items-center justify-center font-mono text-lg font-bold transition-colors duration-500 ${
                    i === 0 ? "bg-accent text-ink group-hover:bg-ink group-hover:text-accent" : "bg-ink-3 text-accent group-hover:bg-ink"
                  }`}
                  aria-hidden
                >
                  {s.icon}
                </span>
                <span className="font-mono text-xs text-mute transition-colors duration-500 group-hover:text-ink">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-10 text-2xl font-semibold transition-colors duration-500 group-hover:text-ink">
                {s.title}
              </h3>
              <p className="mt-3 leading-relaxed text-paper/60 transition-colors duration-500 group-hover:text-ink/80">
                {s.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
