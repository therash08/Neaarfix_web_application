import { AUTH_TRANSLATIONS } from "../translations/authentication";
import { BOOKING_TRANSLATIONS } from "../translations/booking";
import { COMMON_TRANSLATIONS } from "../translations/common";
import { DASHBOARD_TRANSLATIONS } from "../translations/dashboard";
import { ERROR_TRANSLATIONS } from "../translations/errors";
import { LANDING_TRANSLATIONS } from "../translations/landing";
import { LOCATION_TRANSLATIONS } from "../translations/locations";
import { NAVIGATION_TRANSLATIONS } from "../translations/navigation";
import { SERVICES_TRANSLATIONS } from "../translations/services";
import { VALIDATION_TRANSLATIONS } from "../translations/validation";

export const TRANSLATION_MODULES = {
  common: COMMON_TRANSLATIONS,
  navigation: NAVIGATION_TRANSLATIONS,
  services: SERVICES_TRANSLATIONS,
  auth: AUTH_TRANSLATIONS,
  booking: BOOKING_TRANSLATIONS,
  dashboard: DASHBOARD_TRANSLATIONS,
  validation: VALIDATION_TRANSLATIONS,
  errors: ERROR_TRANSLATIONS,
  locations: LOCATION_TRANSLATIONS,
  landing: LANDING_TRANSLATIONS,
} as const;

type Modules = typeof TRANSLATION_MODULES;

export type TranslationKey = {
  [NS in keyof Modules]: `${NS & string}.${keyof Modules[NS] & string}`;
}[keyof Modules];

function buildFlatDictionary(lang: "en" | "bn"): Record<TranslationKey, string> {
  const result: Record<string, string> = {};
  for (const [namespace, entries] of Object.entries(TRANSLATION_MODULES)) {
    for (const [key, pair] of Object.entries(entries)) {
      result[`${namespace}.${key}`] = pair[lang];
    }
  }
  return result as Record<TranslationKey, string>;
}

export const EN_DICTIONARY: Readonly<Record<TranslationKey, string>> =
  buildFlatDictionary("en");
