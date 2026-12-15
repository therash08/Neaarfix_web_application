"use client";

import * as React from "react";
import {
  DEFAULT_LANGUAGE_MODE,
  getTranslationPair,
  isValidLanguageMode,
  LANGUAGE_COOKIE_MAX_AGE_SECONDS,
  LANGUAGE_COOKIE_NAME,
  LANGUAGE_STORAGE_KEY,
  LEGACY_LANGUAGE_STORAGE_KEY,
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
  /** Active display mode: 'both' (default) | 'en' | 'bn' */
  mode: LanguageMode;
  /** Primary resolved locale ('bn' in Bengali-only mode, 'en' in English or Both mode) */
  locale: Locale;
  isBangla: boolean;
  isEnglish: boolean;
  isBoth: boolean;
  mounted: boolean;
  /** Switch between 'en' | 'bn' | 'both' without reloading or remounting forms */
  setMode: (next: LanguageMode) => void;
  /** Backward-compatible setter for legacy 2-mode callers */
  setLocale: (next: Locale | LanguageMode) => void;
  /** Cycles or toggles cleanly */
  toggleLocale: () => void;
  /** Returns localized string for a typed translation key */
  t: (
    key: TranslationKey,
    options?: { joinInBoth?: boolean; separator?: string },
  ) => string;
  /** Returns full { en, bn } pair for a typed translation key */
  tPair: (key: TranslationKey) => TranslationPair;
  /** Returns bn when mode === 'bn', otherwise en (backward-compatible helper) */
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
    // Keep legacy key synced for older components that read it directly
    window.localStorage.setItem(
      LEGACY_LANGUAGE_STORAGE_KEY,
      mode === "bn" ? "bn" : "en",
    );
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
  root.lang = mode === "bn" ? "bn" : "en";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Default is 'both' for fresh sessions — matches SSR output to prevent hydration mismatches
  const [mode, setModeState] = React.useState<LanguageMode>(
    DEFAULT_LANGUAGE_MODE,
  );
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    let resolved: LanguageMode = DEFAULT_LANGUAGE_MODE;

    const fromCookie = readCookieLanguage();
    if (isValidLanguageMode(fromCookie)) {
      resolved = fromCookie;
    } else {
      try {
        const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
        if (isValidLanguageMode(stored)) {
          resolved = stored;
        }
      } catch {
        // Fallback to default 'both'
      }
    }

    setModeState(resolved);
    applyLanguageAttributes(resolved);
    persistLanguagePreference(resolved);
    setMounted(true);
  }, []);

  const setMode = React.useCallback((next: LanguageMode) => {
    const validated: LanguageMode = isValidLanguageMode(next)
      ? next
      : DEFAULT_LANGUAGE_MODE;
    setModeState(validated);
    applyLanguageAttributes(validated);
    persistLanguagePreference(validated);
  }, []);

  const setLocale = React.useCallback(
    (next: Locale | LanguageMode) => {
      setMode(next);
    },
    [setMode],
  );

  const toggleLocale = React.useCallback(() => {
    setMode(mode === "both" ? "en" : mode === "en" ? "bn" : "both");
  }, [mode, setMode]);

  const locale: Locale = mode === "bn" ? "bn" : "en";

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
      isBoth: mode === "both",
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
