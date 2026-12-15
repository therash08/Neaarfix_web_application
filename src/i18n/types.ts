export type LanguageMode = "en" | "bn";
export type ResolvedLocale = "en" | "bn";

export interface TranslationPair {
  readonly en: string;
  readonly bn: string;
}

export type TranslationGroup = Record<string, TranslationPair>;
