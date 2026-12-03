"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { stack } from "@/content/site";

function Row({ items, outline }: { items: string[]; outline?: boolean }) {
  // two copies so the loop can wrap at -50%
  return (
    <div data-track className="flex w-max shrink-0 items-center">
      {[0, 1].map((copy) => (
        <div key={copy} className="flex items-center" aria-hidden={copy === 1}>
          {items.map((w) => (
            <span key={`${copy}-${w}`} className="flex items-center">
              <span className={`font-display px-6 text-[clamp(3rem,7vw,7rem)] ${outline ? "text-outline" : ""}`}>
                {w}
              </span>
              <span className="text-[clamp(1.5rem,3vw,3rem)] text-accent">✦</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export function Marquee() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tracks = gsap.utils.toArray<HTMLElement>("[data-track]");
        const loops = tracks.map((el, i) =>
          i % 2 === 0
            ? gsap.to(el, { xPercent: -50, ease: "none", duration: 40, repeat: -1 })
            : gsap.fromTo(el, { xPercent: -50 }, { xPercent: 0, ease: "none", duration: 40, repeat: -1 }),
        );

        let dir = 1;
        ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            if (self.direction !== dir) dir = self.direction;
            const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 300, 5);
            loops.forEach((l) => {
              gsap.to(l, { timeScale: dir * boost, duration: 0.2, overwrite: true });
              gsap.to(l, { timeScale: dir, duration: 1.2, delay: 0.2, ease: "power2.out" });
            });
          },
        });
      });
    },
    { scope: root },
  );

  const half = Math.ceil(stack.length / 2);
  return (
    <div ref={root} className="relative overflow-hidden border-y border-line py-6" aria-label="Stack">
      <div className="-rotate-2 bg-accent py-3 text-ink">
        <Row items={stack.slice(0, half)} />
      </div>
      <div className="mt-2 rotate-1 py-3">
        <Row items={stack.slice(half)} outline />
      </div>
      <ul className="sr-only">
        {stack.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </div>
  );
}
