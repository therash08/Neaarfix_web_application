import type { LanguageMode } from "./types";

export const DEFAULT_LANGUAGE_MODE: LanguageMode = "en";
export const SUPPORTED_LANGUAGE_MODES: readonly LanguageMode[] = [
  "en",
  "bn",
] as const;

export const LANGUAGE_STORAGE_KEY = "nearfix-lang-mode";
export const LEGACY_LANGUAGE_STORAGE_KEY = "nearfix-lang";
export const LANGUAGE_COOKIE_NAME = "nearfix-lang-mode";
export const LANGUAGE_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365; // 1 year

export function isValidLanguageMode(value: unknown): value is LanguageMode {
  return value === "en" || value === "bn";
}

/**
 * Safely migrates legacy or invalid stored language preferences to the
 * two-language system ('en' | 'bn'):
 * - 'en' -> 'en'
 * - 'bn' -> 'bn'
 * - 'both' | 'mixed' | missing | invalid -> 'en'
 */
export function normalizeStoredLanguageMode(value: unknown): LanguageMode {
  if (value === "bn") return "bn";
  return "en";
}

/**
 * Minimal inline script injected into <head> to apply and migrate persisted
 * language preferences before first paint without flashing or clearing unrelated storage.
 */
export const LANGUAGE_INIT_SCRIPT = `(function(){try{var k='${LANGUAGE_STORAGE_KEY}';var lk='${LEGACY_LANGUAGE_STORAGE_KEY}';var raw='';var c=document.cookie.match(/(?:^|; )${LANGUAGE_COOKIE_NAME}=([^;]+)/);if(c&&c[1])raw=decodeURIComponent(c[1]);if(!raw)raw=localStorage.getItem(k)||localStorage.getItem(lk)||'';var m=(raw==='bn')?'bn':'en';if(raw==='both'||raw==='mixed'||(raw&&raw!=='en'&&raw!=='bn')){localStorage.setItem(k,m);localStorage.setItem(lk,m);document.cookie='${LANGUAGE_COOKIE_NAME}='+m+'; path=/; max-age=${LANGUAGE_COOKIE_MAX_AGE_SECONDS}; SameSite=Lax';}var r=document.documentElement;r.dataset.langMode=m;r.lang=m;}catch(e){}})();`;
