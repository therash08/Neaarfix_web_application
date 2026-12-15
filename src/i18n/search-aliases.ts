import type { RoomId, ServiceCategorySlug, ServiceItem } from "@/types/domain";

export interface SearchAliasRule {
  id: string;
  /** Target category slugs boosted/matched by this alias group */
  categories?: ServiceCategorySlug[];
  /** Optional target service slugs matched specifically */
  serviceSlugs?: string[];
  /** Optional target room IDs matched */
  rooms?: RoomId[];
  /** English, Bengali, and Banglish terms (lowercased & NFC normalized) */
  aliases: string[];
  /** Customer-language problem symptoms mapped deterministically */
  symptoms?: string[];
  /** Bilingual display label for search suggestions */
  suggestion: { en: string; bn: string };
}

/**
 * Centralized multilingual search alias & symptom dictionary (English + Bengali + Banglish)
 * covering all 30 household service categories.
 */
export const SEARCH_ALIAS_RULES: readonly SearchAliasRule[] = [
  {
    id: "fan-services",
    categories: ["fan-services"],
    serviceSlugs: [
      "ceiling-fan-inspection-repair",
      "ceiling-fan-light-fixture-installation",
      "fan-capacitor-regulator-bearing-service",
      "table-stand-wall-fan-servicing",
      "exhaust-fan-installation-repair",
    ],
    aliases: [
      "fan", "ceiling fan", "fan repair", "fan install", "fan capacitor", "fan regulator",
      "exhaust fan", "table fan", "stand fan", "wall fan", "fan ghure na", "fan chole na",
      "fan aste ghure", "fan slow", "fan noshto", "fan shobdo kore",
      "ফ্যান", "সিলিং ফ্যান", "ফ্যান মেরামত", "ফ্যান নষ্ট", "ফ্যান ঘুরে না", "ফ্যান চলে না",
      "ফ্যান আস্তে ঘোরে", "ফ্যান শব্দ করে", "ফ্যান লাগানো", "পাখা", "এক্সহস্ট ফ্যান",
    ],
    symptoms: [
      "আমার ফ্যান খুব আস্তে ঘোরে", "ফ্যান খুব আস্তে ঘোরে", "ফ্যান আস্তে ঘুরে",
      "fan spinning slow", "fan making noise", "fan stopped working", "fan wobble",
    ],
    suggestion: { en: "Ceiling Fan Inspection & Repair", bn: "সিলিং ফ্যান পরিদর্শন ও মেরামত" },
  },
  {
    id: "ac-repair",
    categories: ["ac-repair"],
    serviceSlugs: [
      "ac-basic-servicing",
      "split-ac-master-service",
      "ac-cooling-fault-diagnosis",
      "ac-installation",
      "ac-refrigerant-leak-pcb-repair",
    ],
    aliases: [
      "ac", "ac repair", "ac service", "ac servicing", "ac wash", "ac cleaning",
      "ac install", "ac shifting", "ac cooling", "ac gas", "split ac", "window ac",
      "inverter ac", "air conditioner", "ac thanda hoy na", "ac thanda hocche na", "ac pani pore",
      "এসি", "এসি মেরামত", "এসি সার্ভিসিং", "এসি ঠান্ডা হয় না", "এসি ঠান্ডা হচ্ছে না",
      "এসি থেকে পানি পড়ে", "এসি ওয়াশ", "এসি লাগানো", "এসি গ্যাস",
    ],
    symptoms: [
      "ac not cooling", "water dripping from ac", "ac leaking water",
      "এসি চলছে কিন্তু ঠান্ডা হয় না", "এসি থেকে পানি পড়ছে",
    ],
    suggestion: { en: "AC Servicing & Repair", bn: "এসি সার্ভিসিং ও মেরামত" },
  },
  {
    id: "refrigerator",
    categories: ["refrigerator"],
    serviceSlugs: ["refrigerator-diagnosis", "refrigerator-servicing-gasket-freezer"],
    aliases: [
      "fridge", "refrigerator", "deep freezer", "freezer", "fridge noshto",
      "fridge thanda hoy na", "fridge thanda hocche na", "fridge cooling problem", "door gasket",
      "ফ্রিজ", "ফ্রিজ মেরামত", "ফ্রিজ নষ্ট", "ফ্রিজ ঠান্ডা হয় না", "ফ্রিজ ঠান্ডা হচ্ছে না", "ডিপ ফ্রিজ",
    ],
    symptoms: [
      "ফ্রিজ ঠান্ডা হচ্ছে না", "ফ্রিজ ঠান্ডা হয় না", "fridge not cooling",
      "fridge leaking water", "fridge ice buildup",
    ],
    suggestion: { en: "Refrigerator Cooling Diagnosis", bn: "ফ্রিজ কুলিং সমস্যা নির্ণয়" },
  },
  {
    id: "bathroom-basin-commode",
    categories: ["bathroom"],
    serviceSlugs: [
      "basin-commode-installation-unblocking",
      "bathroom-fittings-flush-repair",
      "commode-flush-tank-repair-replacement",
      "bathroom-cleaning",
      "bathroom-grout-silicone-waterproofing",
    ],
    rooms: ["bathroom"],
    aliases: [
      "bathroom", "washroom", "commode", "toilet", "basin", "basin block", "commode block",
      "flush tank", "shower", "geyser", "bathroom porishkar", "bathroom safa",
      "বাথরুম", "ওয়াশরুম", "কমোড", "কমোড বন্ধ", "বেসিন", "বেসিন বন্ধ",
      "বাথরুমে পানি জমে", "বাথরুম পরিষ্কার", "শাওয়ার", "গিজার",
    ],
    symptoms: [
      "বাথরুমের বেসিনে পানি আটকে আছে", "বেসিনে পানি আটকে আছে", "বাথরুমে পানি জমে",
      "basin clogged", "commode blocked", "toilet flush running",
    ],
    suggestion: { en: "Bathroom Basin, Commode & Cleaning", bn: "বাথরুম বেসিন, কমোড ও ক্লিনিং" },
  },
  {
    id: "plumbing",
    categories: ["plumbing"],
    serviceSlugs: [
      "sink-faucet-leak-repair",
      "minor-pipe-leak-repair",
      "drain-cleaning",
      "water-pipe-line-valve-pressure-service",
    ],
    aliases: [
      "plumber", "plumbing", "water tap", "tap", "faucet", "pipe", "pipe leak",
      "leak", "pani", "panir pipe", "pani mistiri", "panir mistiri", "kol", "kol noshto",
      "drain", "drain jam", "valve", "প্লাম্বার", "প্লাম্বিং", "পানির মিস্ত্রি",
      "পানির কল", "পাইপ লিক", "পাইপ ফেটে গেছে", "পানি পড়ে", "ট্যাপ", "ড্রেইন",
    ],
    symptoms: [
      "pipe leaking water", "dripping tap", "low water pressure", "পাইপ দিয়ে পানি পড়ে",
    ],
    suggestion: { en: "Plumbing & Pipe Leak Repair", bn: "পানির পাইপ ও ট্যাপ মেরামত" },
  },
  {
    id: "kitchen",
    categories: ["kitchen"],
    serviceSlugs: [
      "kitchen-bathroom-deep-clean",
      "gas-electric-stove-induction-servicing",
      "kitchen-hood-chimney-install-cleaning",
      "kitchen-sink-cabinet-renovation-service",
    ],
    rooms: ["kitchen"],
    aliases: [
      "kitchen", "sink", "kitchen sink", "kitchen clean", "rannaghor", "rannaghor porishkar",
      "kitchen hood", "chimney", "gas stove", "chula", "chula noshto", "induction",
      "রান্নাঘর", "সিঙ্ক", "রান্নাঘর পরিষ্কার", "চুলা নষ্ট", "গ্যাসের চুলা", "কিচেন হুড",
    ],
    symptoms: [
      "gas stove not lighting", "kitchen sink blocked", "চুলা জ্বলে না", "রান্নাঘরের সিঙ্ক বন্ধ",
    ],
    suggestion: { en: "Kitchen Sink, Stove & Cleaning", bn: "রান্নাঘরের সিঙ্ক, চুলা ও ক্লিনিং" },
  },
  {
    id: "electrical",
    categories: ["electrical"],
    serviceSlugs: [
      "switch-socket-repair",
      "light-installation",
      "electrical-fault-diagnosis",
      "electrical-wiring-db-servicing",
    ],
    aliases: [
      "electrician", "electrical", "switch", "socket", "switchboard", "light",
      "wiring", "breaker", "mcb", "current", "karint", "biddut", "electric mistiri",
      "switch noshto", "light jole na", "chandelier", "doorbell",
      "ইলেকট্রিশিয়ান", "বিদ্যুতের মিস্ত্রি", "বৈদ্যুতিক", "সুইচ", "সুইচ নষ্ট",
      "সকেট", "লাইট", "তার", "ব্রেকার", "কারেন্ট",
    ],
    symptoms: [
      "switch sparking", "breaker keeps tripping", "light not working", "সুইচবোর্ডে শর্ট সার্কিট",
    ],
    suggestion: { en: "Switch, Light & Electrical Repair", bn: "সুইচ, লাইট ও বৈদ্যুতিক মেরামত" },
  },
  {
    id: "water-pump-tank",
    categories: ["water-pump-tank"],
    serviceSlugs: ["water-pump-motor-installation-repair", "water-tank-cleaning-installation"],
    aliases: [
      "motor", "water pump", "submersible", "tank", "tank cleaning", "overhead tank",
      "motor chole na", "pani othe na", "float switch", "auto controller",
      "পানির মোটর", "মোটর চলে না", "পানি ওঠে না", "পানির ট্যাংক", "ট্যাংক পরিষ্কার",
    ],
    symptoms: ["পানির মোটর চলে না", "ছাদে পানি ওঠে না", "water motor not pumping"],
    suggestion: { en: "Water Pump & Tank Services", bn: "পানির মোটর ও ট্যাংক সেবা" },
  },
  {
    id: "waterproofing-masonry-painting",
    categories: ["masonry-construction", "painting", "tiles-flooring"],
    serviceSlugs: [
      "masonry-plaster-roof-wall-waterproofing",
      "bathroom-grout-silicone-waterproofing",
      "damp-patch-putty-touchup",
      "tiles-flooring-grout-marble-polishing",
    ],
    aliases: [
      "waterproofing", "damp wall", "roof leak", "plaster", "masonry", "rajmistiri",
      "paint", "painting", "rong", "deyal rong", "tiles", "marble", "mosaic", "grout",
      "বাসার দেয়ালে পানি আসে", "দেয়ালে পানি", "ড্যাম্প", "ওয়াটারপ্রুফিং",
      "রাজমিস্ত্রি", "প্লাস্টার", "রং", "দেয়াল রং", "টাইলস",
    ],
    symptoms: [
      "বাসার দেয়ালে পানি আসে", "দেয়াল ভিজে যায়", "ছাদ চুইয়ে পানি পড়ে",
      "damp wall seepage", "wall paint peeling", "roof leaking rain",
    ],
    suggestion: { en: "Damp, Waterproofing & Painting", bn: "ড্যাম্প, ওয়াটারপ্রুফিং ও পেইন্টিং" },
  },
  {
    id: "cleaning-sofa-laundry",
    categories: ["home-cleaning", "sofa-upholstery", "laundry-ironing"],
    serviceSlugs: [
      "full-apartment-refresh-clean",
      "sofa-mattress-deep-cleaning",
      "laundry-ironing-dry-cleaning-heavy-textiles",
    ],
    aliases: [
      "cleaner", "cleaning", "home cleaning", "deep cleaning", "basha porishkar",
      "ghor porishkar", "sofa clean", "sofa nongra", "mattress", "laundry", "ironing",
      "dry cleaning", "blanket", "curtain", "carpet",
      "ঘর পরিষ্কার", "বাসা পরিষ্কার", "সোফা পরিষ্কার", "সোফা নোংরা", "ম্যাট্রেস", "লন্ড্রি", "ইস্ত্রি",
    ],
    symptoms: ["sofa stained dirty", "সোফা নোংরা হয়ে গেছে", "ঘর ডিপ ক্লিনিং করাতে চাই"],
    suggestion: { en: "Home, Sofa & Laundry Cleaning", bn: "ঘর, সোফা ও লন্ড্রি ক্লিনিং" },
  },
  {
    id: "washing-machine-appliances",
    categories: ["washing-machine", "appliance-repair", "water-purifier"],
    serviceSlugs: [
      "washing-machine-diagnostics",
      "washing-machine-installation-servicing-cleaning",
      "small-kitchen-appliance-repair",
      "ro-water-purifier-install-filter-service",
    ],
    aliases: [
      "washing machine", "washer", "microwave", "oven", "rice cooker", "blender",
      "kettle", "iron", "vacuum", "air cooler", "water purifier", "ro filter", "dispenser",
      "ওয়াশিং মেশিন", "মাইক্রোওয়েভ", "ওভেন", "রাইস কুকার", "ব্লেন্ডার", "পানির ফিল্টার",
    ],
    suggestion: { en: "Washing Machine, RO & Appliances", bn: "ওয়াশিং মেশিন, ফিল্টার ও যন্ত্রপাতি" },
  },
  {
    id: "ips-solar-security-it-tv",
    categories: [
      "ips-ups-solar",
      "lock-home-security",
      "cctv-smart-home",
      "computer-networking",
      "tv-electronics",
    ],
    aliases: [
      "ips", "ups", "inverter", "solar", "battery", "generator", "lock", "smart lock",
      "locksmith", "cctv", "camera", "intercom", "smart home", "wifi", "router",
      "laptop", "computer", "printer", "tv", "smart tv", "tv wall mount", "soundbar",
      "আইপিএস", "সোলার", "তালা", "সিসিটিভি", "ওয়াই-ফাই", "রাউটার", "ল্যাপটপ", "কম্পিউটার", "টিভি",
    ],
    suggestion: { en: "IPS, Wi-Fi, CCTV, Lock & TV", bn: "আইপিএস, ওয়াই-ফাই, সিসিটিভি ও টিভি" },
  },
  {
    id: "carpentry-doors-interior-handyman",
    categories: ["carpentry", "door-window-glass", "interior-decoration", "handyman"],
    aliases: [
      "carpenter", "carpentry", "furniture", "kath mistiri", "bed", "wardrobe",
      "door", "dorja", "window", "glass", "mosquito net", "interior", "wallpaper",
      "blind", "curtain rod", "shelf", "handyman", "mirror", "picture frame",
      "কাঠমিস্ত্রি", "আসবাবপত্র", "ফার্নিচার", "দরজা", "জানালা", "গ্লাস", "মশার নেট", "হ্যান্ডিম্যান",
    ],
    suggestion: { en: "Carpentry, Doors, Interior & Handyman", bn: "কাঠমিস্ত্রি, দরজা, ইন্টেরিয়র ও হ্যান্ডিম্যান" },
  },
  {
    id: "pest-shifting-garden-domestic",
    categories: ["pest-control", "home-shifting", "gardening", "domestic-help"],
    aliases: [
      "pest", "pest control", "cockroach", "telapoka", "mosquito", "mosha",
      "termite", "uipoka", "bed bug", "rodent", "ant", "pipra",
      "shifting", "moving", "packing", "garden", "gardening", "lawn", "plant",
      "domestic help", "cooking", "maid", "event help",
      "তেলাপোকা", "মশা", "উইপোকা", "ছারপোকা", "ইঁদুর", "পোকামাকড়",
      "বাসা পরিবর্তন", "বাগান", "গাছ", "গৃহস্থালি সহায়তা",
    ],
    suggestion: { en: "Pest Control, Shifting, Garden & Help", bn: "পেস্ট কন্ট্রোল, বাসা বদল ও বাগান" },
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
    return haystack.split(" ").includes(needle);
  }
  return haystack.includes(needle);
}

/** Controlled Levenshtein distance (only for 4+ char ASCII/Bengali tokens to handle typos). */
function editDistanceWithin1(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  if (a.length < 4 || b.length < 4) return false;
  let diffs = 0;
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
    } else {
      diffs++;
      if (diffs > 1) return false;
      if (a.length > b.length) i++;
      else if (b.length > a.length) j++;
      else {
        i++;
        j++;
      }
    }
  }
  if (i < a.length || j < b.length) diffs++;
  return diffs <= 1;
}

export interface RankedSearchResult {
  service: ServiceItem;
  score: number;
  matchReason: "exact-title" | "alias" | "symptom" | "prefix" | "category" | "fuzzy";
}

/**
 * Deterministic ranked multilingual search scoring:
 * 1. Exact service title match (1000)
 * 2. Exact known alias or service alias match (850)
 * 3. Relevant symptom match (750)
 * 4. Prefix / direct title or variant match (600)
 * 5. Category / subcategory / room match (400)
 * 6. Controlled fuzzy match (200)
 */
export function scoreServiceForQuery(
  service: ServiceItem,
  rawQuery: string,
  categoryNames?: { en: string; bn: string },
): RankedSearchResult | null {
  const normalized = normalizeSearchQuery(rawQuery);
  if (!normalized) {
    return { service, score: service.featured ? 10 : 1, matchReason: "category" };
  }

  const normTitleEn = normalizeSearchQuery(service.title);
  const normTitleBn = normalizeSearchQuery(service.titleBn);
  const normCatEn = normalizeSearchQuery(categoryNames?.en ?? "");
  const normCatBn = normalizeSearchQuery(categoryNames?.bn ?? "");

  // 1. Exact title match
  if (normTitleEn === normalized || normTitleBn === normalized) {
    return { service, score: 1000, matchReason: "exact-title" };
  }

  // 2. Service-level exact alias match
  const serviceAliases = (service.searchAliases ?? []).map(normalizeSearchQuery);
  if (serviceAliases.some((a) => a === normalized)) {
    return { service, score: 880, matchReason: "alias" };
  }

  // 3. Direct prefix or substring in title or variants
  if (normTitleEn.startsWith(normalized) || normTitleBn.startsWith(normalized)) {
    return { service, score: 780, matchReason: "prefix" };
  }
  if (
    matchesWholeOrPhrase(normTitleEn, normalized) ||
    matchesWholeOrPhrase(normTitleBn, normalized)
  ) {
    return { service, score: 720, matchReason: "prefix" };
  }

  const variantHaystack = normalizeSearchQuery(
    (service.variants ?? []).map((v) => `${v.name} ${v.nameBn}`).join(" "),
  );
  if (matchesWholeOrPhrase(variantHaystack, normalized)) {
    return { service, score: 660, matchReason: "prefix" };
  }

  // 4. Service-level alias phrase/symptom match
  if (
    serviceAliases.some(
      (a) =>
        matchesWholeOrPhrase(normalized, a) || matchesWholeOrPhrase(a, normalized),
    )
  ) {
    return { service, score: 740, matchReason: "symptom" };
  }

  // 5. Global rule alias & symptom matching
  let bestRuleScore = 0;
  let bestRuleReason: RankedSearchResult["matchReason"] = "alias";
  for (const rule of SEARCH_ALIAS_RULES) {
    const symptomHit = (rule.symptoms ?? []).some((sym) => {
      const ns = normalizeSearchQuery(sym);
      return ns === normalized || matchesWholeOrPhrase(normalized, ns) || matchesWholeOrPhrase(ns, normalized);
    });
    const exactAliasHit = rule.aliases.some((al) => normalizeSearchQuery(al) === normalized);
    const partialAliasHit =
      !exactAliasHit &&
      rule.aliases.some((al) => {
        const na = normalizeSearchQuery(al);
        return (
          matchesWholeOrPhrase(normalized, na) || matchesWholeOrPhrase(na, normalized)
        );
      });

    if (!symptomHit && !exactAliasHit && !partialAliasHit) continue;

    const directSlug = rule.serviceSlugs?.includes(service.slug) ?? false;
    const catMatch =
      (rule.categories?.includes(service.category) ?? false) ||
      (rule.categories?.some((c) => service.secondaryCategories?.includes(c)) ?? false);

    if (directSlug) {
      const s = symptomHit ? 820 : exactAliasHit ? 840 : 690;
      if (s > bestRuleScore) {
        bestRuleScore = s;
        bestRuleReason = symptomHit ? "symptom" : "alias";
      }
    } else if (catMatch) {
      const s = symptomHit ? 580 : exactAliasHit ? 540 : 440;
      if (s > bestRuleScore) {
        bestRuleScore = s;
        bestRuleReason = symptomHit ? "symptom" : "category";
      }
    }
  }
  if (bestRuleScore > 0) {
    return { service, score: bestRuleScore, matchReason: bestRuleReason };
  }

  // 6. Full content + category + room token match
  const fullHaystack = normalizeSearchQuery(
    [
      normTitleEn,
      normTitleBn,
      service.summary,
      service.summaryBn ?? "",
      service.detailedDescription,
      service.category,
      ...(service.secondaryCategories ?? []),
      ...(service.rooms ?? []),
      service.slug.replace(/-/g, " "),
      normCatEn,
      normCatBn,
      variantHaystack,
      ...service.included,
      ...(service.includedBn ?? []),
    ].join(" "),
  );

  if (matchesWholeOrPhrase(fullHaystack, normalized)) {
    return { service, score: 480, matchReason: "category" };
  }

  const tokens = normalized.split(" ").filter((t) => t.length >= 2);
  if (tokens.length > 0) {
    const matchedTokens = tokens.filter((t) => matchesWholeOrPhrase(fullHaystack, t));
    if (matchedTokens.length === tokens.length) {
      return { service, score: 420, matchReason: "category" };
    }
    // Natural-language problem sentence match (e.g. "আমার ফ্যান খুব আস্তে ঘোরে" where stop words exist)
    const significantTokens = tokens.filter((t) => t.length >= 3);
    if (significantTokens.length >= 2) {
      const sigHits = significantTokens.filter((t) =>
        matchesWholeOrPhrase(fullHaystack, t),
      );
      if (sigHits.length >= Math.max(2, Math.ceil(significantTokens.length * 0.5))) {
        return { service, score: 320 + sigHits.length * 30, matchReason: "symptom" };
      }
    }
  }

  // 7. Controlled fuzzy match (edit distance <= 1 on title/category/alias words)
  if (tokens.length >= 1 && tokens.length <= 3) {
    const keyWords = normalizeSearchQuery(
      `${normTitleEn} ${normTitleBn} ${normCatEn} ${normCatBn} ${serviceAliases.join(" ")}`,
    ).split(" ");
    const fuzzyHits = tokens.filter((qt) =>
      keyWords.some((kw) => editDistanceWithin1(qt, kw)),
    );
    if (fuzzyHits.length === tokens.length) {
      return { service, score: 210, matchReason: "fuzzy" };
    }
  }

  return null;
}

/**
 * Backwards-compatible boolean helper used by existing callers.
 */
export function matchesServiceMultilingualQuery(
  service: ServiceItem,
  rawQuery: string,
  categoryNames?: { en: string; bn: string },
): boolean {
  return scoreServiceForQuery(service, rawQuery, categoryNames) !== null;
}

/**
 * Deterministic Problem-Based Service Finder ("Describe Your Problem / আপনার সমস্যাটি লিখুন").
 * Returns top relevant catalog services without any paid AI dependency.
 */
export function findServicesForProblem(
  allServices: readonly ServiceItem[],
  problemText: string,
  categoryMap: Map<ServiceCategorySlug, { en: string; bn: string }>,
  limit = 6,
): RankedSearchResult[] {
  const trimmed = problemText.trim();
  if (!trimmed) return [];

  const scored: RankedSearchResult[] = [];
  for (const svc of allServices) {
    const cat = categoryMap.get(svc.category);
    const res = scoreServiceForQuery(svc, trimmed, cat);
    if (res) scored.push(res);
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit);
}
