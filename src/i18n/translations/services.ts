import type { TranslationPair } from "../types";

export const SERVICES_TRANSLATIONS = {
  // Canonical Category Pairs
  acRepairTitle: {
    en: "AC Servicing & Repair",
    bn: "এসি সার্ভিসিং ও মেরামত",
  },
  acRepairDesc: {
    en: "Basic and master AC servicing, cooling diagnosis, and clean split AC installation.",
    bn: "বেসিক ও মাস্টার এসি সার্ভিসিং, কুলিং সমস্যা নির্ণয় এবং স্প্লিট এসি স্থাপন।",
  },
  electricalTitle: {
    en: "Electrical Services",
    bn: "বৈদ্যুতিক সেবা",
  },
  electricalDesc: {
    en: "Switch and socket repairs, ceiling fan and light fitting, and safe switchboard inspection.",
    bn: "সুইচ ও সকেট মেরামত, সিলিং ফ্যান ও লাইট স্থাপন এবং নিরাপদ সুইচবোর্ড পরিদর্শন।",
  },
  plumbingTitle: {
    en: "Plumbing Services",
    bn: "প্লাম্বিং সেবা",
  },
  plumbingDesc: {
    en: "Water tap repairs, minor pipe leaks, drain clearing, and bathroom fixture servicing.",
    bn: "পানির ট্যাপ মেরামত, পাইপের লিক ঠিক করা, ড্রেন পরিষ্কার ও বাথরুম ফিটিংস সেবা।",
  },
  homeCleaningTitle: {
    en: "Home Cleaning",
    bn: "বাসাবাড়ি পরিষ্কার",
  },
  homeCleaningDesc: {
    en: "Practical bathroom cleaning, kitchen degreasing, and custom full-home cleaning quotes.",
    bn: "বাথরুম পরিষ্কার, রান্নাঘর পরিষ্কার এবং সম্পূর্ণ বাসাবাড়ি পরিষ্কারের কোটেশন।",
  },
  applianceRepairTitle: {
    en: "Appliance Repair",
    bn: "অ্যাপ্লায়েন্স মেরামত",
  },
  applianceRepairDesc: {
    en: "At-home diagnosis for refrigerators, washing machines, water geysers, and microwaves.",
    bn: "ফ্রিজ, ওয়াশিং মেশিন, গিজার ও মাইক্রোওয়েভ ওভেন বাসায় এসে পরীক্ষা ও মেরামত।",
  },
  paintingTitle: {
    en: "Painting Services",
    bn: "রং করার সেবা",
  },
  paintingDesc: {
    en: "Targeted wall paint touch-ups, damp-patch prep, and room repainting quotes.",
    bn: "দেয়ালের রং টাচ-আপ, স্যাঁতসেঁতে অংশ প্রস্তুত এবং রুম রং করার কোটেশন।",
  },
  carpentryTitle: {
    en: "Carpentry Services",
    bn: "কাঠমিস্ত্রির সেবা",
  },
  carpentryDesc: {
    en: "Minor furniture repairs, door and cabinet hinges, locks, and shelf or curtain mounting.",
    bn: "আসবাবপত্র মেরামত, দরজা-ক্যাবিনেটের কব্জা ও লক ঠিক করা এবং শেলফ স্থাপন।",
  },
  pestControlTitle: {
    en: "Pest Control",
    bn: "পোকামাকড় দমন",
  },
  pestControlDesc: {
    en: "Low-odor kitchen gel treatments and full-home ant and cockroach prevention quotes.",
    bn: "রান্নাঘরে কম গন্ধযুক্ত জেল ট্রিটমেন্ট এবং তেলাপোকা ও পিঁপড়া দমন সেবা।",
  },

  // Canonical Specific Service Terms
  ceilingFanRepair: { en: "Ceiling Fan Repair", bn: "সিলিং ফ্যান মেরামত" },
  ceilingFanInstallation: {
    en: "Ceiling Fan Installation",
    bn: "সিলিং ফ্যান স্থাপন",
  },
  switchSocketRepair: {
    en: "Switch & Socket Repair",
    bn: "সুইচ ও সকেট মেরামত",
  },
  electricalWiring: { en: "Electrical Wiring", bn: "বৈদ্যুতিক তার সংযোগ" },
  waterPipeRepair: { en: "Water Pipe Repair", bn: "পানির পাইপ মেরামত" },
  waterTankCleaning: {
    en: "Water Tank Cleaning",
    bn: "পানির ট্যাংক পরিষ্কার",
  },
  bathroomCleaning: { en: "Bathroom Cleaning", bn: "বাথরুম পরিষ্কার" },
  kitchenCleaning: { en: "Kitchen Cleaning", bn: "রান্নাঘর পরিষ্কার" },
  kitchenSinkRepair: {
    en: "Kitchen Sink Repair",
    bn: "রান্নাঘরের সিঙ্ক মেরামত",
  },
  drainCleaning: { en: "Drain Cleaning", bn: "ড্রেন পরিষ্কার" },
  toiletCommodeRepair: {
    en: "Toilet & Commode Repair",
    bn: "টয়লেট ও কমোড মেরামত",
  },
  geyserRepair: { en: "Geyser Repair", bn: "গিজার মেরামত" },
  refrigeratorRepair: { en: "Refrigerator Repair", bn: "ফ্রিজ মেরামত" },
  washingMachineRepair: {
    en: "Washing Machine Repair",
    bn: "ওয়াশিং মেশিন মেরামত",
  },
  microwaveRepair: {
    en: "Microwave Oven Repair",
    bn: "মাইক্রোওয়েভ ওভেন মেরামত",
  },
  furnitureRepair: { en: "Furniture Repair", bn: "আসবাবপত্র মেরামত" },

  // Discovery, Search & Pricing UI
  sylhetServicesHeading: {
    en: "Home Services in Sylhet",
    bn: "সিলেটের হোম সেবাসমূহ",
  },
  searchPlaceholder: {
    en: "Search in English, বাংলা or Banglish (e.g. AC service, ফ্যান, pani mistiri)...",
    bn: "ইংরেজি, বাংলা বা বাংলিশে খুঁজুন (যেমন: এসি, ফ্যান, pani mistiri)...",
  },
  popularSearches: {
    en: "Try searching:",
    bn: "জনপ্রিয় অনুসন্ধান:",
  },
  partsExcludedShort: {
    en: "Parts excl.",
    bn: "পার্টস আলাদা",
  },
  noServicesFound: {
    en: "No services found.",
    bn: "কোনো সেবা পাওয়া যায়নি।",
  },
  noServicesHint: {
    en: "Try another keyword in English, Bengali, or Banglish, or reset your filters.",
    bn: "ইংরেজি, বাংলা বা বাংলিশে অন্য শব্দ লিখে খুঁজুন অথবা ফিল্টার রিসেট করুন।",
  },
  resetFilters: {
    en: "Reset Filters",
    bn: "ফিল্টার রিসেট করুন",
  },
} as const satisfies Record<string, TranslationPair>;
