"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.documentElement.classList.add("has-cursor");
    gsap.set([dot.current, ring.current], { xPercent: -50, yPercent: -50, autoAlpha: 1 });

    const dx = gsap.quickTo(dot.current, "x", { duration: 0.1, ease: "power3" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.1, ease: "power3" });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.5, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.5, ease: "power3" });

    const move = (e: PointerEvent) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };

    const over = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("a, button, [data-cursor]");
      const text = el?.dataset.cursor ?? "";
      if (label.current) label.current.textContent = text;
      gsap.to(ring.current, {
        scale: el ? (text ? 3.2 : 1.8) : 1,
        backgroundColor: el ? "rgba(255,79,15,0.9)" : "rgba(255,79,15,0)",
        borderColor: el ? "rgba(255,79,15,0)" : "rgba(242,239,233,0.6)",
        duration: 0.35,
      });
      gsap.to(dot.current, { scale: el ? 0 : 1, duration: 0.2 });
    };

    const leave = () => gsap.to([dot.current, ring.current], { autoAlpha: 0, duration: 0.2 });
    const enter = () => gsap.to([dot.current, ring.current], { autoAlpha: 1, duration: 0.2 });

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    document.documentElement.addEventListener("pointerleave", leave);
    document.documentElement.addEventListener("pointerenter", enter);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.removeEventListener("pointerenter", enter);
    };
  });

  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none invisible fixed left-0 top-0 z-[90] flex h-10 w-10 items-center justify-center rounded-full border border-paper/60"
      >
        <span ref={label} className="font-mono text-[5px] font-bold uppercase tracking-widest text-ink" />
      </div>
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none invisible fixed left-0 top-0 z-[91] h-1.5 w-1.5 rounded-full bg-accent"
      />
    </>
  );
}
