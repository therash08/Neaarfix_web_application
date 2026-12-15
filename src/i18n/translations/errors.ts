import type { TranslationPair } from "../types";

export const ERROR_TRANSLATIONS = {
  somethingWentWrong: {
    en: "Something went wrong.",
    bn: "কিছু একটা সমস্যা হয়েছে।",
  },
  pleaseTryAgain: {
    en: "Please try again.",
    bn: "আবার চেষ্টা করুন।",
  },
  networkError: {
    en: "Unable to connect right now. Please check your internet connection.",
    bn: "এই মুহূর্তে সংযোগ করা যাচ্ছে না। অনুগ্রহ করে ইন্টারনেট সংযোগ পরীক্ষা করুন।",
  },
  notFoundTitle: {
    en: "Page Not Found",
    bn: "পৃষ্ঠাটি পাওয়া যায়নি",
  },
  notFoundDescription: {
    en: "The page you are looking for may have been moved or does not exist.",
    bn: "আপনি যে পৃষ্ঠাটি খুঁজছেন তা সরানো হয়েছে বা বিদ্যমান নেই।",
  },
  unauthorizedTitle: {
    en: "Access Restricted",
    bn: "প্রবেশাধিকার সীমিত",
  },
  unauthorizedDescription: {
    en: "Please sign in with an authorized account to continue.",
    bn: "এগিয়ে যেতে অনুমোদিত অ্যাকাউন্ট দিয়ে লগইন করুন।",
  },
  returnHome: {
    en: "Return to Home",
    bn: "হোমে ফিরে যান",
  },
} as const satisfies Record<string, TranslationPair>;
