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
 * Resolves a translation key for single-string contexts (placeholders, aria-labels, titles).
 * In `both` mode, returns English as the primary concise string unless `joinInBoth` is set.
 */
export function translateKey(
  key: TranslationKey,
  mode: LanguageMode,
  options?: { joinInBoth?: boolean; separator?: string },
): string {
  const en = EN_DICTIONARY[key];
  const bn = BN_DICTIONARY[key];
  if (mode === "bn") return bn;
  if (mode === "both" && options?.joinInBoth && en !== bn) {
    return `${en}${options.separator ?? " / "}${bn}`;
  }
  return en;
}
