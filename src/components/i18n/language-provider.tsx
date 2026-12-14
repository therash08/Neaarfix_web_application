"use client";

import * as React from "react";

export type Locale = "en" | "bn";

export const LANGUAGE_STORAGE_KEY = "nearfix-lang";

interface LanguageContextValue {
  locale: Locale;
  isBangla: boolean;
  mounted: boolean;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  pick: <T,>(en: T, bn: T) => T;
}

const LanguageContext = React.createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = React.useState<Locale>("en");
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    let initial: Locale = "en";
    try {
      const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (stored === "en" || stored === "bn") {
        initial = stored;
      }
    } catch {
      // Storage unavailable
    }
    setLocaleState(initial);
    document.documentElement.lang = initial;
    setMounted(true);
  }, []);

  const setLocale = React.useCallback((next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    } catch {
      // Ignore restricted storage errors
    }
  }, []);

  const toggleLocale = React.useCallback(() => {
    setLocale(locale === "en" ? "bn" : "en");
  }, [locale, setLocale]);

  const pick = React.useCallback(
    <T,>(en: T, bn: T): T => (locale === "bn" ? bn : en),
    [locale],
  );

  const value = React.useMemo<LanguageContextValue>(
    () => ({
      locale,
      isBangla: locale === "bn",
      mounted,
      setLocale,
      toggleLocale,
      pick,
    }),
    [locale, mounted, setLocale, toggleLocale, pick],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = React.useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
