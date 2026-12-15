import type { TranslationPair } from "../types";

export const VALIDATION_TRANSLATIONS = {
  requiredField: {
    en: "This field is required.",
    bn: "এই তথ্যটি প্রয়োজন।",
  },
  invalidEmail: {
    en: "Please enter a valid email address.",
    bn: "সঠিক ইমেইল ঠিকানা লিখুন।",
  },
  invalidPhone: {
    en: "Please enter a valid phone number.",
    bn: "সঠিক ফোন নম্বর লিখুন।",
  },
  passwordsDoNotMatch: {
    en: "Passwords do not match.",
    bn: "পাসওয়ার্ড দুটি মিলছে না।",
  },
  invalidCredentials: {
    en: "Invalid email or password.",
    bn: "ইমেইল অথবা পাসওয়ার্ড সঠিক নয়।",
  },
  passwordTooShort: {
    en: "Password must be at least 8 characters.",
    bn: "পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।",
  },
  changesSaved: {
    en: "Changes saved successfully.",
    bn: "পরিবর্তন সফলভাবে সংরক্ষিত হয়েছে।",
  },
} as const satisfies Record<string, TranslationPair>;
