"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";
import { useApp } from "./Providers";

export function Preloader() {
  const { t, setReady } = useApp();
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.documentElement.style.overflow = "hidden";
      getLenis()?.stop();

      const finish = () => {
        document.documentElement.style.overflow = "";
        getLenis()?.start();
        window.scrollTo(0, 0);
        setReady(true);
      };

      if (reduced) {
        gsap.to(root.current, { autoAlpha: 0, duration: 0.3, onStart: finish, onComplete: () => setDone(true) });
        return;
      }

      const counter = { v: 0 };
      const num = root.current!.querySelector<HTMLElement>("[data-count]")!;
      const tl = gsap.timeline({ defaults: { ease: "expo.inOut" } });

      tl.from("[data-letter]", { yPercent: 110, stagger: 0.04, duration: 0.9, ease: "expo.out" })
        .to(
          counter,
          {
            v: 100,
            duration: 1.6,
            ease: "power2.inOut",
            onUpdate: () => {
              num.textContent = String(Math.round(counter.v)).padStart(3, "0");
            },
          },
          0,
        )
        .to("[data-bar]", { scaleX: 1, duration: 1.6, ease: "power2.inOut" }, 0)
        .to("[data-letter]", { yPercent: -110, stagger: 0.02, duration: 0.6, ease: "expo.in" }, ">-0.1")
        .to("[data-meta]", { autoAlpha: 0, duration: 0.3 }, "<")
        .to("[data-panel='accent']", { yPercent: -100, duration: 1 }, ">-0.1")
        .to("[data-panel='ink']", { yPercent: -100, duration: 1, onStart: finish }, "<0.08")
        .set(root.current, { display: "none", onComplete: () => setDone(true) });
    },
    { scope: root },
  );

  if (done) return null;

  return (
    <div ref={root} className="fixed inset-0 z-[100]" aria-hidden="true">
      <div data-panel="accent" className="absolute inset-0 bg-accent" />
      <div data-panel="ink" className="absolute inset-0 flex flex-col justify-between bg-ink p-6 md:p-10">
        <div data-meta className="flex justify-between font-mono text-xs uppercase tracking-[0.2em] text-mute">
          <span>{t.preloader}</span>
          <span>Portfolio © 2026</span>
        </div>
        <div className="font-display flex overflow-clip text-[18vw] md:text-[13vw]">
          {"ORNELLAS".split("").map((c, i) => (
            <span key={i} data-letter className="inline-block">
              {c}
            </span>
          ))}
          <span data-letter className="inline-block text-accent">
            .
          </span>
        </div>
        <div data-meta className="flex items-end justify-between gap-6">
          <div className="h-px flex-1 bg-line">
            <div data-bar className="h-px origin-left scale-x-0 bg-accent" />
          </div>
          <span data-count className="font-mono text-5xl tabular-nums text-paper md:text-7xl">
            000
          </span>
        </div>
      </div>
    </div>
  );
}
