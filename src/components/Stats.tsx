"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useApp } from "./Providers";
import { SectionHeading } from "./SectionHeading";

export function Stats() {
  const { t, lang } = useApp();
  const root = useRef<HTMLElement>(null);
  const fmt = (n: number) => n.toLocaleString(lang === "pt" ? "pt-BR" : "en-US");

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      gsap.utils.toArray<HTMLElement>("[data-stat]").forEach((box, i) => {
        const num = box.querySelector<HTMLElement>("[data-num]")!;
        const target = Number(num.dataset.num);
        if (reduced) return;
        const o = { v: 0 };
        num.textContent = fmt(0);
        const tl = gsap.timeline({ scrollTrigger: { trigger: box, start: "top 90%" } });
        tl.from(box, { y: 60, autoAlpha: 0, duration: 0.9, delay: (i % 4) * 0.08, ease: "expo.out" }).to(
          o,
          {
            v: target,
            duration: 2,
            ease: "power3.out",
            onUpdate: () => {
              num.textContent = fmt(Math.round(o.v));
            },
          },
          "<0.1",
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="px-5 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1600px]">
        <SectionHeading index="03" kicker={t.stats.kicker} title={t.stats.title} />
        <div className="mt-16 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
          {t.stats.items.map((s) => (
            <div
              key={s.label}
              data-stat
              className={`group flex min-h-48 flex-col justify-between p-6 transition-colors md:min-h-60 md:p-8 ${
                s.highlight ? "bg-accent text-ink" : "border border-line bg-ink-2 hover:border-accent"
              }`}
            >
              <span className="font-display text-[clamp(2.6rem,5vw,5rem)] tabular-nums">
                {s.prefix}
                <span data-num={s.value}>{fmt(s.value)}</span>
                <span className={s.highlight ? "" : "text-accent"}>{s.suffix}</span>
              </span>
              <span className={`mt-6 text-sm leading-snug md:text-base ${s.highlight ? "text-ink/80" : "text-paper/60"}`}>
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
