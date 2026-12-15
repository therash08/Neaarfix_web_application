import type { ServiceCategorySlug, ServiceItem } from "@/types/domain";

export interface SearchAliasRule {
  id: string;
  /** Target category slugs boosted/matched by this alias group */
  categories?: ServiceCategorySlug[];
  /** Optional target service slugs matched specifically */
  serviceSlugs?: string[];
  /** English, Bengali, and Banglish terms (lowercased & NFC normalized) */
  aliases: string[];
  /** Bilingual display label for search suggestions */
  suggestion: { en: string; bn: string };
}

/**
 * Centralized multilingual search alias dictionary (English + Bengali + Banglish).
 * Matches existing services across all languages regardless of the active UI display mode.
 */
export const SEARCH_ALIAS_RULES: readonly SearchAliasRule[] = [
  {
    id: "ac-repair",
    categories: ["ac-repair"],
    aliases: [
      "ac",
      "ac repair",
      "ac service",
      "ac servicing",
      "ac wash",
      "ac cleaning",
      "ac install",
      "ac installation",
      "ac cooling",
      "ac thanda hoy na",
      "ac thanda hocche na",
      "ac gas",
      "split ac",
      "window ac",
      "air conditioner",
      "এসি",
      "এসি মেরামত",
      "এসি সার্ভিসিং",
      "এসি সার্ভিস",
      "এসি ঠান্ডা হয় না",
      "এসি ওয়াশ",
      "এসি লাগানো",
      "এসি গ্যাস",
    ],
    suggestion: {
      en: "AC Servicing & Repair",
      bn: "এসি সার্ভিসিং ও মেরামত",
    },
  },
  {
    id: "fan-repair",
    categories: ["electrical"],
    serviceSlugs: ["ceiling-fan-installation-balancing", "switch-socket-repair"],
    aliases: [
      "fan",
      "fan repair",
      "ceiling fan",
      "fan install",
      "fan installation",
      "fan ghure na",
      "fan chole na",
      "fan noshto",
      "fan capacitor",
      "fan slow",
      "ফ্যান",
      "সিলিং ফ্যান",
      "ফ্যান মেরামত",
      "ফ্যান চলে না",
      "ফ্যান ঘুরে না",
      "ফ্যান লাগানো",
      "ফ্যান নষ্ট",
      "পাখা",
    ],
    suggestion: {
      en: "Ceiling Fan Installation",
      bn: "সিলিং ফ্যান স্থাপন ও মেরামত",
    },
  },
  {
    id: "electrical",
    categories: ["electrical"],
    aliases: [
      "electrician",
      "electrical",
      "switch",
      "socket",
      "switchboard",
      "light",
      "wiring",
      "breaker",
      "mcb",
      "current",
      "karint",
      "biddut",
      "electric mistiri",
      "ইলেকট্রিশিয়ান",
      "ইলেকট্রিক্যাল",
      "বৈদ্যুতিক",
      "সুইচ",
      "সকেট",
      "লাইট",
      "তার",
      "ব্রেকার",
      "কারেন্ট",
    ],
    suggestion: {
      en: "Switch & Socket Repair",
      bn: "সুইচ ও সকেট মেরামত",
    },
  },
  {
    id: "plumbing",
    categories: ["plumbing"],
    aliases: [
      "plumber",
      "plumbing",
      "water tap",
      "tap",
      "faucet",
      "pipe",
      "pipe leak",
      "leak",
      "pani",
      "panir pipe",
      "pani mistiri",
      "panir mistiri",
      "kol",
      "kol noshto",
      "sink",
      "basin",
      "drain",
      "drain jam",
      "commode",
      "toilet",
      "প্লাম্বার",
      "প্লাম্বিং",
      "পানির মিস্ত্রি",
      "পানির কল",
      "পানির পাইপ",
      "পাইপ লিক",
      "ট্যাপ",
      "ড্রেন",
      "সিঙ্ক",
      "কমোড",
      "টয়লেট",
    ],
    suggestion: {
      en: "Plumbing & Pipe Leak Repair",
      bn: "পানির পাইপ ও ট্যাপ মেরামত",
    },
  },
  {
    id: "bathroom-cleaning",
    categories: ["home-cleaning"],
    serviceSlugs: ["bathroom-deep-cleaning"],
    aliases: [
      "bathroom",
      "bathroom cleaning",
      "washroom",
      "washroom cleaning",
      "toilet cleaning",
      "bathroom porishkar",
      "bathroom safa",
      "washroom safa",
      "বাথরুম",
      "বাথরুম পরিষ্কার",
      "ওয়াশরুম পরিষ্কার",
      "টয়লেট পরিষ্কার",
    ],
    suggestion: {
      en: "Bathroom Cleaning",
      bn: "বাথরুম পরিষ্কার",
    },
  },
  {
    id: "kitchen-cleaning",
    categories: ["home-cleaning"],
    serviceSlugs: ["kitchen-deep-cleaning", "full-home-deep-cleaning"],
    aliases: [
      "kitchen",
      "kitchen cleaning",
      "home cleaning",
      "deep cleaning",
      "house cleaning",
      "rannaghor",
      "rannaghor porishkar",
      "basha porishkar",
      "ghor porishkar",
      "cleaning",
      "রান্নাঘর",
      "রান্নাঘর পরিষ্কার",
      "বাসা পরিষ্কার",
      "বাসাবাড়ি পরিষ্কার",
      "ক্লিনিং",
    ],
    suggestion: {
      en: "Kitchen & Home Cleaning",
      bn: "রান্নাঘর ও বাসাবাড়ি পরিষ্কার",
    },
  },
  {
    id: "appliance",
    categories: ["appliance-repair"],
    aliases: [
      "appliance",
      "fridge",
      "refrigerator",
      "fridge thanda hoy na",
      "fridge noshto",
      "washing machine",
      "geyser",
      "microwave",
      "oven",
      "ফ্রিজ",
      "ফ্রিজ মেরামত",
      "ওয়াশিং মেশিন",
      "গিজার",
      "মাইক্রোওয়েভ",
      "ওভেন",
      "অ্যাপ্লায়েন্স",
    ],
    suggestion: {
      en: "Refrigerator & Washing Machine",
      bn: "ফ্রিজ ও ওয়াশিং মেশিন মেরামত",
    },
  },
  {
    id: "painting-carpentry-pest",
    categories: ["painting", "carpentry", "pest-control"],
    aliases: [
      "paint",
      "painting",
      "wall paint",
      "rong",
      "deyal rong",
      "carpenter",
      "carpentry",
      "furniture",
      "kath mistiri",
      "dorja",
      "lock",
      "pest",
      "pest control",
      "cockroach",
      "telapoka",
      "pipra",
      "রং",
      "দেয়াল রং",
      "কাঠমিস্ত্রি",
      "আসবাবপত্র",
      "ফার্নিচার",
      "দরজা",
      "তেলাপোকা",
      "পোকামাকড়",
      "পেস্ট কন্ট্রোল",
    ],
    suggestion: {
      en: "Painting, Carpentry & Pest Control",
      bn: "রং, কাঠমিস্ত্রি ও পোকামাকড় দমন",
    },
  },
];

export function normalizeSearchQuery(raw: string): string {
  return raw
    .normalize("NFC")
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\s&-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function matchesWholeOrPhrase(haystack: string, needle: string): boolean {
  if (!needle || !haystack) return false;
  if (haystack === needle) return true;
  if (needle.length <= 2) {
    // Require exact token match for very short aliases like "ac" or "রং"
    return haystack.split(" ").includes(needle);
  }
  return haystack.includes(needle);
}

/**
 * Evaluates whether an existing service matches an English, Bengali, or Banglish query.
 * Always searches across ALL languages regardless of the active display mode.
 */
export function matchesServiceMultilingualQuery(
  service: ServiceItem,
  rawQuery: string,
  categoryNames?: { en: string; bn: string },
): boolean {
  const normalized = normalizeSearchQuery(rawQuery);
  if (!normalized) return true;

  const haystack = normalizeSearchQuery(
    [
      service.title,
      service.titleBn,
      service.summary,
      service.detailedDescription,
      service.category,
      service.slug.replace(/-/g, " "),
      categoryNames?.en ?? "",
      categoryNames?.bn ?? "",
      ...service.included,
    ].join(" "),
  );

  // 1. Direct substring match in English or Bengali content
  if (matchesWholeOrPhrase(haystack, normalized)) return true;

  // 2. Token-level direct match (all meaningful query words present)
  const tokens = normalized.split(" ").filter((t) => t.length >= 2);
  if (tokens.length > 1 && tokens.every((token) => matchesWholeOrPhrase(haystack, token))) {
    return true;
  }

  // 3. Centralized multilingual & Banglish alias matching
  for (const rule of SEARCH_ALIAS_RULES) {
    const aliasMatched = rule.aliases.some((alias) => {
      const normAlias = normalizeSearchQuery(alias);
      if (!normAlias) return false;
      return (
        normAlias === normalized ||
        matchesWholeOrPhrase(normAlias, normalized) ||
        matchesWholeOrPhrase(normalized, normAlias)
      );
    });

    if (!aliasMatched) continue;

    if (rule.serviceSlugs && rule.serviceSlugs.includes(service.slug)) {
      return true;
    }
    if (
      rule.categories &&
      rule.categories.includes(service.category) &&
      (!rule.serviceSlugs || rule.serviceSlugs.length === 0)
    ) {
      return true;
    }
    // If rule targets specific slugs inside a category, still match when query is broader than specific slug
    if (rule.categories && rule.categories.includes(service.category)) {
      if (
        normalized.includes("fan") ||
        normalized.includes("ফ্যান") ||
        normalized.includes("পাখা")
      ) {
        return service.slug.includes("fan");
      }
      if (normalized.includes("bathroom") || normalized.includes("washroom") || normalized.includes("বাথরুম")) {
        return service.slug.includes("bathroom");
      }
      if (normalized.includes("kitchen") || normalized.includes("rannaghor") || normalized.includes("রান্নাঘর")) {
        return service.slug.includes("kitchen") || service.slug.includes("full-home");
      }
      return true;
    }
  }

  return false;
}
