"use client";

import { useEffect, useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { scrollToTarget } from "@/lib/lenis";
import { site } from "@/content/site";
import { useApp } from "./Providers";
import { Magnetic } from "./Magnetic";

export function Hero() {
  const { t, ready } = useApp();
  const root = useRef<HTMLElement>(null);
  const intro = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create("[data-name]", { type: "chars,lines", mask: "lines" });
        const tl = gsap.timeline({ paused: true });

        tl.from("[data-block]", { scaleY: 0, transformOrigin: "bottom", duration: 1.2, ease: "expo.inOut" })
          .from("[data-portrait]", { clipPath: "inset(100% 0% 0% 0%)", duration: 1.2, ease: "expo.inOut" }, "<0.15")
          .from(split.chars, { yPercent: 110, stagger: 0.035, duration: 1, ease: "expo.out" }, "<0.3")
          .from("[data-hello]", { y: 20, autoAlpha: 0, duration: 0.6 }, "<0.2")
          .to(
            "[data-role]",
            { duration: 1.4, scrambleText: { text: t.hero.role, chars: "!<>-_\\/[]{}—=+*^?#", speed: 0.5 } },
            "<0.3",
          )
          .from("[data-fade]", { y: 30, autoAlpha: 0, stagger: 0.08, duration: 0.8 }, "<0.2")
          .from("[data-line]", { drawSVG: 0, duration: 1.6, stagger: 0.12, ease: "power2.inOut" }, "<-0.6")
          .from("[data-mono]", { yPercent: 40, autoAlpha: 0, stagger: 0.1, duration: 1 }, "<0.2");

        intro.current = tl;

        // scroll: name drifts, block shrinks, portrait parallax
        const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to("[data-name-wrap]", { yPercent: -35, ease: "none", scrollTrigger: st });
        gsap.to("[data-block]", { scaleY: 0.35, transformOrigin: "top", ease: "none", scrollTrigger: st });
        gsap.to("[data-portrait-inner]", { yPercent: 12, scale: 1.08, ease: "none", scrollTrigger: st });

        // mouse parallax on the geometric lines
        const lx = gsap.quickTo("[data-lines]", "x", { duration: 0.8 });
        const ly = gsap.quickTo("[data-lines]", "y", { duration: 0.8 });
        const onMove = (e: PointerEvent) => {
          lx((e.clientX / window.innerWidth - 0.5) * 40);
          ly((e.clientY / window.innerHeight - 0.5) * 40);
        };
        window.addEventListener("pointermove", onMove);

        return () => {
          window.removeEventListener("pointermove", onMove);
          intro.current = null;
          split.revert();
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        const role = root.current?.querySelector("[data-role]");
        if (role) role.textContent = t.hero.role;
      });
    },
    { scope: root },
  );

  useEffect(() => {
    if (ready) intro.current?.play();
  }, [ready]);

  return (
    <section
      id="top"
      ref={root}
      className="relative flex min-h-svh flex-col justify-center overflow-clip pb-16 pt-28 md:pt-24"
    >
      <div className="mx-auto grid w-full max-w-[1600px] items-center gap-12 px-5 md:grid-cols-12 md:px-10">
        <div className="relative z-10 md:col-span-7" data-name-wrap>
          <span
            data-hello
            className="relative mb-6 inline-block rounded-sm bg-accent px-3 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-ink after:absolute after:-bottom-1.5 after:left-4 after:h-3 after:w-3 after:rotate-45 after:bg-accent"
          >
            {t.hero.hello}
          </span>
          <h1 data-name className="font-display text-[clamp(4.5rem,15vw,15rem)] md:text-[clamp(4.5rem,11.5vw,13rem)]">
            Raphael
            <br />
            <span className="text-accent">Ornellas</span>
          </h1>
          <p
            data-role
            aria-label={t.hero.role}
            className="mt-6 min-h-[1.5em] font-mono text-sm uppercase tracking-[0.25em] text-paper/90 md:text-base"
          >
            &nbsp;
          </p>
          <p data-fade className="mt-6 max-w-xl text-lg leading-relaxed text-paper/70 md:text-xl">
            {t.hero.tagline}
          </p>
          <div data-fade className="mt-10 flex flex-wrap items-center gap-4">
            <Magnetic>
              <a
                href={site.cv}
                download
                data-cursor="PDF"
                className="inline-flex items-center gap-3 rounded-sm bg-accent px-7 py-4 font-semibold text-ink"
              >
                {t.hero.ctaCv}
                <span aria-hidden>↓</span>
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget("#work");
                }}
                className="inline-flex items-center gap-3 rounded-sm border border-paper/40 px-7 py-4 font-semibold transition-colors hover:border-paper hover:bg-paper hover:text-ink"
              >
                {t.hero.ctaWork}
                <span aria-hidden>→</span>
              </a>
            </Magnetic>
          </div>
          <div data-fade className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-xs uppercase tracking-[0.15em] text-mute">
            <span className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {t.hero.available}
            </span>
            <span>{t.hero.location}</span>
          </div>
        </div>

        <div className="relative md:col-span-5">
          <div
            data-block
            aria-hidden
            className="absolute -right-5 -top-10 h-[115%] w-[70%] bg-accent md:-right-10"
          />
          <div
            data-portrait
            className="relative aspect-[4/5] w-full overflow-hidden bg-ink-2 [clip-path:inset(0%_0%_0%_0%)]"
          >
            <div data-portrait-inner className="absolute inset-0">
              {site.photo ? (
                // eslint-disable-next-line @next/next/no-img-element -- optional user photo, static asset
                <img
                  src={site.photo}
                  alt="Raphael Ornellas"
                  className="h-full w-full object-cover grayscale contrast-125"
                />
              ) : (
                <Monogram />
              )}
            </div>
            <svg
              data-lines
              aria-hidden
              viewBox="0 0 400 500"
              className="pointer-events-none absolute inset-0 h-full w-full"
              fill="none"
              stroke="#f2efe9"
              strokeOpacity="0.55"
              strokeWidth="1"
            >
              <polygon data-line points="60,110 330,60 260,420 40,330" />
              <polygon data-line points="120,40 380,250 150,470" />
              <polyline data-line points="0,260 200,180 400,300" />
              <circle data-line cx="300" cy="140" r="46" stroke="#ff4f0f" strokeOpacity="1" />
            </svg>
            <div className="absolute bottom-0 left-0 right-0 flex justify-between p-4 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/60">
              <span>27.59° S · 48.54° W</span>
              <span>Since 2017</span>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => scrollToTarget("#services")}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-mute md:flex"
        aria-label={t.hero.scroll}
      >
        <span className="flex h-10 w-6 justify-center rounded-full border border-accent pt-2">
          <span className="h-2 w-0.5 animate-bounce rounded-full bg-accent motion-reduce:animate-none" />
        </span>
        {t.hero.scroll}
      </button>
    </section>
  );
}

function Monogram() {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_30%_20%,#262626_0%,#0f0f0f_60%)]">
      <div className="absolute inset-0 bg-[linear-gradient(#ffffff08_1px,transparent_1px),linear-gradient(90deg,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px]" />
      <span data-mono className="font-display text-outline relative text-[11rem] leading-none md:text-[clamp(7rem,13vw,14rem)]">
        R
      </span>
      <span data-mono className="font-display text-outline-accent relative text-[11rem] leading-none md:text-[clamp(7rem,13vw,14rem)]">
        O
      </span>
    </div>
  );
}
