/* Provider and hook intentionally share this context module. */
/* eslint-disable react/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { translations, SUPPORTED_LANGS, detectBrowserLanguage } from "./translations.js";

const I18nContext = createContext(null);
const STORAGE_KEY = "vtg_lang";

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && translations[saved]) return saved;
    } catch { /* ignore */ }
    return detectBrowserLanguage();
  });

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch { /* ignore */ }
    document.documentElement.lang = lang === "la" ? "la" : lang;
  }, [lang]);

  const t = useMemo(() => {
    const dict = translations[lang] || translations.en;
    const fallback = translations.en;
    return (key, vars) => {
      let str = dict[key] ?? fallback[key] ?? key;
      if (vars) {
        for (const [k, v] of Object.entries(vars)) str = str.replaceAll(`{${k}}`, String(v));
      }
      return str;
    };
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t, languages: SUPPORTED_LANGS }), [lang, t]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
