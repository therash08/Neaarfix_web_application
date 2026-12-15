import type { LanguageMode } from "./types";

export const DEFAULT_LANGUAGE_MODE: LanguageMode = "both";
export const SUPPORTED_LANGUAGE_MODES: readonly LanguageMode[] = [
  "both",
  "en",
  "bn",
] as const;

export const LANGUAGE_STORAGE_KEY = "nearfix-lang-mode";
export const LEGACY_LANGUAGE_STORAGE_KEY = "nearfix-lang";
export const LANGUAGE_COOKIE_NAME = "nearfix-lang-mode";
export const LANGUAGE_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365; // 1 year

export function isValidLanguageMode(value: unknown): value is LanguageMode {
  return value === "en" || value === "bn" || value === "both";
}

export function normalizeStoredLanguageMode(value: unknown): LanguageMode {
  if (isValidLanguageMode(value)) return value;
  return DEFAULT_LANGUAGE_MODE;
}

/**
 * Minimal inline script injected into <head> to apply the persisted language mode
 * attribute before first paint, preventing visual language flashing on refresh.
 */
export const LANGUAGE_INIT_SCRIPT = `(function(){try{var k='${LANGUAGE_STORAGE_KEY}';var m='';var c=document.cookie.match(/(?:^|; )nearfix-lang-mode=([^;]+)/);if(c&&c[1])m=decodeURIComponent(c[1]);if(!m)m=localStorage.getItem(k)||'';if(m!=='en'&&m!=='bn'&&m!=='both')m='${DEFAULT_LANGUAGE_MODE}';var r=document.documentElement;r.dataset.langMode=m;r.lang=(m==='bn')?'bn':'en';}catch(e){}})();`;
