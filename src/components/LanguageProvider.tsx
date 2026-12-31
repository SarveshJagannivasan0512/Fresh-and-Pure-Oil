"use client";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import type { Lang } from "@/data/shop";

interface LanguageContextValue {
  lang: Lang;
  t: (english: string, tamil: string) => string;
  toggle: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({ lang: "en", t: (english) => english, toggle: () => {} });

export const useLanguage = () => useContext(LanguageContext);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  // Remember the visitor's choice on their device.
  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "ta") setLang("ta");
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggle = () => {
    const next: Lang = lang === "en" ? "ta" : "en";
    setLang(next);
    try {
      localStorage.setItem("lang", next);
    } catch {}
  };
  const t = (english: string, tamil: string) => (lang === "ta" ? tamil : english);

  return <LanguageContext.Provider value={{ lang, t, toggle }}>{children}</LanguageContext.Provider>;
}
