"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

interface Props {
  kicker: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  index?: string;
  compact?: boolean;
}

/** Kicker + giant title that rises line by line when it enters the viewport. */
export function SectionHeading({ kicker, title, subtitle, align = "left", index, compact }: Props) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create("[data-title]", { type: "lines,words", mask: "lines" });
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 85%" } });
        tl.from("[data-k]", { autoAlpha: 0, x: -20, duration: 0.6 })
          .from(split.words, { yPercent: 110, stagger: 0.05, duration: 1, ease: "expo.out" }, "<0.1")
          .from("[data-sub]", { autoAlpha: 0, y: 20, duration: 0.8 }, "<0.3");
        return () => split.revert();
      });
    },
    { scope: root },
  );

  const center = align === "center";
  return (
    <div ref={root} className={center ? "mx-auto max-w-4xl text-center" : "max-w-5xl"}>
      <p data-k className={`kicker flex items-center gap-3 ${center ? "justify-center" : ""}`}>
        {index && <span className="text-mute">{index}</span>}
        <span className="inline-block h-px w-8 bg-accent" />
        {kicker}
      </p>
      <h2
        data-title
        className={`font-display mt-5 ${compact ? "text-[clamp(2.8rem,5.5vw,6rem)]" : "text-[clamp(3rem,8vw,8.5rem)]"}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p data-sub className={`mt-6 max-w-xl text-lg text-paper/60 ${center ? "mx-auto" : ""}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
