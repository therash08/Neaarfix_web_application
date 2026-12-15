import { TRANSLATION_MODULES, type TranslationKey } from "./en";

function buildFlatBnDictionary(): Record<TranslationKey, string> {
  const result: Record<string, string> = {};
  for (const [namespace, entries] of Object.entries(TRANSLATION_MODULES)) {
    for (const [key, pair] of Object.entries(entries)) {
      result[`${namespace}.${key}`] = pair.bn;
    }
  }
  return result as Record<TranslationKey, string>;
}

export const BN_DICTIONARY: Readonly<Record<TranslationKey, string>> =
  buildFlatBnDictionary();
