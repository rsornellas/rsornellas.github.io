export type Lang = "pt" | "en";

export type CaseCategory = "fintech" | "ecommerce" | "platform";

export interface Stat {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  highlight?: boolean;
}

export interface Job {
  company: string;
  role: string;
  period: string;
  blurb: string;
  highlights: string[];
  stack: string[];
}

export interface CaseStudy {
  id: string;
  category: CaseCategory;
  company: string;
  year: string;
  title: string;
  metric: string;
  metricLabel: string;
  problem: string;
  solution: string;
  result: string;
  stack: string[];
}

export interface LabProject {
  name: string;
  tag: string;
  description: string;
  metric: string;
  href?: string;
  stack: string[];
}

export interface Service {
  icon: string;
  title: string;
  text: string;
}

export interface Content {
  meta: { title: string; description: string };
  nav: { about: string; work: string; experience: string; lab: string; contact: string };
  preloader: string;
  hero: {
    hello: string;
    role: string;
    tagline: string;
    location: string;
    ctaCv: string;
    ctaWork: string;
    scroll: string;
    available: string;
  };
  services: { kicker: string; title: string; subtitle: string; items: Service[] };
  manifesto: { kicker: string; text: string };
  stats: { kicker: string; title: string; items: Stat[] };
  experience: { kicker: string; title: string; hint: string; jobs: Job[] };
  cases: {
    kicker: string;
    title: string;
    subtitle: string;
    filters: Record<"all" | CaseCategory, string>;
    labels: { problem: string; solution: string; result: string; open: string; close: string };
    items: CaseStudy[];
  };
  lab: { kicker: string; title: string; subtitle: string; private: string; items: LabProject[] };
  ai: { kicker: string; title: string; text: string; tools: string[] };
  contact: { kicker: string; title: string[]; text: string; email: string; cv: string; footer: string };
}
