"use client";

import { Providers, useApp } from "./Providers";
import { SmoothScroll } from "./SmoothScroll";
import { Preloader } from "./Preloader";
import { Cursor } from "./Cursor";
import { Nav } from "./Nav";
import { Hero } from "./Hero";
import { Services } from "./Services";
import { Marquee } from "./Marquee";
import { Manifesto } from "./Manifesto";
import { Stats } from "./Stats";
import { Experience } from "./Experience";
import { Cases } from "./Cases";
import { Lab } from "./Lab";
import { AiWorkflow } from "./AiWorkflow";
import { Contact } from "./Contact";

function Main() {
  const { lang } = useApp();
  // remount on language change so SplitText/ScrollTrigger rebuild with the new text
  return (
    <main key={lang}>
      <Hero />
      <Services />
      <Marquee />
      <Manifesto />
      <Stats />
      <Experience />
      <Cases />
      <Lab />
      <AiWorkflow />
      <Contact />
    </main>
  );
}

export function Site() {
  return (
    <Providers>
      <SmoothScroll />
      <Preloader />
      <Cursor />
      <Nav />
      <Main />
      <div className="grain" aria-hidden />
    </Providers>
  );
}
