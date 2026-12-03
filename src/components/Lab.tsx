"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useApp } from "./Providers";
import { SectionHeading } from "./SectionHeading";

export function Lab() {
  const { t } = useApp();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-row]").forEach((row) => {
          gsap.from(row, { y: 50, autoAlpha: 0, duration: 0.9, scrollTrigger: { trigger: row, start: "top 92%" } });
          gsap.from(row.querySelector("[data-rule]"), {
            scaleX: 0,
            transformOrigin: "left",
            duration: 1.2,
            ease: "expo.inOut",
            scrollTrigger: { trigger: row, start: "top 92%" },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="lab" ref={root} className="px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <SectionHeading index="06" kicker={t.lab.kicker} title={t.lab.title} subtitle={t.lab.subtitle} />
        <ul className="mt-16">
          {t.lab.items.map((p, i) => {
            const inner = (
              <>
                <span aria-hidden className="absolute inset-0 -z-10 origin-top scale-y-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-y-100" />
                <span className="font-mono text-xs text-mute transition-colors group-hover:text-ink md:col-span-1">
                  0{i + 1}
                </span>
                <span className="md:col-span-5">
                  <span className="font-display block text-[clamp(2rem,4.5vw,4.5rem)] transition-colors group-hover:text-ink">
                    {p.name}
                  </span>
                  <span className="mt-2 block font-mono text-xs uppercase tracking-[0.15em] text-accent transition-colors group-hover:text-ink">
                    {p.tag} · {p.stack.join(" / ")}
                  </span>
                </span>
                <span className="text-paper/60 transition-colors group-hover:text-ink/80 md:col-span-4">
                  {p.description}
                </span>
                <span className="flex items-center justify-between gap-4 md:col-span-2 md:flex-col md:items-end">
                  <span className="font-semibold transition-colors group-hover:text-ink">{p.metric}</span>
                  <span className="font-mono text-xs uppercase text-mute transition-colors group-hover:text-ink">
                    {p.href ? <span aria-hidden className="text-2xl">↗</span> : t.lab.private}
                  </span>
                </span>
              </>
            );
            const cls =
              "group relative isolate grid gap-4 px-2 py-8 md:grid-cols-12 md:items-center md:gap-6 md:px-4 md:py-10";
            return (
              <li key={p.name} data-row className="relative">
                <span data-rule aria-hidden className="absolute inset-x-0 top-0 h-px bg-line" />
                {p.href ? (
                  <a href={p.href} target="_blank" rel="noopener noreferrer" className={cls} data-cursor="↗">
                    {inner}
                  </a>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
