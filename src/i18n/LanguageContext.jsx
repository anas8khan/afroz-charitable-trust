import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import HI from "./hi";

// EN / हिंदी switcher. English text is the key: t("Our Work") returns the Hindi entry from hi.js when
// Hindi is selected, and falls back to English for anything not yet translated.
const STORAGE_KEY = "act-lang";

const norm = (s) => s.replace(/\s+/g, " ").trim();

function initialLang() {
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (fromUrl === "hi" || fromUrl === "en") return fromUrl;
  try {
    return localStorage.getItem(STORAGE_KEY) === "hi" ? "hi" : "en";
  } catch {
    return "en";
  }
}

const LanguageContext = createContext({ lang: "en", setLang: () => {}, t: (s) => s });

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage blocked */
    }
  }, [lang]);

  const t = useCallback((s) => (lang === "hi" ? HI[norm(s)] ?? s : s), [lang]);
  const value = useMemo(() => ({ lang, setLang, t }), [lang, t]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);
export const useT = () => useContext(LanguageContext).t;
