"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Content, Lang } from "@/content/types";
import { pt } from "@/content/pt";
import { en } from "@/content/en";

const dictionaries: Record<Lang, Content> = { pt, en };
const STORAGE_KEY = "ro-lang";

interface AppState {
  lang: Lang;
  t: Content;
  setLang: (l: Lang) => void;
  ready: boolean;
  setReady: (r: boolean) => void;
}

const AppContext = createContext<AppState | null>(null);

export function Providers({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("pt");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    const initial: Lang =
      stored === "pt" || stored === "en" ? stored : navigator.language.toLowerCase().startsWith("pt") ? "pt" : "en";
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from browser-only APIs
    setLangState(initial);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.title = dictionaries[lang].meta.title;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    window.localStorage.setItem(STORAGE_KEY, l);
    setLangState(l);
  }, []);

  const value = useMemo(
    () => ({ lang, t: dictionaries[lang], setLang, ready, setReady }),
    [lang, setLang, ready],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <Providers>");
  return ctx;
}
