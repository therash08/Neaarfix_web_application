import type { TranslationPair } from "../types";

export const LOCATION_TRANSLATIONS = {
  sylhetCity: { en: "Sylhet City", bn: "সিলেট সিটি" },
  sylhet: { en: "Sylhet", bn: "সিলেট" },
  zindabazar: { en: "Zindabazar", bn: "জিন্দাবাজার" },
  ambarkhana: { en: "Ambarkhana", bn: "আম্বরখানা" },
  uposhohor: { en: "Uposhohor", bn: "উপশহর" },
  subidbazar: { en: "Subidbazar", bn: "সুবিদবাজার" },
  mirabazar: { en: "Mirabazar", bn: "মিরাবাজার" },
  shibganj: { en: "Shibganj", bn: "শিবগঞ্জ" },
  tilagor: { en: "Tilagor", bn: "টিলাগড়" },
  pathantula: { en: "Pathantula", bn: "পাঠানটুলা" },
  akhalia: { en: "Akhalia", bn: "আখালিয়া" },
  allSylhetAreas: {
    en: "All Sylhet sample neighborhoods",
    bn: "সিলেটের সকল নমুনা এলাকা",
  },
} as const satisfies Record<string, TranslationPair>;
