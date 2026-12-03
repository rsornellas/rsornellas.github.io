"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useApp } from "./Providers";
import { SectionHeading } from "./SectionHeading";

const lines: { text: string; kind: "cmd" | "ok" | "info" }[] = [
  { text: "$ openspec proposal antecipacao-liquidacao", kind: "cmd" },
  { text: "→ spec.md · tasks.md · design.md", kind: "info" },
  { text: "$ claude \"implement tasks.md with TDD\"", kind: "cmd" },
  { text: "→ writing tests first…", kind: "info" },
  { text: "$ npm test", kind: "cmd" },
  { text: "✓ 952 passed", kind: "ok" },
  { text: "$ npm run test:contract", kind: "cmd" },
  { text: "✓ 50 contract tests passed · deploy unblocked", kind: "ok" },
];

export function AiWorkflow() {
  const { t } = useApp();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const els = gsap.utils.toArray<HTMLElement>("[data-term]");
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;
      els.forEach((el) => {
        el.dataset.full = el.textContent ?? "";
        el.textContent = "";
      });
      const tl = gsap.timeline({ scrollTrigger: { trigger: "[data-terminal]", start: "top 70%" } });
      els.forEach((el) => {
        const full = el.dataset.full ?? "";
        tl.to(el, {
          text: { value: full },
          duration: el.dataset.kind === "cmd" ? full.length * 0.025 : 0.05,
          ease: "none",
        }).to({}, { duration: el.dataset.kind === "cmd" ? 0.25 : 0.12 });
      });
      gsap.from("[data-tool]", {
        y: 30,
        autoAlpha: 0,
        stagger: 0.07,
        duration: 0.7,
        ease: "back.out(2)",
        scrollTrigger: { trigger: "[data-tools]", start: "top 85%" },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="bg-ink-2 px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto grid max-w-[1600px] items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading index="07" kicker={t.ai.kicker} title={t.ai.title} compact />
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-paper/70">{t.ai.text}</p>
          <ul data-tools className="mt-10 flex flex-wrap gap-2">
            {t.ai.tools.map((tool) => (
              <li
                key={tool}
                data-tool
                className="rounded-full border border-line px-4 py-2 font-mono text-xs uppercase tracking-[0.1em] text-paper/80"
              >
                {tool}
              </li>
            ))}
          </ul>
        </div>
        <div data-terminal className="overflow-hidden rounded-md border border-line bg-ink shadow-[12px_12px_0_0_#ff4f0f]">
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-accent" />
            <span className="h-3 w-3 rounded-full bg-ink-3" />
            <span className="h-3 w-3 rounded-full bg-ink-3" />
            <span className="ml-3 font-mono text-xs text-mute">~/work · zsh</span>
          </div>
          <div className="min-h-80 space-y-2 p-6 font-mono text-[13px] leading-relaxed md:text-sm" aria-label="Terminal">
            {lines.map((l) => (
              <p
                key={l.text}
                data-term
                data-kind={l.kind}
                className={l.kind === "ok" ? "text-emerald-400" : l.kind === "info" ? "text-mute" : "text-paper"}
              >
                {l.text}
              </p>
            ))}
            <span className="inline-block h-4 w-2 animate-pulse bg-accent align-middle motion-reduce:animate-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
