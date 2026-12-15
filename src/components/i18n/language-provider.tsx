"use client";

import * as React from "react";
import {
  DEFAULT_LANGUAGE_MODE,
  getTranslationPair,
  LANGUAGE_COOKIE_MAX_AGE_SECONDS,
  LANGUAGE_COOKIE_NAME,
  LANGUAGE_STORAGE_KEY,
  LEGACY_LANGUAGE_STORAGE_KEY,
  normalizeStoredLanguageMode,
  translateKey,
  type LanguageMode,
  type ResolvedLocale,
  type TranslationKey,
  type TranslationPair,
} from "@/i18n";

export type Locale = ResolvedLocale;
export type { LanguageMode };
export { LANGUAGE_STORAGE_KEY };

interface LanguageContextValue {
  /** Active display language: 'en' (default) | 'bn' */
  mode: LanguageMode;
  /** Resolved active locale ('en' | 'bn') */
  locale: Locale;
  isBangla: boolean;
  isEnglish: boolean;
  mounted: boolean;
  /** Switch between 'en' and 'bn' without reloading or resetting form/session state */
  setMode: (next: LanguageMode | string) => void;
  /** Backward-compatible alias for setMode */
  setLocale: (next: Locale | LanguageMode | string) => void;
  /** Toggle cleanly between English and Bengali */
  toggleLocale: () => void;
  /** Returns localized string for a typed translation key */
  t: (
    key: TranslationKey,
    options?: { joinInBoth?: boolean; separator?: string },
  ) => string;
  /** Returns full { en, bn } pair for a typed translation key */
  tPair: (key: TranslationKey) => TranslationPair;
  /** Returns bn when mode === 'bn', otherwise en */
  pick: <T,>(en: T, bn: T) => T;
}

const LanguageContext = React.createContext<LanguageContextValue | null>(null);

function readCookieLanguage(): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(
    new RegExp(`(?:^|; )${LANGUAGE_COOKIE_NAME}=([^;]+)`),
  );
  return match?.[1] ? decodeURIComponent(match[1]) : null;
}

function persistLanguagePreference(mode: LanguageMode) {
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, mode);
    window.localStorage.setItem(LEGACY_LANGUAGE_STORAGE_KEY, mode);
  } catch {
    // Storage unavailable
  }

  try {
    document.cookie = `${LANGUAGE_COOKIE_NAME}=${encodeURIComponent(mode)}; path=/; max-age=${LANGUAGE_COOKIE_MAX_AGE_SECONDS}; SameSite=Lax`;
  } catch {
    // Cookie write blocked
  }
}

function applyLanguageAttributes(mode: LanguageMode) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.dataset.langMode = mode;
  root.lang = mode;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Default is 'en' for fresh sessions — matches SSR output to prevent hydration mismatches
  const [mode, setModeState] = React.useState<LanguageMode>(
    DEFAULT_LANGUAGE_MODE,
  );
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    let rawPreference: string | null = readCookieLanguage();

    if (!rawPreference) {
      try {
        rawPreference =
          window.localStorage.getItem(LANGUAGE_STORAGE_KEY) ??
          window.localStorage.getItem(LEGACY_LANGUAGE_STORAGE_KEY);
      } catch {
        rawPreference = null;
      }
    }

    // Safely migrates 'both', 'mixed', missing, or invalid values to 'en'
    const resolved = normalizeStoredLanguageMode(rawPreference);

    setModeState(resolved);
    applyLanguageAttributes(resolved);
    persistLanguagePreference(resolved);
    setMounted(true);
  }, []);

  const setMode = React.useCallback((next: LanguageMode | string) => {
    const validated = normalizeStoredLanguageMode(next);
    setModeState(validated);
    applyLanguageAttributes(validated);
    persistLanguagePreference(validated);
  }, []);

  const setLocale = React.useCallback(
    (next: Locale | LanguageMode | string) => {
      setMode(next);
    },
    [setMode],
  );

  const toggleLocale = React.useCallback(() => {
    setMode(mode === "bn" ? "en" : "bn");
  }, [mode, setMode]);

  const locale: Locale = mode;

  const pick = React.useCallback(
    <T,>(en: T, bn: T): T => (mode === "bn" ? bn : en),
    [mode],
  );

  const t = React.useCallback(
    (
      key: TranslationKey,
      options?: { joinInBoth?: boolean; separator?: string },
    ) => translateKey(key, mode, options),
    [mode],
  );

  const tPair = React.useCallback(
    (key: TranslationKey) => getTranslationPair(key),
    [],
  );

  const value = React.useMemo<LanguageContextValue>(
    () => ({
      mode,
      locale,
      isBangla: mode === "bn",
      isEnglish: mode === "en",
      mounted,
      setMode,
      setLocale,
      toggleLocale,
      t,
      tPair,
      pick,
    }),
    [mode, locale, mounted, setMode, setLocale, toggleLocale, t, tPair, pick],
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
