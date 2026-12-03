"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useApp } from "./Providers";

export function Manifesto() {
  const { t } = useApp();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create("[data-text]", { type: "words" });
        gsap.fromTo(
          split.words,
          { opacity: 0.12 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: "[data-text]", start: "top 80%", end: "bottom 45%", scrub: 0.6 },
          },
        );
        gsap.from("[data-quote]", {
          scale: 0,
          rotate: -45,
          duration: 1,
          ease: "back.out(2)",
          scrollTrigger: { trigger: root.current, start: "top 75%" },
        });
        return () => split.revert();
      });
    },
    { scope: root },
  );

  return (
    <section id="about" ref={root} className="px-5 py-28 md:px-10 md:py-44">
      <div className="mx-auto grid max-w-[1600px] gap-10 md:grid-cols-12">
        <div className="md:col-span-3">
          <p className="kicker flex items-center gap-3">
            <span className="text-mute">02</span>
            <span className="inline-block h-px w-8 bg-accent" />
            {t.manifesto.kicker}
          </p>
          <span
            data-quote
            aria-hidden
            className="font-display mt-8 flex h-24 w-24 items-center justify-center bg-accent pt-6 text-8xl text-ink"
          >
            “
          </span>
        </div>
        <p
          data-text
          className="text-[clamp(1.6rem,3.4vw,3.4rem)] font-medium leading-[1.2] tracking-tight md:col-span-9"
        >
          {t.manifesto.text}
        </p>
      </div>
    </section>
  );
}
