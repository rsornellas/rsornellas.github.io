"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useApp } from "./Providers";

export function Experience() {
  const { t } = useApp();
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const distance = () => track.current!.scrollWidth - window.innerWidth;
        const scroll = gsap.to(track.current, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        gsap.to("[data-progress]", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, scrub: true },
        });

        gsap.utils.toArray<HTMLElement>("[data-panel]").forEach((panel) => {
          gsap.from(panel.querySelectorAll("[data-reveal]"), {
            y: 60,
            autoAlpha: 0,
            stagger: 0.06,
            duration: 0.8,
            scrollTrigger: { trigger: panel, containerAnimation: scroll, start: "left 75%" },
          });
          gsap.from(panel.querySelector("[data-index]"), {
            xPercent: 40,
            ease: "none",
            scrollTrigger: { trigger: panel, containerAnimation: scroll, start: "left right", end: "right left", scrub: true },
          });
        });
      });

      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-panel]").forEach((panel) => {
          gsap.from(panel, { y: 60, autoAlpha: 0, duration: 0.9, scrollTrigger: { trigger: panel, start: "top 85%" } });
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="experience" ref={root} className="relative overflow-hidden bg-ink-2 lg:h-svh">
      <div ref={track} className="flex flex-col lg:h-full lg:w-max lg:flex-row lg:items-stretch">
        <div className="flex flex-col justify-between px-5 pb-10 pt-28 md:px-10 lg:h-full lg:w-[38vw] lg:py-24">
          <div>
            <p className="kicker flex items-center gap-3">
              <span className="text-mute">04</span>
              <span className="inline-block h-px w-8 bg-accent" />
              {t.experience.kicker}
            </p>
            <h2 className="font-display mt-5 text-[clamp(3.5rem,9vw,10rem)]">
              {t.experience.title}
              <span className="text-accent">.</span>
            </h2>
          </div>
          <p className="mt-8 hidden font-mono text-xs uppercase tracking-[0.2em] text-mute lg:block">
            {t.experience.hint}
          </p>
        </div>

        {t.experience.jobs.map((job, i) => (
          <article
            key={job.company + job.period}
            data-panel
            className="relative flex flex-col justify-center overflow-hidden border-t border-line px-5 py-16 md:px-10 lg:h-full lg:w-[min(46rem,62vw)] lg:border-l lg:border-t-0 lg:py-24"
          >
            <span
              data-index
              aria-hidden
              className="font-display text-outline pointer-events-none absolute -right-4 top-6 text-[clamp(8rem,18vw,18rem)] opacity-30 lg:top-10"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <p data-reveal className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              {job.period}
            </p>
            <h3 data-reveal className="font-display mt-4 text-[clamp(2.8rem,5vw,5.5rem)]">
              {job.company}
            </h3>
            <p data-reveal className="mt-2 text-lg font-semibold text-paper/90">
              {job.role}
            </p>
            <p data-reveal className="mt-4 max-w-md text-paper/50">
              {job.blurb}
            </p>
            <ul className="mt-8 space-y-4">
              {job.highlights.map((h) => (
                <li key={h} data-reveal className="flex max-w-lg gap-3 leading-relaxed text-paper/75">
                  <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-accent" />
                  {h}
                </li>
              ))}
            </ul>
            <ul data-reveal className="mt-8 flex flex-wrap gap-2" aria-label="Stack">
              {job.stack.map((s) => (
                <li key={s} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-paper/70">
                  {s}
                </li>
              ))}
            </ul>
          </article>
        ))}
        <div aria-hidden className="hidden lg:block lg:w-[10vw]" />
      </div>
      <div className="absolute bottom-8 left-10 right-10 hidden h-px bg-line lg:block">
        <div data-progress className="h-px origin-left scale-x-0 bg-accent" />
      </div>
    </section>
  );
}
