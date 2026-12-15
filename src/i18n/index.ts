import { BN_DICTIONARY } from "./dictionaries/bn";
import { EN_DICTIONARY, type TranslationKey } from "./dictionaries/en";
import type { LanguageMode, TranslationPair } from "./types";

export { EN_DICTIONARY, BN_DICTIONARY };
export type { TranslationKey };
export * from "./config";
export * from "./types";

export const ALL_TRANSLATION_KEYS = Object.keys(
  EN_DICTIONARY,
) as TranslationKey[];

export function getTranslationPair(key: TranslationKey): TranslationPair {
  return {
    en: EN_DICTIONARY[key],
    bn: BN_DICTIONARY[key],
  };
}

/**
 * Resolves a translation key cleanly to the single active language ('en' or 'bn').
 */
export function translateKey(
  key: TranslationKey,
  mode: LanguageMode,
  _options?: { joinInBoth?: boolean; separator?: string },
): string {
  void _options;
  return mode === "bn" ? BN_DICTIONARY[key] : EN_DICTIONARY[key];
}
