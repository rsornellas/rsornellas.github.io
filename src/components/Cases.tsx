"use client";

import { useEffect, useRef, useState } from "react";
import { Flip, gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";
import type { CaseCategory, CaseStudy } from "@/content/types";
import { useApp } from "./Providers";
import { SectionHeading } from "./SectionHeading";

type Filter = "all" | CaseCategory;

export function Cases() {
  const { t } = useApp();
  const root = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<CaseStudy | null>(null);

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set("[data-case]", { clipPath: "inset(100% 0% 0% 0%)" });
        ScrollTrigger.batch("[data-case]", {
          start: "top 88%",
          once: true,
          onEnter: (els) =>
            gsap.to(els, { clipPath: "inset(0% 0% 0% 0%)", stagger: 0.12, duration: 1.2, ease: "expo.inOut" }),
        });
      });
    },
    { scope: root },
  );

  const applyFilter = contextSafe((f: Filter) => {
    setFilter(f);
    const cards = gsap.utils.toArray<HTMLElement>("[data-case]");
    const state = Flip.getState(cards);
    cards.forEach((c) => {
      c.style.display = f === "all" || c.dataset.category === f ? "" : "none";
    });
    Flip.from(state, {
      duration: 0.7,
      ease: "power3.inOut",
      scale: true,
      absolute: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.5 }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.85, duration: 0.4 }),
      onComplete: () => ScrollTrigger.refresh(),
    });
  });

  const filters = Object.entries(t.cases.filters) as [Filter, string][];

  return (
    <section id="work" ref={root} className="px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeading index="05" kicker={t.cases.kicker} title={t.cases.title} subtitle={t.cases.subtitle} />
          <div role="group" aria-label="Filtro" className="flex flex-wrap gap-2">
            {filters.map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={filter === key}
                onClick={() => applyFilter(key)}
                className={`rounded-sm px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] transition-colors ${
                  filter === key ? "bg-accent text-ink" : "border border-line text-paper/70 hover:border-paper hover:text-paper"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {t.cases.items.map((c, i) => (
            <article
              key={c.id}
              data-case
              data-category={c.category}
              className={`group relative flex min-h-[26rem] flex-col justify-between overflow-hidden p-7 md:p-9 ${
                i === 0 ? "bg-accent text-ink" : "border border-line bg-ink-2"
              }`}
            >
              <div className="flex items-start justify-between font-mono text-xs uppercase tracking-[0.15em]">
                <span className={i === 0 ? "text-ink/70" : "text-mute"}>
                  {c.company} · {c.year}
                </span>
                <span className={i === 0 ? "text-ink/70" : "text-accent"}>{t.cases.filters[c.category]}</span>
              </div>
              <div>
                <p className={`font-display text-[clamp(3.2rem,5.5vw,5.5rem)] ${i === 0 ? "" : "text-accent"}`}>
                  {c.metric}
                </p>
                <p className={`mt-1 text-sm ${i === 0 ? "text-ink/70" : "text-paper/50"}`}>{c.metricLabel}</p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold leading-tight">{c.title}</h3>
                <button
                  type="button"
                  data-cursor={t.cases.labels.open}
                  onClick={() => setOpen(c)}
                  className={`mt-6 inline-flex items-center gap-3 border-b pb-1 text-sm font-semibold transition-[gap] hover:gap-5 ${
                    i === 0 ? "border-ink" : "border-accent"
                  }`}
                >
                  {t.cases.labels.open}
                  <span aria-hidden>→</span>
                </button>
              </div>
              <span
                aria-hidden
                className={`absolute -bottom-10 -right-10 h-40 w-40 rounded-full border transition-transform duration-700 group-hover:scale-[2.5] ${
                  i === 0 ? "border-ink/20" : "border-accent/20"
                }`}
              />
            </article>
          ))}
        </div>
      </div>
      <CaseDrawer item={open} onClose={() => setOpen(null)} />
    </section>
  );
}

function CaseDrawer({ item, onClose }: { item: CaseStudy | null; onClose: () => void }) {
  const { t } = useApp();
  const root = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const { contextSafe } = useGSAP({ scope: root });

  useGSAP(
    () => {
      if (!item) return;
      getLenis()?.stop();
      document.documentElement.style.overflow = "hidden";
      gsap.timeline()
        .to("[data-backdrop]", { autoAlpha: 1, duration: 0.4 })
        .fromTo("[data-sheet]", { xPercent: 100 }, { xPercent: 0, duration: 0.8, ease: "expo.out" }, "<")
        .from("[data-row]", { y: 40, autoAlpha: 0, stagger: 0.07, duration: 0.6 }, "<0.25");
      closeBtn.current?.focus();
    },
    { scope: root, dependencies: [item] },
  );

  const close = contextSafe(() => {
    gsap.timeline({
      onComplete: () => {
        getLenis()?.start();
        document.documentElement.style.overflow = "";
        onClose();
      },
    })
      .to("[data-sheet]", { xPercent: 100, duration: 0.5, ease: "expo.in" })
      .to("[data-backdrop]", { autoAlpha: 0, duration: 0.3 }, "<0.2");
  });

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, close]);

  const c = item;
  return (
    <div ref={root} className={c ? "" : "pointer-events-none"}>
      <div
        data-backdrop
        onClick={close}
        className="invisible fixed inset-0 z-[70] bg-ink/80 opacity-0 backdrop-blur-sm"
        aria-hidden
      />
      {c && (
        <div
          data-sheet
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-title"
          data-lenis-prevent
          className="fixed inset-y-0 right-0 z-[80] w-full max-w-2xl overflow-y-auto border-l border-line bg-ink-2 p-8 md:p-14"
        >
          <div data-row className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              {c.company} · {c.year}
            </span>
            <button
              ref={closeBtn}
              type="button"
              onClick={close}
              className="rounded-full border border-line px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] hover:border-accent hover:text-accent"
            >
              {t.cases.labels.close} ✕
            </button>
          </div>
          <h3 id="case-title" data-row className="font-display mt-10 text-[clamp(2.5rem,5vw,4.5rem)] !leading-[1]">
            {c.title}
          </h3>
          <div data-row className="mt-8 flex items-end gap-4 border-y border-line py-6">
            <span className="font-display text-6xl text-accent">{c.metric}</span>
            <span className="pb-2 text-paper/60">{c.metricLabel}</span>
          </div>
          {(
            [
              [t.cases.labels.problem, c.problem],
              [t.cases.labels.solution, c.solution],
              [t.cases.labels.result, c.result],
            ] as const
          ).map(([label, text], i) => (
            <div key={label} data-row className="mt-10 grid gap-3 md:grid-cols-[8rem_1fr]">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-mute">
                0{i + 1} / {label}
              </span>
              <p className="text-lg leading-relaxed text-paper/85">{text}</p>
            </div>
          ))}
          <ul data-row className="mt-12 flex flex-wrap gap-2">
            {c.stack.map((s) => (
              <li key={s} className="rounded-full bg-ink-3 px-3 py-1.5 font-mono text-xs text-paper/80">
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
