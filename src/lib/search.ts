import {
  normalizeSearchQuery,
  scoreServiceForQuery,
  SEARCH_ALIAS_RULES,
} from "@/i18n/search-aliases";
import type { ServiceCategorySlug, ServiceItem } from "@/types/domain";

/**
 * Unified Phase 2 client-side multilingual smart search engine.
 * Reused across Homepage Search, /services Discovery, and /search.
 * - Matches English, Bangla, Banglish, synonyms, problem symptoms, and minor typos.
 * - Ranks exact title/alias matches first, followed by symptoms, prefixes, multi-token, and fuzzy.
 * - Always leaves display language strictly to the active UI locale (en | bn).
 */

export interface SmartSearchHit {
  service: ServiceItem;
  score: number;
  matchReason: "exact-title" | "alias" | "symptom" | "prefix" | "category" | "fuzzy";
  matchedTerms: string[];
}

const EXTRA_PROBLEM_SYNONYMS: Array<{
  terms: string[];
  targetCategories: ServiceCategorySlug[];
  targetSlugs?: string[];
}> = [
  {
    terms: ["fan ghure na", "fan aste ghure", "fan sound", "ceiling fan slow", "পাখা ঘুরে না"],
    targetCategories: ["fan-services"],
    targetSlugs: ["ceiling-fan-inspection-repair", "wall-exhaust-fan-repair"],
  },
  {
    terms: ["ac thanda hoy na", "ac gas", "ac pani pore", "ac jet wash", "ac clean", "এসি ঠান্ডা"],
    targetCategories: ["ac-repair"],
    targetSlugs: ["ac-cooling-fault-diagnosis", "ac-jet-wash-servicing", "ac-drain-pipe-cleaning"],
  },
  {
    terms: ["basin leak", "basin jam", "kol nosto", "tap leak", "pipe fata", "পানি পড়ে"],
    targetCategories: ["plumbing", "bathroom"],
    targetSlugs: ["water-tap-new-installation", "minor-pipe-leak-repair", "basin-commode-installation-unblocking"],
  },
  {
    terms: ["bathroom porishkar", "washroom clean", "toilet clean", "বাথরুম পরিষ্কার"],
    targetCategories: ["bathroom", "home-cleaning"],
    targetSlugs: ["bathroom-cleaning"],
  },
  {
    terms: ["geyser gorom hoy na", "water heater", "গিজার নষ্ট"],
    targetCategories: ["bathroom", "appliance-repair"],
    targetSlugs: ["bathroom-geyser-installation-servicing"],
  },
  {
    terms: ["fridge thanda hoy na", "deep freezer", "ফ্রিজ ঠান্ডা"],
    targetCategories: ["refrigerator"],
    targetSlugs: ["refrigerator-diagnosis", "deep-freezer-servicing"],
  },
  {
    terms: ["wifi slow", "router setup", "internet lag", "রাউটার"],
    targetCategories: ["computer-networking"],
    targetSlugs: ["wifi-coverage-mesh-lan-cabling"],
  },
  {
    terms: ["switch kaj kore na", "short circuit", "breaker trip", "কারেন্ট যায়"],
    targetCategories: ["electrical"],
    targetSlugs: ["short-circuit-trip-inspection", "switch-socket-repair"],
  },
  {
    terms: ["basay rong", "wall crack", "damp deyal", "দেয়াল রং"],
    targetCategories: ["painting"],
    targetSlugs: ["wall-crack-damp-putty-repair", "damp-patch-putty-touchup"],
  },
  {
    terms: ["telapoka", "cockroach", "mosquito", "rodent", "তেলাপোকা"],
    targetCategories: ["pest-control"],
    targetSlugs: ["cockroach-gel-home-treatment", "full-home-cockroach-ant-prevention"],
  },
  {
    terms: ["basa bodol", "shifter", "truck", "packing", "বাসা বদল"],
    targetCategories: ["home-shifting"],
    targetSlugs: ["home-apartment-shifting-packing-transport"],
  },
  {
    terms: ["sofa clean", "sofa wash", "সোফা পরিষ্কার"],
    targetCategories: ["sofa-upholstery", "home-cleaning"],
    targetSlugs: ["sofa-shampoo-deep-cleaning", "sofa-mattress-deep-cleaning"],
  },
  {
    terms: ["microwave", "oven", "iron", "vacuum", "মাইক্রোওয়েভ"],
    targetCategories: ["appliance-repair"],
    targetSlugs: ["microwave-oven-diagnosis", "electric-iron-vacuum-repair"],
  },
  {
    terms: ["curtain rod", "drill", "tv mount", "পর্দার রড"],
    targetCategories: ["handyman", "interior-decoration"],
    targetSlugs: ["curtain-rod-wall-drilling-setup", "general-handyman-mounting-multi-task-visit"],
  },
];

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (Math.abs(m - n) > 2) return 3;
  const dp: number[] = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[n];
}

function isFuzzyTokenMatch(queryToken: string, word: string): boolean {
  if (queryToken.length < 4 || word.length < 4) return false;
  const maxDist = queryToken.length >= 7 ? 2 : 1;
  return levenshtein(queryToken, word) <= maxDist;
}

export function searchServices(
  services: readonly ServiceItem[],
  rawQuery: string,
  categoryLookup: Map<ServiceCategorySlug, { en: string; bn: string }>,
  limit?: number,
): SmartSearchHit[] {
  const normalized = normalizeSearchQuery(rawQuery);
  if (!normalized) {
    const base = services.map((service) => ({
      service,
      score: service.featured ? 10 : 1,
      matchReason: "category" as const,
      matchedTerms: [],
    }));
    base.sort((a, b) => b.score - a.score);
    return limit ? base.slice(0, limit) : base;
  }

  const queryTokens = normalized.split(" ").filter((t) => t.length >= 2);
  const hits: SmartSearchHit[] = [];

  for (const service of services) {
    const cat = categoryLookup.get(service.category);

    // 1. Existing deterministic scorer (titles, variants, alias rules, symptoms)
    const primary = scoreServiceForQuery(service, normalized, cat);

    // 2. Extended Phase 2 keyword fields (banglaKeywords, banglishKeywords)
    const extraKeywords = [
      ...(service.banglaKeywords ?? []),
      ...(service.banglishKeywords ?? []),
    ].map(normalizeSearchQuery);

    let extraScore = 0;
    let extraReason: SmartSearchHit["matchReason"] = "alias";
    if (extraKeywords.length > 0) {
      if (extraKeywords.some((k) => k === normalized)) {
        extraScore = 910;
        extraReason = "alias";
      } else if (
        extraKeywords.some((k) => k.includes(normalized) || normalized.includes(k))
      ) {
        extraScore = 760;
        extraReason = "symptom";
      }
    }

    // 3. Extended problem-symptom synonym table
    if (extraScore < 720) {
      for (const entry of EXTRA_PROBLEM_SYNONYMS) {
        const hitTerm = entry.terms.some((term) => {
          const nt = normalizeSearchQuery(term);
          return normalized === nt || normalized.includes(nt) || nt.includes(normalized);
        });
        if (!hitTerm) continue;
        if (entry.targetSlugs?.includes(service.slug)) {
          extraScore = Math.max(extraScore, 800);
          extraReason = "symptom";
        } else if (entry.targetCategories.includes(service.category)) {
          extraScore = Math.max(extraScore, 520);
          extraReason = "category";
        }
      }
    }

    // 4. Forgiving fuzzy fallback (Levenshtein <= 2 for longer typos like "refigerator", "electrcian")
    let fuzzyScore = 0;
    if (!primary && extraScore === 0 && queryTokens.length >= 1 && queryTokens.length <= 3) {
      const ruleAliases = SEARCH_ALIAS_RULES.filter(
        (r) =>
          (r.categories?.includes(service.category) ?? false) ||
          (r.serviceSlugs?.includes(service.slug) ?? false),
      ).flatMap((r) => r.aliases);
      const vocab = normalizeSearchQuery(
        [
          service.title,
          service.titleBn,
          cat?.en ?? "",
          cat?.bn ?? "",
          ...(service.searchAliases ?? []),
          ...(service.banglishKeywords ?? []),
          ...(service.banglaKeywords ?? []),
          ...ruleAliases,
        ].join(" "),
      )
        .split(" ")
        .filter((w) => w.length >= 4);

      const allMatched = queryTokens.every(
        (qt) =>
          vocab.some((w) => w.startsWith(qt) || isFuzzyTokenMatch(qt, w)),
      );
      if (allMatched) {
        fuzzyScore = 240;
      }
    }

    const titleTextEn = normalizeSearchQuery(service.title);
    const titleTextBn = normalizeSearchQuery(service.titleBn);
    let titleIntentBoost = 0;
    if (
      titleTextEn === normalized ||
      titleTextBn === normalized
    ) {
      titleIntentBoost = 200;
    } else if (
      titleTextEn.includes(normalized) ||
      titleTextBn.includes(normalized)
    ) {
      titleIntentBoost = 160;
    } else if (
      queryTokens.length >= 2 &&
      queryTokens.every(
        (qt) => titleTextEn.includes(qt) || titleTextBn.includes(qt),
      )
    ) {
      titleIntentBoost = 140;
    }

    const bestScore = Math.max(primary?.score ?? 0, extraScore, fuzzyScore);
    if (bestScore <= 0) continue;

    const matchReason =
      extraScore > (primary?.score ?? 0)
        ? extraReason
        : primary
          ? primary.matchReason
          : "fuzzy";

    hits.push({
      service,
      score: bestScore + titleIntentBoost + (service.featured ? 5 : 0),
      matchReason,
      matchedTerms: queryTokens,
    });
  }

  hits.sort((a, b) => b.score - a.score);
  return limit ? hits.slice(0, limit) : hits;
}

export interface HighlightSegment {
  text: string;
  highlighted: boolean;
}

/**
 * Splits a single-language title into plain & highlighted segments for subtle <mark> rendering.
 */
export function highlightSearchText(
  text: string,
  rawQuery: string,
): HighlightSegment[] {
  const cleaned = rawQuery.trim();
  if (cleaned.length < 2 || !text) {
    return [{ text, highlighted: false }];
  }

  const tokens = Array.from(
    new Set(
      cleaned
        .split(/\s+/)
        .map((t) => t.trim())
        .filter((t) => t.length >= 2),
    ),
  );
  if (tokens.length === 0) return [{ text, highlighted: false }];

  const escaped = tokens
    .sort((a, b) => b.length - a.length)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const regex = new RegExp(`(${escaped.join("|")})`, "gi");

  const parts = text.split(regex);
  if (parts.length === 1) return [{ text, highlighted: false }];

  const lowerTokens = new Set(tokens.map((t) => t.toLowerCase()));
  return parts
    .filter((part) => part.length > 0)
    .map((part) => ({
      text: part,
      highlighted: lowerTokens.has(part.toLowerCase()),
    }));
}

export const QUICK_SEARCH_CHIPS: Array<{
  en: string;
  bn: string;
  queryEn: string;
  queryBn: string;
}> = [
  { en: "AC not cooling", bn: "এসি ঠান্ডা হয় না", queryEn: "ac thanda hoy na", queryBn: "এসি ঠান্ডা হয় না" },
  { en: "Fan spinning slow", bn: "ফ্যান আস্তে ঘোরে", queryEn: "fan ghure na", queryBn: "ফ্যান আস্তে ঘোরে" },
  { en: "Basin leak", bn: "বেসিন লিক", queryEn: "basin leak", queryBn: "বেসিন" },
  { en: "Bathroom cleaning", bn: "বাথরুম পরিষ্কার", queryEn: "bathroom porishkar", queryBn: "বাথরুম পরিষ্কার" },
  { en: "Cockroach control", bn: "তেলাপোকা দমন", queryEn: "telapoka", queryBn: "তেলাপোকা" },
  { en: "Sofa cleaning", bn: "সোফা পরিষ্কার", queryEn: "sofa clean", queryBn: "সোফা পরিষ্কার" },
];

export { SEARCH_ALIAS_RULES };
