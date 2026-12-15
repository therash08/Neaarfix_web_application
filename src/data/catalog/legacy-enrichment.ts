import type {
  RoomId,
  ServiceCategorySlug,
  ServiceFulfillmentState,
  ServicePricingMode,
  ServicePricingUnit,
  ServiceVariant,
} from "@/types/domain";

export interface LegacyEnrichment {
  secondaryCategories?: ServiceCategorySlug[];
  subcategorySlug: string;
  rooms: RoomId[];
  summaryBn: string;
  detailedDescriptionBn: string;
  pricingMode: ServicePricingMode;
  pricingUnit: ServicePricingUnit;
  fulfillmentState: ServiceFulfillmentState;
  requiresQualification?: boolean;
  safetyNoticeEn?: string;
  safetyNoticeBn?: string;
  searchAliases: string[];
  includedBn: string[];
  notIncludedBn: string[];
  preparationStepsBn: string[];
  variants: ServiceVariant[];
}

/**
 * Enriches the 20 preserved legacy services (keeping every original ID, slug,
 * primary category, and starter demonstration BDT price 100% untouched!) with
 * Phase 05 subcategories, multi-category cross-links, rooms, Bengali copy, and variants.
 */
export const LEGACY_SERVICE_ENRICHMENTS: Record<string, LegacyEnrichment> = {
  "ac-basic-servicing": {
    subcategorySlug: "ac-cleaning",
    rooms: ["bedroom", "living-room"],
    summaryBn: "স্প্লিট বা উইন্ডো এসির ইনডোর ফিল্টার ধোয়া, কয়েল পরিষ্কার, ড্রেন চেক ও বাতাস প্রবাহ যাচাই।",
    detailedDescriptionBn: "মৌসুমের মাঝামাঝি নিয়মিত রক্ষণাবেক্ষণের জন্য আদর্শ। ইনডোর ফিল্টার ধোয়া, লাউভার মোছা, ড্রেন লাইন চেক ও কুলিং আউটপুট পরীক্ষা অন্তর্ভুক্ত।",
    pricingMode: "FIXED",
    pricingUnit: "PER_UNIT",
    fulfillmentState: "AVAILABLE",
    searchAliases: ["ac basic", "ac wash", "ac filter", "এসি বেসিক সার্ভিসিং", "এসি ফিল্টার পরিষ্কার"],
    includedBn: [
      "ইনডোর মেশ ফিল্টার খোলা, ধোয়া ও শুকানো",
      "ইনডোর লাউভার ও ব্লোয়ারের বাইরের ধুলা পরিষ্কার",
      "কনডেনসেট ড্রেন ও বাতাস প্রবাহ যাচাই",
      "কুলিং তাপমাত্রা ও রিমোট রেসপন্স পরীক্ষা",
    ],
    notIncludedBn: [
      "হাই-প্রেশার ফোম ওয়াশ (এসি মাস্টার সার্ভিসিং বেছে নিন)",
      "গ্যাস রিফিল, লিক প্রেশার টেস্ট বা স্পেয়ার পার্টস",
      "পিসিবি বা ক্যাপাসিটর পরিবর্তন",
    ],
    preparationStepsBn: [
      "এসির রিমোট হাতের কাছে রাখুন এবং ইনডোর ইউনিটের নিচের জিনিস সরিয়ে রাখুন।",
      "ফিল্টার ধোয়ার জন্য কাছাকাছি বেসিন বা বাথরুমের ট্যাপ ব্যবহারের সুবিধা রাখুন।",
    ],
    variants: [
      { id: "svc-ac-basic-wash-var-1", slug: "split-ac-1-to-1-5-ton", name: "Split AC Basic Servicing (1–1.5 Ton)", nameBn: "স্প্লিট এসি বেসিক সার্ভিসিং (১–১.৫ টন)", description: "Standard indoor filter wash & airflow check.", descriptionBn: "ইনডোর ফিল্টার ওয়াশ ও কুলিং চেক।", durationMinutes: 45, pricingMode: "FIXED", pricingUnit: "PER_UNIT", priceBDT: 800, maxPriceBDT: 800 },
      { id: "svc-ac-basic-wash-var-2", slug: "split-ac-2-ton", name: "Split AC Basic Servicing (2 Ton)", nameBn: "স্প্লিট এসি বেসিক সার্ভিসিং (২ টন)", description: "Filter wash, coil dusting, and drain verification for 2-ton units.", descriptionBn: "২ টন স্প্লিট এসির ফিল্টার ও ড্রেন সার্ভিসিং।", durationMinutes: 50, pricingMode: "FIXED", pricingUnit: "PER_UNIT", priceBDT: 800, maxPriceBDT: 800 },
      { id: "svc-ac-basic-wash-var-3", slug: "window-ac-basic", name: "Window AC Filter & Dust Servicing", nameBn: "উইন্ডো এসি বেসিক সার্ভিসিং", description: "Front grill & filter wash with cooling check.", descriptionBn: "উইন্ডো এসির ফিল্টার ধোয়া ও কুলিং পরীক্ষা।", durationMinutes: 45, pricingMode: "FIXED", pricingUnit: "PER_UNIT", priceBDT: 800, maxPriceBDT: 800 },
    ],
  },
  "split-ac-master-service": {
    subcategorySlug: "ac-cleaning",
    rooms: ["bedroom", "living-room"],
    summaryBn: "ওয়াটারপ্রুফ জ্যাকেটসহ ইনডোর ও আউটডোর কয়েল ডিপ জেট ওয়াশ, ড্রেন ফ্লাশ ও কুলিং পরীক্ষা।",
    detailedDescriptionBn: "সিলেটের আর্দ্র আবহাওয়া ও ধুলাবালির জন্য বিশেষায়িত ডিপ এসি সার্ভিসিং। ওয়াটারপ্রুফ জ্যাকেট লাগিয়ে ইনডোর ও আউটডোর কয়েল ধোয়া এবং বন্ধ ড্রেন পাইপ ফ্লাশ করা হয়।",
    pricingMode: "FIXED",
    pricingUnit: "PER_UNIT",
    fulfillmentState: "AVAILABLE",
    searchAliases: ["ac master", "ac deep cleaning", "ac jet wash", "এসি মাস্টার সার্ভিসিং", "এসি ডিপ ক্লিনিং"],
    includedBn: [
      "ইনডোর ফিল্টার খুলে ডিটারজেন্ট ওয়াশ ও শুকানো",
      "ওয়াটারপ্রুফ জ্যাকেটসহ কয়েল জেট/ফোম ওয়াশ",
      "আউটডোর কনডেন্সার ফিন ওয়াশ (নিরাপদ প্রবেশযোগ্য হলে)",
      "ড্রেইন পাইপ ফ্লাশ ও কারেন্ট/কুলিং পরীক্ষা",
    ],
    notIncludedBn: [
      "গ্যাস রিফিল বা নাইট্রোজেন প্রেশার টেস্ট",
      "ক্যাপাসিটর, সেন্সর, মোটর বা পিসিবি বদল",
      "অপ্রবেশযোগ্য উঁচু স্থানে রশি বা স্ক্যাফোল্ডিং কাজ",
    ],
    preparationStepsBn: [
      "ওয়াশ পাম্পের জন্য কাছাকাছি পানির ট্যাপ ও পাওয়ার সকেট নিশ্চিত করুন।",
      "ইনডোর এসির নিচে থাকা ইলেকট্রনিক্স, বিছানা বা পর্দা সরিয়ে রাখুন।",
    ],
    variants: [
      { id: "svc-ac-master-wash-var-1", slug: "split-master-1-to-2-ton", name: "Split AC Master Jet Wash (1–2 Ton)", nameBn: "স্প্লিট এসি মাস্টার জেট ওয়াশ (১–২ টন)", description: "Deep indoor & outdoor coil wash with catch jacket.", descriptionBn: "ওয়াটারপ্রুফ জ্যাকেটসহ সম্পূর্ণ ইনডোর ও আউটডোর ওয়াশ।", durationMinutes: 75, pricingMode: "FIXED", pricingUnit: "PER_UNIT", priceBDT: 1200, maxPriceBDT: 1200 },
      { id: "svc-ac-master-wash-var-2", slug: "ac-deep-drain-flush", name: "AC Master Wash + Heavy Drain Flush", nameBn: "মাস্টার ওয়াশ ও হেভি ড্রেন ফ্লাশ", description: "Extra focus on dripping indoor units and clogged drain lines.", descriptionBn: "পানি পড়া ও জাম ড্রেন পাইপ ফ্লাশসহ ডিপ ওয়াশ।", durationMinutes: 85, pricingMode: "FIXED", pricingUnit: "PER_UNIT", priceBDT: 1200, maxPriceBDT: 1200 },
    ],
  },
  "ac-cooling-fault-diagnosis": {
    subcategorySlug: "ac-inspection",
    rooms: ["bedroom", "living-room"],
    summaryBn: "এসি ঠান্ডা না হওয়া, কম্প্রেসার ট্রিপ করা, পানি পড়া বা এরর কোডের প্রযুক্তিগত সমস্যা নির্ণয়।",
    detailedDescriptionBn: "এসি চালু থাকলেও ঠান্ডা না হলে, হঠাৎ বন্ধ হয়ে গেলে বা এরর কোড দেখালে অ্যাম্পিয়ার, ক্যাপাসিটর ও সেন্সর পরীক্ষা করে স্পষ্ট মেরামত কোটেশন দেওয়া হয়।",
    pricingMode: "INSPECTION",
    pricingUnit: "PER_UNIT",
    fulfillmentState: "AVAILABLE",
    searchAliases: ["ac cooling", "ac thanda hoy na", "ac general inspection", "এসি ঠান্ডা হয় না", "এসি সমস্যা নির্ণয়"],
    includedBn: [
      "কম্প্রেসার অ্যাম্পিয়ার ও ক্যাপাসিটর পরীক্ষা",
      "গ্যাস প্রেশার যাচাই (সার্ভিস ভালভ প্রবেশযোগ্য হলে)",
      "ইনডোর সেন্সর, সুইং মোটর ও এরর কোড ডায়াগনসিস",
      "কাজ শুরুর আগে লিখিত মেরামত কোটেশন",
    ],
    notIncludedBn: [
      "সম্পূর্ণ কয়েল জেট ওয়াশ",
      "ক্যাপাসিটর, পিসিবি, কপার পাইপ বা গ্যাস রিফিল",
      "এসি খোলা বা নতুন জায়গায় লাগানো",
    ],
    preparationStepsBn: [
      "এসির রিমোট ও কোনো এরর কোড দেখালে তা নোট করে রাখুন।",
      "বাসার মেইন ডিবি বোর্ডে এসির ব্রেকারের অবস্থান জানিয়ে রাখুন।",
    ],
    variants: [
      { id: "svc-ac-cooling-check-var-1", slug: "ac-cooling-check", name: "AC Cooling & Fault Diagnosis", nameBn: "এসি কুলিং ও ত্রুটি নির্ণয়", description: "Full diagnostic visit for weak cooling or error lights.", descriptionBn: "কম ঠান্ডা হওয়া বা এরর কোড পরীক্ষা।", durationMinutes: 45, pricingMode: "INSPECTION", pricingUnit: "PER_UNIT", priceBDT: 500, maxPriceBDT: 500 },
      { id: "svc-ac-cooling-check-var-2", slug: "ac-general-inspection", name: "AC General Pre-Season Inspection", nameBn: "এসি সাধারণ পরিদর্শন", description: "Seasonal health check before summer heavy use.", descriptionBn: "গরমের আগে এসির সামগ্রিক স্বাস্থ্য পরীক্ষা।", durationMinutes: 40, pricingMode: "INSPECTION", pricingUnit: "PER_UNIT", priceBDT: 500, maxPriceBDT: 500 },
    ],
  },
  "ac-installation": {
    subcategorySlug: "ac-installation",
    rooms: ["bedroom", "living-room"],
    summaryBn: "ইনডোর প্লেট মাউন্টিং, আউটডোর ব্র্যাকেট ফিটিং, কপার পাইপ ফ্লেয়ারিং, লিক চেক ও টেস্ট রান।",
    detailedDescriptionBn: "সিলেটের বাসাবাড়ি ও ফ্ল্যাটের জন্য নিখুঁত লেভেলে স্প্লিট এসি স্থাপন—ইনডোর ব্র্যাকেট, স্ট্যান্ডার্ড ওয়াল হোল, আউটডোর স্থাপন ও কুলিং টেস্টসহ।",
    pricingMode: "STARTING_FROM",
    pricingUnit: "PER_UNIT",
    fulfillmentState: "AVAILABLE",
    requiresQualification: true,
    searchAliases: ["split ac installation", "ac install", "এসি ইনস্টলেশন", "এসি লাগানো"],
    includedBn: [
      "স্পিরিট লেভেলে ইনডোর প্লেট ও ইউনিট স্থাপন",
      "বারান্দা বা নিরাপদ স্থানে আউটডোর ইউনিট বসানো",
      "কপার পাইপ ফ্লেয়ারিং, ড্রেন সংযোগ ও লিক পরীক্ষা",
      "পাওয়ার ও কুলিং টেস্ট রান",
    ],
    notIncludedBn: [
      "অতিরিক্ত কপার পাইপ, ফোম, ক্যাবল বা আউটডোর অ্যাঙ্গেল",
      "কনক্রিট বিম কাটা বা ভারী রাজমিস্ত্রি কাজ",
      "উঁচু ভবনের বাইরে রশি ঝুলিয়ে কাজ",
    ],
    preparationStepsBn: [
      "ইনডোর ইউনিটের দেয়াল ও ডেডিকেটেড এসি পাওয়ার পয়েন্ট নিশ্চিত করুন।",
      "এসির সাথে থাকা কপার পাইপের দৈর্ঘ্য আউটডোর স্থান পর্যন্ত পৌঁছায় কি না দেখুন।",
    ],
    variants: [
      { id: "svc-ac-installation-var-1", slug: "split-ac-1-to-1-5-ton-install", name: "Split AC Installation (1–1.5 Ton)", nameBn: "স্প্লিট এসি স্থাপন (১–১.৫ টন)", description: "Standard wall mounting and commissioning.", descriptionBn: "১–১.৫ টন স্প্লিট এসি স্থাপন ও টেস্ট।", durationMinutes: 135, pricingMode: "STARTING_FROM", pricingUnit: "PER_UNIT", priceBDT: 1800, maxPriceBDT: 2200 },
      { id: "svc-ac-installation-var-2", slug: "split-ac-2-ton-install", name: "Split AC Installation (2 Ton)", nameBn: "স্প্লিট এসি স্থাপন (২ টন)", description: "Heavy-bracket mounting and flare commissioning for 2-ton units.", descriptionBn: "২ টন স্প্লিট এসি স্থাপন ও কুলিং টেস্ট।", durationMinutes: 165, pricingMode: "STARTING_FROM", pricingUnit: "PER_UNIT", priceBDT: 2200, maxPriceBDT: 2500 },
    ],
  },
  "switch-socket-repair": {
    subcategorySlug: "switches-sockets",
    rooms: ["bedroom", "living-room", "kitchen", "dining-room", "entire-home"],
    summaryBn: "ঢিলা বা স্পার্ক করা সুইচ, ৩-পিন সকেট, মাল্টিপ্লাগ পয়েন্ট এবং মডিউলার সুইচবোর্ড মেরামত ও বদল।",
    detailedDescriptionBn: "নষ্ট লাইট সুইচ, ঢিলা সকেট, গরম হয়ে যাওয়া পাওয়ার আউটলেট বা ফাটা সুইচবোর্ড প্লেটের নিরাপদ মেরামত ও পরিবর্তন।",
    pricingMode: "STARTING_FROM",
    pricingUnit: "PER_ITEM",
    fulfillmentState: "AVAILABLE",
    requiresQualification: true,
    searchAliases: ["switch installation", "switch replacement", "socket installation", "socket replacement", "switch noshto", "সুইচ নষ্ট", "সকেট মেরামত"],
    includedBn: [
      "সার্কিট বিচ্ছিন্ন করে নিরাপদ টার্মিনাল পরীক্ষা",
      "১–২টি স্ট্যান্ডার্ড সুইচ বা সকেট মেরামত/বদল",
      "ভোল্টেজ ও পোলারিটি টেস্ট",
    ],
    notIncludedBn: [
      "নতুন সুইচ, সকেট বা গ্যাং বক্সের দাম",
      "সম্পূর্ণ রুম ওয়্যারিং বা দেয়াল কাটা",
    ],
    preparationStepsBn: [
      "নির্দিষ্ট ব্র্যান্ডের সুইচ চাইলে আগে থেকে কিনে রাখুন বা টেকনিশিয়ানের সাথে দাম নিশ্চিত করুন।",
      "বাসার সার্কিট ব্রেকার বোর্ড খোলা রাখুন।",
    ],
    variants: [
      { id: "svc-elec-switch-socket-var-1", slug: "switch-install-replace", name: "Switch Installation / Replacement", nameBn: "সুইচ স্থাপন ও পরিবর্তন", description: "Fix or replace 1–2 wall lighting switches.", descriptionBn: "১–২টি ওয়াল সুইচ মেরামত বা বদল।", durationMinutes: 30, pricingMode: "STARTING_FROM", pricingUnit: "PER_ITEM", priceBDT: 250, maxPriceBDT: 350 },
      { id: "svc-elec-switch-socket-var-2", slug: "socket-install-replace", name: "3-Pin Power Socket Installation / Replacement", nameBn: "৩-পিন পাওয়ার সকেট স্থাপন ও বদল", description: "Install or swap heavy 13A/16A appliance sockets.", descriptionBn: "ফ্রিজ, ওভেন বা সাধারণ ৩-পিন সকেট স্থাপন ও বদল।", durationMinutes: 35, pricingMode: "STARTING_FROM", pricingUnit: "PER_ITEM", priceBDT: 250, maxPriceBDT: 350 },
    ],
  },
  "light-installation": {
    subcategorySlug: "lighting-fixtures",
    rooms: ["bedroom", "living-room", "kitchen", "dining-room", "bathroom", "balcony"],
    summaryBn: "এলইডি টিউব লাইট, ওয়াল লাইট, প্যানেল লাইট ও হোল্ডার স্থাপন এবং নষ্ট ড্রাইভার পরিবর্তন।",
    detailedDescriptionBn: "বাসাবাড়ির জন্য পরিচ্ছন্ন ও নিখুঁত লেভেলে এলইডি টিউব লাইট, সিলিং প্যানেল, বারান্দার লাইট ও বাল্ব হোল্ডার স্থাপন।",
    pricingMode: "STARTING_FROM",
    pricingUnit: "PER_UNIT",
    fulfillmentState: "AVAILABLE",
    searchAliases: ["tube light", "led light", "light jole na", "লাইট লাগানো", "টিউব লাইট"],
    includedBn: [
      "১–২টি স্ট্যান্ডার্ড এলইডি বা টিউব লাইট স্থাপন ও সংযোগ",
      "সুইচ ও ইনসুলেশন নিরাপত্তা পরীক্ষা",
      "ড্রিলিংয়ের হালকা ধুলা পরিষ্কার",
    ],
    notIncludedBn: [
      "ভারী ঝাড়বাতি বা জিপসাম সিলিং কাটা",
      "লাইট, বাল্ব বা নতুন তারের দাম",
    ],
    preparationStepsBn: [
      "নতুন লাইট ও স্ক্রু বক্স হাতের কাছে প্রস্তুত রাখুন।",
      "কাজের নিচের আসবাব সামান্য সরিয়ে রাখুন।",
    ],
    variants: [
      { id: "svc-elec-light-install-var-1", slug: "tube-led-light", name: "Tube Light & LED Batten Installation", nameBn: "টিউব লাইট ও এলইডি লাইট স্থাপন", description: "Mount and wire 1–2 standard LED or tube lights.", descriptionBn: "১–২টি টিউব বা এলইডি লাইট লাগানো।", durationMinutes: 30, pricingMode: "STARTING_FROM", pricingUnit: "PER_UNIT", priceBDT: 250, maxPriceBDT: 350 },
      { id: "svc-elec-light-install-var-2", slug: "ceiling-panel-holder", name: "Ceiling Panel Light & Holder Replacement", nameBn: "সিলিং প্যানেল লাইট ও হোল্ডার বদল", description: "Swap burnt LED drivers, ceiling panels, or lamp holders.", descriptionBn: "সিলিং প্যানেল লাইট বা বাল্ব হোল্ডার পরিবর্তন।", durationMinutes: 35, pricingMode: "STARTING_FROM", pricingUnit: "PER_UNIT", priceBDT: 250, maxPriceBDT: 350 },
    ],
  },
  "ceiling-fan-light-fixture-installation": {
    secondaryCategories: ["fan-services"],
    subcategorySlug: "lighting-fixtures",
    rooms: ["bedroom", "living-room", "dining-room"],
    summaryBn: "সিলিং ফ্যান স্থাপন, রেগুলেটর সংযোগ, ব্লেড ব্যালেন্স এবং নিরাপদ স্পিড টেস্ট।",
    detailedDescriptionBn: "সিলেটের বাসাবাড়িতে নতুন সিলিং ফ্যান অ্যাসেম্বলি, হুক পরীক্ষা, ডাউনরড ফিটিং, সুইচবোর্ডে রেগুলেটর সংযোগ ও কাঁপুনি-মুক্ত চলাচল নিশ্চিত করা।",
    pricingMode: "STARTING_FROM",
    pricingUnit: "PER_UNIT",
    fulfillmentState: "AVAILABLE",
    searchAliases: ["ceiling fan installation", "fan install", "সিলিং ফ্যান লাগানো", "ফ্যান ইনস্টলেশন"],
    includedBn: [
      "ফ্যানের ব্লেড সংযোগ, ক্যানোপি ফিটিং ও সিলিং হুকে স্থাপন",
      "বিদ্যমান সুইচবোর্ডে রেগুলেটর সংযোগ",
      "স্পিড ও ব্যালেন্স পরীক্ষা",
    ],
    notIncludedBn: [
      "ছাদের হুক ওয়েল্ডিং বা ফলস সিলিং কাটা",
      "ফ্যান, রেগুলেটর বা ক্যাপাসিটরের দাম",
    ],
    preparationStepsBn: [
      "নতুন ফ্যানের বক্স, ব্লেড ও বোল্ট কিট প্রস্তুত রাখুন।",
      "সিলিং ১০ ফুটের বেশি উঁচু হলে বুকিং নোটে জানিয়ে রাখুন।",
    ],
    variants: [
      { id: "svc-elec-fan-light-var-1", slug: "standard-ceiling-fan-install", name: "Standard Ceiling Fan Installation", nameBn: "স্ট্যান্ডার্ড সিলিং ফ্যান স্থাপন", description: "Assemble, mount, wire regulator, and balance test.", descriptionBn: "নতুন সিলিং ফ্যান জোড়া দিয়ে স্থাপন ও রেগুলেটর সংযোগ।", durationMinutes: 45, pricingMode: "STARTING_FROM", pricingUnit: "PER_UNIT", priceBDT: 350, maxPriceBDT: 500 },
      { id: "svc-elec-fan-light-var-2", slug: "remote-decorative-fan-install", name: "Remote / Decorative Ceiling Fan Installation", nameBn: "রিমোট বা ডেকোরেটিভ সিলিং ফ্যান স্থাপন", description: "Mount remote-receiver or light-kit ceiling fans.", descriptionBn: "রিমোট কন্ট্রোল বা লাইটযুক্ত সিলিং ফ্যান স্থাপন।", durationMinutes: 55, pricingMode: "STARTING_FROM", pricingUnit: "PER_UNIT", priceBDT: 400, maxPriceBDT: 500 },
    ],
  },
  "electrical-fault-diagnosis": {
    subcategorySlug: "electrical-inspection",
    rooms: ["entire-home", "living-room", "kitchen"],
    summaryBn: "বারবার ব্রেকার ট্রিপ করা, সুইচবোর্ড গরম হওয়া, আর্থিং ও সার্কিট ত্রুটি নিরাপদে নির্ণয়।",
    detailedDescriptionBn: "লাইট কাঁপা, সুইচবোর্ড গরম হওয়া বা স্বাভাবিক লোডে এমসিবি ট্রিপ করার কারণ ইনসুলেটেড মিটারে পরীক্ষা করে নিরাপদ সমাধান দেওয়া হয়।",
    pricingMode: "STARTING_FROM",
    pricingUnit: "PER_VISIT",
    fulfillmentState: "AVAILABLE",
    requiresQualification: true,
    searchAliases: ["electrical fault", "switchboard", "mcb trip", "বৈদ্যুতিক সমস্যা", "সুইচবোর্ড চেকআপ"],
    includedBn: [
      "আক্রান্ত লাইনে ভোল্টেজ, কন্টিনিউটি ও লোড পরীক্ষা",
      "ডিবি বোর্ডের ব্রেকার টার্মিনাল টাইট করা",
      "আর্থিং ও নিরাপত্তা ট্রিপ যাচাই",
      "পার্টস প্রয়োজন হলে স্পষ্ট কোটেশন",
    ],
    notIncludedBn: [
      "সম্পূর্ণ বাসার কনসিলড ওয়্যারিং",
      "বিদ্যুৎ অফিসের মেইন মিটার বা খুঁটির কাজ",
      "নতুন ব্রেকার, সুইচ বা ভারী তারের দাম",
    ],
    preparationStepsBn: [
      "বাসার মেইন ডিস্ট্রিবিউশন বোর্ডের সামনে খোলা রাখুন।",
      "কোন যন্ত্র বা রুম চালু করলে ব্রেকার পড়ে তা জানিয়ে রাখুন।",
    ],
    variants: [
      { id: "svc-elec-inspection-var-1", slug: "switchboard-fault-trace", name: "Switchboard & Circuit Fault Diagnosis", nameBn: "সুইচবোর্ড ও সার্কিট ত্রুটি নির্ণয়", description: "Trace short circuits, flickering lights, or warm boards.", descriptionBn: "শর্ট সার্কিট, লাইট কাঁপা বা গরম বোর্ডের ত্রুটি নির্ণয়।", durationMinutes: 50, pricingMode: "STARTING_FROM", pricingUnit: "PER_VISIT", priceBDT: 350, maxPriceBDT: 600 },
    ],
  },
  "technician-general-inspection": {
    secondaryCategories: ["handyman"],
    subcategorySlug: "electrical-inspection",
    rooms: ["entire-home"],
    summaryBn: "যেকোনো বৈদ্যুতিক, প্লাম্বিং বা বাসার সমস্যা সরেজমিনে দেখে লিখিত কাজের কোটেশন নেওয়ার ভিজিট।",
    detailedDescriptionBn: "আপনার বাসার সমস্যায় কী মেরামত বা পার্টস লাগবে তা নিশ্চিত না হলে ৳৩০০ পরিদর্শন ভিজিট বুক করুন। টেকনিশিয়ান পরীক্ষা করে স্পষ্ট কোটেশন দেবেন।",
    pricingMode: "INSPECTION",
    pricingUnit: "PER_VISIT",
    fulfillmentState: "AVAILABLE",
    searchAliases: ["electrical inspection", "plumbing inspection", "general inspection", "টেকনিশিয়ান পরিদর্শন"],
    includedBn: [
      "সরেজমিনে সমস্যার মিটার ও টুলভিত্তিক পরীক্ষা",
      "মূল কারণ ও মেরামতের উপায় স্পষ্ট ব্যাখ্যা",
      "কাজ শুরুর আগে মজুরি ও উপকরণের লিখিত ধারণা",
    ],
    notIncludedBn: [
      "পরিদর্শনের বাইরে সরাসরি মেরামত বা ইনস্টলেশন",
      "যন্ত্রাংশ বা ফিটিংস",
    ],
    preparationStepsBn: [
      "সমস্যার সংক্ষিপ্ত বিবরণ নোটে লিখুন যাতে সঠিক টেকনিশিয়ান পাঠানো যায়।",
      "আক্রান্ত রুম বা সুইচবোর্ডে প্রবেশের ব্যবস্থা রাখুন।",
    ],
    variants: [
      { id: "svc-tech-inspection-var-1", slug: "general-on-site-inspection", name: "Standard On-Site Technician Inspection", nameBn: "স্ট্যান্ডার্ড টেকনিশিয়ান পরিদর্শন", description: "Diagnostic visit with itemized labor & parts quote.", descriptionBn: "সরেজমিনে ত্রুটি পরীক্ষা ও লিখিত কোটেশন।", durationMinutes: 30, pricingMode: "INSPECTION", pricingUnit: "PER_VISIT", priceBDT: 300, maxPriceBDT: 300 },
    ],
  },
  "sink-faucet-leak-repair": {
    secondaryCategories: ["kitchen", "bathroom"],
    subcategorySlug: "taps-valves",
    rooms: ["kitchen", "bathroom"],
    summaryBn: "ফোঁটা ফোঁটা পানি পড়া ট্যাপ ঠিক করা, ওয়াশার/কার্টিজ বদল এবং ঢিলা কল শক্ত করা।",
    detailedDescriptionBn: "রান্নাঘর ও বাথরুমের নষ্ট কল, শক্ত হয়ে যাওয়া মিক্সার হ্যান্ডেল ও ট্যাপের স্পিন্ডল লিকেজ মেরামত করে পূর্ণ চাপে পরীক্ষা করা হয়।",
    pricingMode: "STARTING_FROM",
    pricingUnit: "PER_ITEM",
    fulfillmentState: "AVAILABLE",
    searchAliases: ["water tap", "tap repair", "faucet", "kol noshto", "পানির কল", "ট্যাপ মেরামত"],
    includedBn: [
      "লোকাল ভালভ বন্ধ করে ট্যাপ খোলা ও পরীক্ষা",
      "ওয়াশার, অ্যারিয়েটর বা কার্টিজ পরিবর্তন মজুরি",
      "টেফলন টেপ সিলিং ও পানির চাপে লিক পরীক্ষা",
    ],
    notIncludedBn: [
      "দেয়ালের টাইলস ভাঙা বা কনসিলড পাইপ খোঁড়া",
      "নতুন কল, মিক্সার বা কার্টিজের দাম",
    ],
    preparationStepsBn: [
      "সিঙ্কের আশপাশ থেকে বাসনপত্র সরিয়ে রাখুন।",
      "আগে থেকে নতুন কল কেনা থাকলে হাতের কাছে রাখুন।",
    ],
    variants: [
      { id: "svc-plumb-leak-var-1", slug: "tap-washer-repair", name: "Dripping Water Tap Repair", nameBn: "পানি পড়া ট্যাপ মেরামত", description: "Replace washers, spindles, or cartridges on leaking taps.", descriptionBn: "ওয়াশার বা স্পিন্ডল বদলে ট্যাপের পানি পড়া বন্ধ।", durationMinutes: 35, pricingMode: "STARTING_FROM", pricingUnit: "PER_ITEM", priceBDT: 350, maxPriceBDT: 500 },
      { id: "svc-plumb-leak-var-2", slug: "tap-replacement", name: "New Tap Installation / Replacement", nameBn: "নতুন ট্যাপ স্থাপন ও পরিবর্তন", description: "Remove old bib cock or pillar tap and fit a new one.", descriptionBn: "পুরোনো কল খুলে নতুন ট্যাপ সিলসহ লাগানো।", durationMinutes: 40, pricingMode: "STARTING_FROM", pricingUnit: "PER_ITEM", priceBDT: 350, maxPriceBDT: 500 },
    ],
  },
  "minor-pipe-leak-repair": {
    secondaryCategories: ["kitchen", "bathroom"],
    subcategorySlug: "plumbing-inspection",
    rooms: ["kitchen", "bathroom", "balcony"],
    summaryBn: "সিঙ্কের নিচের উন্মুক্ত পাইপ জয়েন্ট, অ্যাঙ্গেল ভালভ, ফ্লেক্সিবল হোস এবং পিভিসি কাপলিং লিক মেরামত।",
    detailedDescriptionBn: "রান্নাঘরের ক্যাবিনেট ভেজা বা বেসিনের নিচে ফোঁটা ফোঁটা পানি পড়া বন্ধ করতে উন্মুক্ত পাইপ সংযোগ পরিষ্কারভাবে সিল ও পরীক্ষা করা হয়।",
    pricingMode: "STARTING_FROM",
    pricingUnit: "PER_VISIT",
    fulfillmentState: "AVAILABLE",
    searchAliases: ["pipe leak", "panir pipe", "পাইপ লিক", "পাইপ ফেটে গেছে", "পানি পড়ে"],
    includedBn: [
      "উন্মুক্ত পাইপ ও সিঙ্কের নিচে লিকেজের উৎস শনাক্তকরণ",
      "জয়েন্ট, হোস পাইপ বা অ্যাঙ্গেল ভালভ রিসিল বা বদল",
      "কাজ শেষে পূর্ণ প্রেশারে লিক পরীক্ষা",
    ],
    notIncludedBn: [
      "টাইলস ভেঙে দেয়ালের ভেতরের পাইপ বদল",
      "নতুন পিভিসি পাইপ, ভালভ বা হোসের দাম",
    ],
    preparationStepsBn: [
      "সিঙ্ক বা লিক হওয়া পাইপের নিচের জিনিসপত্র খালি করুন।",
      "একটি ছোট বালতি ও মোছার কাপড় কাছে রাখুন।",
    ],
    variants: [
      { id: "svc-plumb-pipe-leak-var-1", slug: "exposed-pipe-joint-leak", name: "Exposed Pipe & Under-Sink Leak Repair", nameBn: "উন্মুক্ত পাইপ ও সিঙ্কের নিচের লিক মেরামত", description: "Fix dripping couplings, angle stop valves, and flexible hoses.", descriptionBn: "অ্যাঙ্গেল ভালভ, হোস ও পাইপ জয়েন্টের লিক বন্ধ।", durationMinutes: 60, pricingMode: "STARTING_FROM", pricingUnit: "PER_VISIT", priceBDT: 500, maxPriceBDT: 1000 },
    ],
  },
  "drain-cleaning": {
    secondaryCategories: ["bathroom", "kitchen"],
    subcategorySlug: "drains-blockage",
    rooms: ["kitchen", "bathroom", "balcony"],
    summaryBn: "জাম হয়ে যাওয়া রান্নাঘরের সিঙ্ক, বাথরুমের ফ্লোর ড্রেন, বারান্দার ড্রেন এবং বর্জ্য পাইপ পরিষ্কার।",
    detailedDescriptionBn: "ম্যানুয়াল ড্রেন অগার ও ট্র্যাপ খুলে রান্নাঘরের সিঙ্ক, বেসিন ও বাথরুমের ফ্লোর ড্রেনের ব্লকেজ নিরাপদে পরিষ্কার করা হয়।",
    pricingMode: "STARTING_FROM",
    pricingUnit: "PER_UNIT",
    fulfillmentState: "AVAILABLE",
    searchAliases: ["drain blockage", "drain jam", "sink block", "floor drain", "ড্রেইন পরিষ্কার", "বাথরুমে পানি জমে"],
    includedBn: [
      "সিঙ্কের নিচের বটল ট্র্যাপ খুলে পরিষ্কার ও পুনঃসিলিং",
      "ম্যানুয়াল স্প্রিং অগারে বাথরুম বা কিচেন ড্রেন পরিষ্কার",
      "পানি ঢেলে প্রবাহ পরীক্ষা ও মেঝে ধোয়া",
    ],
    notIncludedBn: [
      "ভবনের মেইন সুয়ারেজ লাইন খোঁড়াখুঁড়ি",
      "নতুন বর্জ্য পাইপ বা ফ্লোর জালির দাম",
    ],
    preparationStepsBn: [
      "টেকনিশিয়ান আসার আগে কড়া অ্যাসিড ড্রেন ক্লিনার ঢালবেন না।",
      "ব্লক হওয়া সিঙ্কের নিচ খালি রাখুন।",
    ],
    variants: [
      { id: "svc-plumb-drain-clean-var-1", slug: "kitchen-sink-unblock", name: "Kitchen Sink & Trap Unblocking", nameBn: "রান্নাঘরের সিঙ্ক ও ট্র্যাপ পরিষ্কার", description: "Clear grease-clogged kitchen sink drains cleanly.", descriptionBn: "তেল-চর্বি জমে বন্ধ হওয়া রান্নাঘরের সিঙ্ক পরিষ্কার।", durationMinutes: 55, pricingMode: "STARTING_FROM", pricingUnit: "PER_UNIT", priceBDT: 500, maxPriceBDT: 1200 },
      { id: "svc-plumb-drain-clean-var-2", slug: "bathroom-floor-drain-clean", name: "Bathroom & Balcony Floor Drain Clearing", nameBn: "বাথরুম ও বারান্দার ফ্লোর ড্রেন পরিষ্কার", description: "Restore smooth drainage in bathroom floor traps.", descriptionBn: "বাথরুম ও বারান্দার জমে থাকা পানির ড্রেন খোলা।", durationMinutes: 60, pricingMode: "STARTING_FROM", pricingUnit: "PER_UNIT", priceBDT: 500, maxPriceBDT: 1500 },
    ],
  },
  "bathroom-fittings-flush-repair": {
    secondaryCategories: ["bathroom"],
    subcategorySlug: "taps-valves",
    rooms: ["bathroom"],
    summaryBn: "কমোডের ফ্লাশ মেরামত, পুশ শাওয়ার ও হ্যান্ড শাওয়ার স্থাপন এবং শাওয়ার মিক্সার সিলিং।",
    detailedDescriptionBn: "কমোড ফ্লাশ ট্যাংক থেকে পানি অপচয় বন্ধ করা এবং ঢিলা হ্যান্ড শাওয়ার, বিব কক ও মিক্সার ক্রোম-নিরাপদ টুলে মেরামত।",
    pricingMode: "STARTING_FROM",
    pricingUnit: "PER_ITEM",
    fulfillmentState: "AVAILABLE",
    searchAliases: ["bathroom fittings", "flush repair", "hand shower", "বাথরুম ফিটিংস", "ফ্লাশ মেরামত"],
    includedBn: [
      "কমোড ফ্লাশ ভালভ ও সিস্টার্ন মেরামত মজুরি",
      "পুশ শাওয়ার, হ্যান্ড শাওয়ার বা বিব কক ফিটিং",
      "লিক ও ফ্লাশ টেস্ট",
    ],
    notIncludedBn: [
      "দেয়ালের ভেতরের কনসিলড সিস্টার্ন ভাঙা",
      "নতুন ফ্লাশ কিট বা শাওয়ার সেটের দাম",
    ],
    preparationStepsBn: [
      "বাথরুমের মেঝে শুকনো ও বেসিনের আশপাশ খালি রাখুন।",
      "আগে থেকে কেনা শাওয়ার বা ফ্লাশ কিট হাতের কাছে রাখুন।",
    ],
    variants: [
      { id: "svc-plumb-bathroom-var-1", slug: "push-hand-shower-fit", name: "Push Shower, Hand Shower & Tap Fitting", nameBn: "পুশ শাওয়ার, হ্যান্ড শাওয়ার ও ট্যাপ ফিটিং", description: "Fit or replace 1–2 bathroom chrome fittings.", descriptionBn: "১–২টি বাথরুম শাওয়ার বা ট্যাপ ফিটিং।", durationMinutes: 45, pricingMode: "STARTING_FROM", pricingUnit: "PER_ITEM", priceBDT: 500, maxPriceBDT: 900 },
      { id: "svc-plumb-bathroom-var-2", slug: "commode-cistern-repair", name: "Commode Cistern & Flush Repair", nameBn: "কমোড সিস্টার্ন ও ফ্লাশ মেরামত", description: "Fix leaking or stuck toilet cistern mechanisms.", descriptionBn: "পানি পড়া বা আটকে যাওয়া কমোড ফ্লাশ মেরামত।", durationMinutes: 55, pricingMode: "STARTING_FROM", pricingUnit: "PER_ITEM", priceBDT: 500, maxPriceBDT: 900 },
    ],
  },
  "refrigerator-diagnosis": {
    secondaryCategories: ["refrigerator"],
    subcategorySlug: "home-comfort-appliances",
    rooms: ["kitchen", "dining-room"],
    summaryBn: "ফ্রিজ ঠান্ডা না হওয়া, অতিরিক্ত বরফ জমা, পানি পড়া, ডোর সিল বা কম্প্রেসার রিলে সমস্যা নির্ণয়।",
    detailedDescriptionBn: "সিঙ্গেল-ডোর, ডাবল-ডোর ও ইনভার্টার ফ্রিজের থার্মোস্ট্যাট, ডিফ্রস্ট হিটার, কম্প্রেসার রিলে ও ডোর গ্যাসকেট বাসায় গিয়ে পরীক্ষা।",
    pricingMode: "INSPECTION",
    pricingUnit: "PER_UNIT",
    fulfillmentState: "AVAILABLE",
    searchAliases: ["fridge cooling", "fridge thanda hoy na", "fridge noshto", "refrigerator inspection", "ফ্রিজ ঠান্ডা হয় না", "ফ্রিজ নষ্ট"],
    includedBn: [
      "থার্মোস্ট্যাট, ডিফ্রস্ট সার্কিট ও রিলে পরীক্ষা",
      "কম্প্রেসার কারেন্ট ও কুলিং কয়েল পরিদর্শন",
      "দরজার রাবার ও ড্রেন ট্রে চেক",
      "কাজ শুরুর আগে লিখিত মেরামত কোটেশন",
    ],
    notIncludedBn: [
      "নতুন কম্প্রেসার, রিলে, থার্মোস্ট্যাট, গ্যাসকেট বা গ্যাস",
      "ওয়ার্কশপ পরিবহন (প্রয়োজন হলে)",
    ],
    preparationStepsBn: [
      "ফ্রিজের পেছনে কাজের জন্য একটু ফাঁকা জায়গা রাখুন।",
      "ডিপ ঠান্ডা হয়ে নিচের অংশ গরম থাকছে কি না জানিয়ে রাখুন।",
    ],
    variants: [
      { id: "svc-appliance-fridge-var-1", slug: "single-double-door-diag", name: "Single / Double-Door Fridge Cooling Diagnosis", nameBn: "সিঙ্গেল বা ডাবল-ডোর ফ্রিজ ডায়াগনসিস", description: "Home fault-finding for cooling, frost, or leak issues.", descriptionBn: "কুলিং কম, বরফ জমা বা পানি পড়ার সমস্যা নির্ণয়।", durationMinutes: 45, pricingMode: "INSPECTION", pricingUnit: "PER_UNIT", priceBDT: 400, maxPriceBDT: 500 },
      { id: "svc-appliance-fridge-var-2", slug: "inverter-fridge-diag", name: "Inverter & Side-by-Side Refrigerator Diagnosis", nameBn: "ইনভার্টার ফ্রিজ ডায়াগনসিস", description: "Sensor, PCB, and inverter compressor testing.", descriptionBn: "ইনভার্টার ফ্রিজের সেন্সর ও সার্কিট ডায়াগনসিস।", durationMinutes: 50, pricingMode: "INSPECTION", pricingUnit: "PER_UNIT", priceBDT: 450, maxPriceBDT: 500 },
    ],
  },
  "washing-machine-diagnostics": {
    secondaryCategories: ["washing-machine"],
    subcategorySlug: "garment-household-appliances",
    rooms: ["bathroom", "balcony", "kitchen"],
    summaryBn: "পানি নিষ্কাশন সমস্যা, স্পিন ভাইব্রেশন, ডোর লক বা এরর কোডের বাসায় গিয়ে ডায়াগনসিস।",
    detailedDescriptionBn: "ফ্রন্ট-লোড ও টপ-লোড অটোমেটিক ওয়াশিং মেশিনের এরর কোড, ইনলেট ফিল্টার ও ড্রেন ট্র্যাপ পরীক্ষা এবং স্পষ্ট মেরামত কোটেশন।",
    pricingMode: "INSPECTION",
    pricingUnit: "PER_UNIT",
    fulfillmentState: "AVAILABLE",
    searchAliases: ["washing machine inspection", "washer drainage", "ওয়াশিং মেশিন সমস্যা", "ওয়াশিং মেশিন ডায়াগনসিস"],
    includedBn: [
      "এরর কোড ডায়াগনসিস ও বৈদ্যুতিক পরীক্ষা",
      "ইনলেট ফিল্টার মেশ ও ড্রেন পাম্প ট্র্যাপ পরিষ্কার",
      "ডোর লক, স্পিন ব্যালেন্স ও লেভেলিং যাচাই",
      "পার্টস বদলের আগে লিখিত কোটেশন",
    ],
    notIncludedBn: [
      "নতুন ড্রেন পাম্প, ড্রাম বেয়ারিং, ভালভ বা পিসিবি",
      "ড্রাম খোলার জন্য ওয়ার্কশপ পরিবহন",
    ],
    preparationStepsBn: [
      "ড্রাম থেকে কাপড় সরিয়ে রাখুন এবং নিচে একটি তোয়ালে রাখুন।",
      "ডিসপ্লেতে কোনো এরর কোড দেখালে নোট করে রাখুন।",
    ],
    variants: [
      { id: "svc-appliance-washer-var-1", slug: "top-load-diag", name: "Top-Load / Semi-Auto Diagnosis", nameBn: "টপ-লোড / সেমি-অটো ডায়াগনসিস", description: "Inspect drainage, spin clutch, and inlet valve.", descriptionBn: "ড্রেনেজ, স্পিন ও ইনলেট ভালভ পরীক্ষা।", durationMinutes: 45, pricingMode: "INSPECTION", pricingUnit: "PER_UNIT", priceBDT: 400, maxPriceBDT: 550 },
      { id: "svc-appliance-washer-var-2", slug: "front-load-diag", name: "Front-Load Automatic Diagnosis", nameBn: "ফ্রন্ট-লোড অটোমেটিক ডায়াগনসিস", description: "Error code, door lock, pump trap, and shock absorber check.", descriptionBn: "এরর কোড, ডোর লক ও ড্রেন পাম্প পরীক্ষা।", durationMinutes: 55, pricingMode: "INSPECTION", pricingUnit: "PER_UNIT", priceBDT: 500, maxPriceBDT: 600 },
    ],
  },
  "geyser-microwave-service": {
    secondaryCategories: ["bathroom", "kitchen"],
    subcategorySlug: "ovens-cookers",
    rooms: ["bathroom", "kitchen"],
    summaryBn: "বাথরুম গিজারের হিটিং এলিমেন্ট ও থার্মোস্ট্যাট চেক এবং মাইক্রোওয়েভ ওভেন গরম না হওয়ার ডায়াগনসিস।",
    detailedDescriptionBn: "নিরাপদ আর্থ-লিকেজ পরীক্ষা, গিজারের হিটিং কয়েল ও প্রেশার ভালভ এবং মাইক্রোওয়েভের ফিউজ ও ডোর সুইচ সার্ভিসিং।",
    pricingMode: "STARTING_FROM",
    pricingUnit: "PER_UNIT",
    fulfillmentState: "AVAILABLE",
    requiresQualification: true,
    searchAliases: ["microwave repair", "microwave oven", "geyser servicing", "মাইক্রোওয়েভ মেরামত", "গিজার মেরামত"],
    includedBn: [
      "থার্মোস্ট্যাট, থার্মাল কাট-আউট ও হিটিং এলিমেন্ট পরীক্ষা",
      "গিজার প্রেশার ভালভ ও পাইপ জয়েন্ট চেক",
      "মাইক্রোওয়েভ ডোর ইন্টারলক, ফিউজ ও নিরাপত্তা যাচাই",
    ],
    notIncludedBn: [
      "মরিচা ধরা গিজার ট্যাংক ওয়েল্ডিং",
      "নতুন হিটিং এলিমেন্ট, থার্মোস্ট্যাট বা ম্যাগনেট্রনের দাম",
    ],
    preparationStepsBn: [
      "ভিজিটের অন্তত ৩০ মিনিট আগে গিজারের সুইচ বন্ধ রাখুন।",
      "মাইক্রোওয়েভের চারপাশ খালি রাখুন।",
    ],
    variants: [
      { id: "svc-appliance-geyser-var-1", slug: "microwave-oven-servicing", name: "Microwave Oven Servicing", nameBn: "মাইক্রোওয়েভ ওভেন সার্ভিসিং", description: "Diagnose no-heating, turntable, or touch panel issues.", descriptionBn: "খাবার গরম না হওয়া, প্লেট না ঘোরা বা বাটন সমস্যা নির্ণয়।", durationMinutes: 50, pricingMode: "STARTING_FROM", pricingUnit: "PER_UNIT", priceBDT: 500, maxPriceBDT: 900 },
      { id: "svc-appliance-geyser-var-2", slug: "water-geyser-servicing", name: "Water Geyser Heating & Safety Check", nameBn: "ওয়াটার গিজার হিটিং ও নিরাপত্তা চেক", description: "Check thermostat reset, element, and pressure valve.", descriptionBn: "গিজারের থার্মোস্ট্যাট, কয়েল ও সেফটি ভালভ পরীক্ষা।", durationMinutes: 55, pricingMode: "STARTING_FROM", pricingUnit: "PER_UNIT", priceBDT: 500, maxPriceBDT: 900 },
    ],
  },
  "bathroom-cleaning": {
    secondaryCategories: ["bathroom"],
    subcategorySlug: "room-specific-cleaning",
    rooms: ["bathroom"],
    summaryBn: "বাথরুমের দেয়াল ও মেঝের টাইলস ঘষা, কল ও গ্লাসের আয়রন দাগ দূর, বেসিন ও কমোড জীবাণুমুক্ত করা।",
    detailedDescriptionBn: "সিলেটের পানির আয়রন দাগ ও আর্দ্রতার কথা মাথায় রেখে একটি বাথরুমের টাইলস, গ্রাউট, আয়না, এক্সহস্ট কভার, ট্যাপ ও কমোড গভীরভাবে পরিষ্কার।",
    pricingMode: "STARTING_FROM",
    pricingUnit: "PER_ROOM",
    fulfillmentState: "AVAILABLE",
    searchAliases: ["bathroom deep cleaning", "washroom cleaning", "toilet cleaning", "bathroom porishkar", "বাথরুম পরিষ্কার", "ওয়াশরুম পরিষ্কার"],
    includedBn: [
      "দেয়াল টাইলস ও মেঝের গ্রাউট ভালোভাবে ঘষা",
      "ট্যাপ, শাওয়ার ও আয়নার পানির দাগ দূর করা",
      "বেসিন, কমোড ও ড্রেন কভার জীবাণুমুক্ত করা",
      "শুকনো মাইক্রোফাইবার কাপড়ে ফিনিশিং",
    ],
    notIncludedBn: [
      "স্থায়ী মরিচা বা অ্যাসিডে নষ্ট মার্বেল পুনরুদ্ধার",
      "প্লাম্বিং লিক মেরামত বা সিলিকন সিলিং",
    ],
    preparationStepsBn: [
      "ব্যক্তিগত প্রসাধনী, তোয়ালে ও লন্ড্রি ঝুড়ি বাথরুম থেকে সরিয়ে রাখুন।",
      "কাজের সময় পানির সরবরাহ নিশ্চিত রাখুন।",
    ],
    variants: [
      { id: "svc-clean-bathroom-var-1", slug: "single-bathroom-deep-clean", name: "1 Bathroom Deep Cleaning", nameBn: "১টি বাথরুম ডিপ ক্লিনিং", description: "Full tile, grout, fixture descaling & sanitization.", descriptionBn: "সম্পূর্ণ টাইলস, বেসিন, কমোড ও ফিটিংস গভীর পরিষ্কার।", durationMinutes: 60, pricingMode: "STARTING_FROM", pricingUnit: "PER_ROOM", priceBDT: 500, maxPriceBDT: 800 },
      { id: "svc-clean-bathroom-var-2", slug: "two-bathrooms-deep-clean", name: "2 Bathrooms Deep Cleaning", nameBn: "২টি বাথরুম ডিপ ক্লিনিং", description: "Combined deep scrubbing and fixture descaling for 2 bathrooms.", descriptionBn: "একই ভিজিটে ২টি বাথরুমের সম্পূর্ণ পরিষ্কার।", durationMinutes: 110, pricingMode: "STARTING_FROM", pricingUnit: "PER_ROOM", priceBDT: 950, maxPriceBDT: 1500 },
    ],
  },
  "kitchen-bathroom-deep-clean": {
    secondaryCategories: ["kitchen"],
    subcategorySlug: "room-specific-cleaning",
    rooms: ["kitchen"],
    summaryBn: "চুলার চারপাশ, কিচেন হুডের বাইরের তেলচিটে দূর, দেয়ালের টাইলস, ক্যাবিনেটের বাইরের অংশ ও সিঙ্ক পরিষ্কার।",
    detailedDescriptionBn: "দৈনন্দিন রান্নার তেল ও মশলার দাগ দূর করতে রান্নাঘরের টাইলস, কাউন্টারটপ, স্টেইনলেস সিঙ্ক, ক্যাবিনেটের বাইরে ও মেঝে গভীরভাবে পরিষ্কার।",
    pricingMode: "STARTING_FROM",
    pricingUnit: "PER_ROOM",
    fulfillmentState: "AVAILABLE",
    searchAliases: ["kitchen deep cleaning", "kitchen clean", "rannaghor porishkar", "রান্নাঘর পরিষ্কার", "কিচেন ক্লিনিং"],
    includedBn: [
      "চুলার আশপাশ, হুডের বাইরের অংশ ও টাইলসের তেলচিটে দূর",
      "ক্যাবিনেটের বাইরের অংশ ও সিঙ্কের দাগ পরিষ্কার",
      "কাউন্টারটপ ও জানালার জালি মোছা",
      "রান্নাঘরের মেঝে ঘষা ও শুকনো ফিনিশ",
    ],
    notIncludedBn: [
      "প্যান্ট্রি শেলফের ভেতর খালি করা ও গোছানো",
      "চিমনির ভেতরের মোটর খোলা",
      "পোকামাকড় দমন স্প্রে বা জেল",
    ],
    preparationStepsBn: [
      "কাউন্টারটপ থেকে বাসনপত্র ও মশলার বয়াম সরিয়ে রাখুন।",
      "কাজের সময় পানি ও বিদ্যুৎ সরবরাহ নিশ্চিত করুন।",
    ],
    variants: [
      { id: "svc-clean-kitchen-bath-var-1", slug: "standard-kitchen-deep-clean", name: "Standard Kitchen Deep Cleaning", nameBn: "স্ট্যান্ডার্ড কিচেন ডিপ ক্লিনিং", description: "Countertop, backsplash, sink, cabinet exteriors & floor.", descriptionBn: "কাউন্টারটপ, টাইলস, সিঙ্ক, ক্যাবিনেটের বাইরে ও মেঝে পরিষ্কার।", durationMinutes: 120, pricingMode: "STARTING_FROM", pricingUnit: "PER_ROOM", priceBDT: 800, maxPriceBDT: 1200 },
      { id: "svc-clean-kitchen-bath-var-2", slug: "heavy-grease-kitchen-clean", name: "Heavy-Grease Kitchen Degreasing", nameBn: "অতিরিক্ত তেলচিটে কিচেন ডিপ ক্লিনিং", description: "Intensive degreasing for high-use cooking walls & hood exterior.", descriptionBn: "অতিরিক্ত তেল ও মশলার দাগযুক্ত রান্নাঘরের গভীর পরিষ্কার।", durationMinutes: 150, pricingMode: "STARTING_FROM", pricingUnit: "PER_ROOM", priceBDT: 1200, maxPriceBDT: 1500 },
    ],
  },
  "full-apartment-refresh-clean": {
    subcategorySlug: "full-regular-cleaning",
    rooms: ["entire-home", "living-room", "bedroom", "dining-room", "kitchen", "bathroom", "balcony"],
    summaryBn: "সম্পূর্ণ ফ্ল্যাটের মেঝে, জানালার চ্যানেল, ফ্যানের ব্লেড, রান্নাঘর, বাথরুম ও বারান্দা পরিষ্কারের কাস্টম কোটেশন।",
    detailedDescriptionBn: "ফ্ল্যাটের আয়তন ও রুমের সংখ্যা অনুযায়ী স্পষ্ট ও লিখিত কোটেশনের মাধ্যমে দক্ষ টিম দ্বারা সম্পূর্ণ বাসাবাড়ি ডিপ ক্লিনিং।",
    pricingMode: "QUOTE_ONLY",
    pricingUnit: "CUSTOM_ASSESSMENT",
    fulfillmentState: "REQUEST_ONLY",
    searchAliases: ["full home cleaning", "full home deep cleaning", "basha porishkar", "ghor porishkar", "সম্পূর্ণ বাসা পরিষ্কার", "বাসা পরিষ্কার"],
    includedBn: [
      "প্রতিটি রুমের ফ্যান, ফিক্সচার ও দেয়ালের ঝুল পরিষ্কার",
      "জানালার গ্লাস ও স্লাইডিং চ্যানেল পরিষ্কার",
      "দরজার ফ্রেম, সুইচপ্লেট, মেঝে ও বারান্দা ধোয়া",
      "বাসার আয়তন অনুযায়ী উপযুক্ত টিম সমন্বয়",
    ],
    notIncludedBn: [
      "সোফা বা কার্পেট শ্যাম্পু ওয়াশ (আলাদা কোটেশন)",
      "ভারী আলমারি সরানো বা ব্যক্তিগত কার্টন গোছানো",
      "নির্মাণ-পরবর্তী সিমেন্ট তোলা (আলাদা কোটেশন)",
    ],
    preparationStepsBn: [
      "আপনার ফ্ল্যাটের আনুমানিক আয়তন ও রুম সংখ্যা অনুরোধে উল্লেখ করুন।",
      "মূল্যবান ও ভঙ্গুর জিনিসপত্র নিরাপদে সরিয়ে রাখুন।",
    ],
    variants: [
      { id: "svc-clean-apartment-var-1", slug: "2-3-bed-full-clean", name: "2–3 Bedroom Apartment Deep Clean", nameBn: "২–৩ বেডরুম ফ্ল্যাট ডিপ ক্লিনিং", description: "Custom quote for standard family apartments.", descriptionBn: "২–৩ বেডরুম ফ্ল্যাটের জন্য কাস্টম কোটেশন।", durationMinutes: 240, pricingMode: "QUOTE_ONLY", pricingUnit: "CUSTOM_ASSESSMENT", priceBDT: null, maxPriceBDT: null },
      { id: "svc-clean-apartment-var-2", slug: "4-plus-duplex-full-clean", name: "4+ Bedroom / Duplex Full Home Clean", nameBn: "৪+ বেডরুম বা ডুপ্লেক্স সম্পূর্ণ পরিষ্কার", description: "Multi-member cleaning crew scoped by floor area.", descriptionBn: "বড় বাসা বা ডুপ্লেক্সের জন্য সমন্বিত টিম।", durationMinutes: 360, pricingMode: "QUOTE_ONLY", pricingUnit: "CUSTOM_ASSESSMENT", priceBDT: null, maxPriceBDT: null },
    ],
  },
  "door-cabinet-hinge-repair": {
    secondaryCategories: ["door-window-glass", "kitchen"],
    subcategorySlug: "doors-cabinets-hinges",
    rooms: ["bedroom", "kitchen", "living-room", "dining-room"],
    summaryBn: "নড়বড়ে চেয়ার বা খাট শক্ত করা, ক্যাবিনেটের কব্জা ঠিক করা, আটকে যাওয়া দরজা ও ড্রয়ার মেরামত।",
    detailedDescriptionBn: "সিলেটের বাসাবাড়িতে বর্ষায় আটকে যাওয়া কাঠের দরজা, ঢিলা কিচেন ক্যাবিনেট কব্জা, ড্রয়ার চ্যানেল এবং চেয়ার-টেবিলের ছোট কাঠমিস্ত্রি কাজ।",
    pricingMode: "STARTING_FROM",
    pricingUnit: "PER_ITEM",
    fulfillmentState: "AVAILABLE",
    searchAliases: ["minor furniture repair", "cabinet hinge", "furniture hinge", "kath mistiri", "ফার্নিচার মেরামত", "কাঠমিস্ত্রি"],
    includedBn: [
      "দরজা ও ক্যাবিনেটের কব্জা অ্যালাইনমেন্ট বা বদল",
      "চেয়ার, টেবিল বা খাটের জয়েন্ট শক্ত করা",
      "আটকে যাওয়া দরজা সামান্য মসৃণ ও ল্যাচ ঠিক করা",
      "কাজ শেষে কাঠের গুঁড়া পরিষ্কার",
    ],
    notIncludedBn: [
      "নতুন কাস্টম আসবাব তৈরি",
      "ল্যাকার স্প্রে বা সম্পূর্ণ পলিশিং",
      "নতুন তালা, হাইড্রোলিক কব্জা বা চ্যানেলের দাম",
    ],
    preparationStepsBn: [
      "যে ক্যাবিনেট বা ড্রয়ারে কাজ হবে তা খালি রাখুন।",
      "নির্দিষ্ট ব্র্যান্ডের কব্জা বা লক চাইলে প্রস্তুত রাখুন।",
    ],
    variants: [
      { id: "svc-carpentry-door-cabinet-var-1", slug: "cabinet-door-hinge-fix", name: "Cabinet Hinge Repair & Replacement", nameBn: "ক্যাবিনেট কব্জা মেরামত ও বদল", description: "Align or swap sagging kitchen and wardrobe cabinet hinges.", descriptionBn: "ঝুলে পড়া ক্যাবিনেটের কব্জা ঠিক করা বা বদল।", durationMinutes: 50, pricingMode: "STARTING_FROM", pricingUnit: "PER_ITEM", priceBDT: 400, maxPriceBDT: 700 },
      { id: "svc-carpentry-door-cabinet-var-2", slug: "furniture-joint-tightening", name: "Chair, Table & Bed Joint Stabilization", nameBn: "চেয়ার, টেবিল ও খাটের জয়েন্ট শক্ত করা", description: "Fix wobbly chairs, dining tables, or squeaking bed frames.", descriptionBn: "নড়বড়ে চেয়ার, টেবিল বা খাটের জয়েন্ট শক্ত করা।", durationMinutes: 60, pricingMode: "STARTING_FROM", pricingUnit: "PER_ITEM", priceBDT: 400, maxPriceBDT: 800 },
    ],
  },
  "shelf-curtain-rod-furniture-fitting": {
    secondaryCategories: ["interior-decoration", "handyman"],
    subcategorySlug: "assembly-shelving",
    rooms: ["living-room", "bedroom", "dining-room"],
    summaryBn: "দেয়ালে নিখুঁত লেভেলে পর্দার রড, ওয়াল শেলফ, আয়না স্থাপন এবং ছোট আসবাব অ্যাসেম্বলি।",
    detailedDescriptionBn: "বৈদ্যুতিক লাইন এড়িয়ে নিরাপদে ড্রিলিং করে পর্দার রড, ওয়াল শেলফ, ফ্রেম ও ফ্ল্যাট-প্যাক আসবাব স্থাপন।",
    pricingMode: "STARTING_FROM",
    pricingUnit: "PER_ITEM",
    fulfillmentState: "AVAILABLE",
    searchAliases: ["wall shelf", "curtain rod", "shelf mounting", "পর্দার রড", "ওয়াল শেলফ"],
    includedBn: [
      "ড্রিলিংয়ের আগে দেয়ালের বৈদ্যুতিক লাইন যাচাই",
      "স্পিরিট লেভেল মেপে রয়্যাল প্লাগ ও স্ক্রু ফিটিং",
      "২–৩টি পর্দার রড, শেলফ বা ফ্রেম স্থাপন",
      "ড্রিল করা স্থানের ধুলা মোছা",
    ],
    notIncludedBn: [
      "কাস্টম ক্যাবিনেট তৈরি বা ভারী কনক্রিট কাটা",
      "পর্দার রড, ব্র্যাকেট বা শেলফের দাম",
    ],
    preparationStepsBn: [
      "দেয়ালের সঠিক উচ্চতা ও স্থান আগে থেকে ঠিক করে রাখুন।",
      "রড, ব্র্যাকেট ও স্ক্রু আনবক্স করে প্রস্তুত রাখুন।",
    ],
    variants: [
      { id: "svc-carpentry-shelf-mounting-var-1", slug: "curtain-rod-fitting", name: "Curtain Rod Mounting (Up to 3 Windows)", nameBn: "পর্দার রড ফিটিং (৩টি পর্যন্ত)", description: "Level drilling and bracket mounting for window curtain rods.", descriptionBn: "স্পিরিট লেভেল মেপে জানালার পর্দার রড স্থাপন।", durationMinutes: 50, pricingMode: "STARTING_FROM", pricingUnit: "PER_ITEM", priceBDT: 400, maxPriceBDT: 700 },
      { id: "svc-carpentry-shelf-mounting-var-2", slug: "wall-shelf-mirror-mounting", name: "Wall Shelf & Mirror Mounting", nameBn: "ওয়াল শেলফ ও আয়না স্থাপন", description: "Secure wall-plug mounting for floating shelves or mirrors.", descriptionBn: "দেয়ালে মজবুতভাবে ওয়াল শেলফ বা আয়না লাগানো।", durationMinutes: 60, pricingMode: "STARTING_FROM", pricingUnit: "PER_ITEM", priceBDT: 450, maxPriceBDT: 800 },
    ],
  },
  "damp-patch-putty-touchup": {
    subcategorySlug: "damp-putty-prep",
    rooms: ["living-room", "bedroom", "dining-room", "balcony"],
    summaryBn: "দেয়ালের দাগ, এসি বা বারান্দার পাশের স্যাঁতসেঁতে অংশে পুটি ও পেইন্ট টাচ-আপ।",
    detailedDescriptionBn: "পুরো ঘর রং না করেই ক্ষুদ্র দাগ বা ফুলে যাওয়া ড্যাম্প অংশ চেঁছে পুটি, স্যান্ডিং ও ম্যাচিং পেইন্ট টাচ-আপ।",
    pricingMode: "STARTING_FROM",
    pricingUnit: "PER_VISIT",
    fulfillmentState: "AVAILABLE",
    searchAliases: ["wall paint touch-up", "damp patch", "wall putty", "দেয়াল রং টাচ-আপ", "ড্যাম্প রিপেয়ার"],
    includedBn: [
      "আলগা ও ফুলে ওঠা রং চেঁছে সারফেস প্রস্তুতি",
      "পুটি লেভেলিং ও সূক্ষ্ম স্যান্ডিং",
      "মেঝে ও স্কার্টিং সুরক্ষায় ড্রপ ক্লথ ব্যবহার",
      "সিলার ও ফিনিশ রোলার ব্লেন্ডিং",
    ],
    notIncludedBn: [
      "পুরো রুমের চার দেয়াল রং করা",
      "দেয়ালের ভেতরের পাইপ লিক মেরামত",
      "রং, পুটি বা ড্যাম্প প্রাইমারের দাম",
    ],
    preparationStepsBn: [
      "পুরোনো রঙের কোড বা অবশিষ্ট রং থাকলে হাতের কাছে রাখুন।",
      "দেয়াল থেকে আসবাব অন্তত ৩ ফুট দূরে সরিয়ে নিন।",
    ],
    variants: [
      { id: "svc-paint-touchup-var-1", slug: "localized-wall-touchup", name: "Single Damp Patch Putty & Paint Touch-Up", nameBn: "একটি ড্যাম্প অংশে পুটি ও পেইন্ট টাচ-আপ", description: "Scrape, putty, sand, and blend a localized wall patch.", descriptionBn: "নির্দিষ্ট একটি ড্যাম্প বা দাগযুক্ত অংশে পুটি ও রং।", durationMinutes: 120, pricingMode: "STARTING_FROM", pricingUnit: "PER_VISIT", priceBDT: 800, maxPriceBDT: 1200 },
      { id: "svc-paint-touchup-var-2", slug: "multi-wall-scuff-touchup", name: "Multi-Spot Wall Touch-Up (Up to 1 Room)", nameBn: "একাধিক স্থানে দেয়াল টাচ-আপ", description: "Blend AC hole marks, balcony dampness, and furniture scuffs.", descriptionBn: "এসির দাগ, বারান্দার ড্যাম্প ও দেয়ালের স্ক্র্যাচ টাচ-আপ।", durationMinutes: 160, pricingMode: "STARTING_FROM", pricingUnit: "PER_VISIT", priceBDT: 1100, maxPriceBDT: 1500 },
    ],
  },
  "single-room-wall-refresh": {
    subcategorySlug: "interior-painting",
    rooms: ["bedroom", "living-room", "dining-room"],
    summaryBn: "সরেজমিন পরিমাপ ও লিখিত কোটেশনের মাধ্যমে একটি সম্পূর্ণ রুমের দেয়াল পুটি, প্রাইমার ও ২ কোট পেইন্টিং।",
    detailedDescriptionBn: "রুমের মাপ, দেয়ালের অবস্থা ও পছন্দের রং অনুযায়ী স্পষ্ট কোটেশন নিশ্চিত করে পেশাদার রুম পেইন্টিং।",
    pricingMode: "QUOTE_ONLY",
    pricingUnit: "PER_ROOM",
    fulfillmentState: "REQUEST_ONLY",
    searchAliases: ["bedroom painting", "living room painting", "room repainting", "রুম পেইন্টিং"],
    includedBn: [
      "সরেজমিন দেয়াল পরিমাপ ও কাজের পরিধি নিশ্চিতকরণ",
      "সুইচবোর্ড, মেঝে ও ফার্নিচার সুরক্ষা কভার",
      "পুটি, প্রাইমার ও ২ কোট ফিনিশ পেইন্ট",
    ],
    notIncludedBn: [
      "সক্রিয় পানির পাইপ লিকেজ মেরামত",
      "কোটেশনে উল্লেখ না থাকলে রঙের ড্রাম ও উপকরণ",
    ],
    preparationStepsBn: [
      "রুমের আনুমানিক মাপ ও পছন্দের রঙের শেড নোট করুন।",
      "হালকা জিনিসপত্র রুমের মাঝখানে গুছিয়ে রাখুন।",
    ],
    variants: [
      { id: "svc-paint-accent-var-1", slug: "single-room-quote", name: "Single Room Interior Painting (Quote)", nameBn: "সিঙ্গেল রুম পেইন্টিং (কোটেশন)", description: "Measured per-room painting quote for bedrooms or living rooms.", descriptionBn: "বেডরুম বা বসার ঘরের জন্য সরেজমিন কোটেশন।", durationMinutes: 360, pricingMode: "QUOTE_ONLY", pricingUnit: "PER_ROOM", priceBDT: null, maxPriceBDT: null },
    ],
  },
  "kitchen-gel-pest-treatment": {
    secondaryCategories: ["kitchen"],
    subcategorySlug: "crawling-insects",
    rooms: ["kitchen"],
    summaryBn: "রান্নাঘরের ক্যাবিনেটের কব্জা, সিঙ্কের নিচে ও কোণায় কম গন্ধযুক্ত জেল বেইট ট্রিটমেন্ট।",
    detailedDescriptionBn: "বাসা খালি না করেই রান্নাঘরের তেলাপোকা ও পিঁপড়া দমনে কম গন্ধযুক্ত নিখুঁত জেল বেইট প্রয়োগ।",
    pricingMode: "STARTING_FROM",
    pricingUnit: "PER_ROOM",
    fulfillmentState: "AVAILABLE",
    requiresQualification: true,
    safetyNoticeEn: "Applied by qualified pest control technicians. Keep food covered and children/pets away from treated cabinet hinges.",
    safetyNoticeBn: "দক্ষ পেস্ট কন্ট্রোল কর্মী দ্বারা প্রয়োগকৃত। খাবার ঢেকে রাখুন এবং শিশু ও পোষা প্রাণীকে ট্রিট করা কোণা থেকে দূরে রাখুন।",
    searchAliases: ["cockroach control", "ant control", "kitchen pest", "telapoka", "pipra", "তেলাপোকা", "পিঁপড়া", "কিচেন পেস্ট কন্ট্রোল"],
    includedBn: [
      "ক্যাবিনেট কব্জা, ফাটল ও আর্দ্র স্থান পরিদর্শন",
      "কম গন্ধযুক্ত জেল বেইট নিখুঁতভাবে প্রয়োগ",
      "পিঁপড়া ও তেলাপোকা প্রতিরোধ পরিধি চিকিৎসা",
      "কাজ-পরবর্তী পরিচ্ছন্নতা নির্দেশনা",
    ],
    notIncludedBn: [
      "উইপোকার জন্য ড্রিলিং ট্রিটমেন্ট",
      "ইঁদুরের গর্ত বন্ধ বা ভারী তেলচিটে পরিষ্কার",
    ],
    preparationStepsBn: [
      "খোলা খাবার, বাসন ও পানির পাত্র ঢেকে রাখুন।",
      "ক্যাবিনেটের ধারের অতিরিক্ত তেল মুছে রাখলে জেল ভালো কাজ করে।",
    ],
    variants: [
      { id: "svc-pest-kitchen-gel-var-1", slug: "kitchen-cockroach-ant-gel", name: "Kitchen Cockroach & Ant Gel Treatment", nameBn: "কিচেন তেলাপোকা ও পিঁপড়া জেল ট্রিটমেন্ট", description: "Low-odor targeted cabinet gel treatment for standard kitchens.", descriptionBn: "কম গন্ধযুক্ত রান্নাঘর জেল ট্রিটমেন্ট।", durationMinutes: 50, pricingMode: "STARTING_FROM", pricingUnit: "PER_ROOM", priceBDT: 800, maxPriceBDT: 1400 },
    ],
  },
  "full-home-cockroach-ant-prevention": {
    subcategorySlug: "mosquito-rodent-full",
    rooms: ["entire-home", "kitchen", "bathroom", "balcony"],
    summaryBn: "সম্পূর্ণ ফ্ল্যাটের রান্নাঘর, বাথরুম, স্টোর ও বারান্দার জন্য কাস্টম পেস্ট কন্ট্রোল কোটেশন।",
    detailedDescriptionBn: "সিলেটের বর্ষা ও আর্দ্র আবহাওয়ায় পুরো বাসাবাড়িকে তেলাপোকা ও পিঁপড়ামুক্ত রাখতে রুম অনুযায়ী স্পষ্ট কোটেশন।",
    pricingMode: "QUOTE_ONLY",
    pricingUnit: "CUSTOM_ASSESSMENT",
    fulfillmentState: "REQUEST_ONLY",
    requiresQualification: true,
    safetyNoticeEn: "Performed by qualified pest management providers following residential safety standards.",
    safetyNoticeBn: "নিরাপদ আবাসিক মানদণ্ড মেনে দক্ষ পেস্ট কন্ট্রোল কর্মী দ্বারা পরিচালিত।",
    searchAliases: ["full apartment pest", "pest control", "সম্পূর্ণ বাসা পেস্ট কন্ট্রোল", "পোকামাকড় দমন"],
    includedBn: [
      "রান্নাঘর, বাথরুম, স্টোর ও ড্রেন পরিদর্শন",
      "কম গন্ধযুক্ত জেল ও কোণায় প্রতিরোধমূলক প্রয়োগ",
      "পোকামাকড় প্রবেশের পথ শনাক্তকরণ",
      "সেবা-পরবর্তী নিরাপত্তা ও মোছার সময়সীমা নির্দেশনা",
    ],
    notIncludedBn: [
      "উইপোকার স্ট্রাকচারাল ব্যারিয়ার ড্রিলিং",
      "বাইরের বাগান ফগিং বা রাজমিস্ত্রি কাজ",
    ],
    preparationStepsBn: [
      "কোটেশন অনুরোধে ফ্ল্যাটের বেডরুম ও বাথরুম সংখ্যা উল্লেখ করুন।",
      "খোলা খাবার ও চামচ-বাসন ঢেকে রাখুন।",
    ],
    variants: [
      { id: "svc-pest-full-home-prevention-var-1", slug: "full-flat-pest-quote", name: "Full Apartment Cockroach & Ant Management", nameBn: "সম্পূর্ণ ফ্ল্যাট তেলাপোকা ও পিঁপড়া দমন", description: "Custom quote scoped by bedroom & bathroom count.", descriptionBn: "ফ্ল্যাটের রুম সংখ্যা অনুযায়ী কাস্টম কোটেশন।", durationMinutes: 90, pricingMode: "QUOTE_ONLY", pricingUnit: "CUSTOM_ASSESSMENT", priceBDT: null, maxPriceBDT: null },
    ],
  },
};
