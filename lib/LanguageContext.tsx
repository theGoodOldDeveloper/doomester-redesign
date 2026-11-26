"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

export type Lang = "hu" | "en";

const STORAGE_KEY = "doomester-lang";

const pageMeta: Record<Lang, { title: string; description: string }> = {
  hu: {
    title: "DOOMester - Digitális Okos Otthon Mester",
    description: "Home Assistant rendszerek telepítése, konfigurálása és felügyelete Gyöngyös és környékén",
  },
  en: {
    title: "DOOMester - Digital Smart Home Master",
    description: "Installation, configuration and monitoring of Home Assistant systems in Gyöngyös and the surrounding area",
  },
};

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "hu",
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("hu");

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "hu" || stored === "en") setLangState(stored);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    const { title, description } = pageMeta[lang];
    const apply = () => {
      if (document.title !== title) document.title = title;
      const meta = document.querySelector('meta[name="description"]');
      if (meta && meta.getAttribute("content") !== description) {
        meta.setAttribute("content", description);
      }
    };
    apply();
    // Next re-applies its static metadata after hydration; keep ours on top.
    const observer = new MutationObserver(apply);
    observer.observe(document.head, { subtree: true, childList: true, characterData: true, attributes: true });
    return () => observer.disconnect();
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {}
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
