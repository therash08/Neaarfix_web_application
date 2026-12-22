import "./register-ts-alias.mjs";
import fs from "node:fs";
import path from "node:path";

const {
  CATALOG_ROOMS,
  CATALOG_SUBCATEGORIES,
  getCatalogStats,
  MOCK_SAMPLE_SERVICES,
  MOCK_SERVICE_CATEGORIES,
} = await import("../src/data/mock-services.ts");
const { ALL_MEDIA_ASSETS } = await import("../src/data/media-registry.ts");
const { SEARCH_ALIAS_RULES } = await import("../src/i18n/search-aliases.ts");

const errors = [];
const warnings = [];

const categorySlugSet = new Set();
const categoryIdSet = new Set();
const subcatSlugSet = new Set(CATALOG_SUBCATEGORIES.map((s) => `${s.categorySlug}:${s.slug}`));
const roomIdSet = new Set(CATALOG_ROOMS.map((r) => r.id));
const mediaPathSet = new Set(ALL_MEDIA_ASSETS.map((a) => a.localPath));

for (const cat of MOCK_SERVICE_CATEGORIES) {
  if (categorySlugSet.has(cat.slug)) errors.push(`Duplicate category slug: ${cat.slug}`);
  categorySlugSet.add(cat.slug);
  if (cat.id) {
    if (categoryIdSet.has(cat.id)) errors.push(`Duplicate category ID: ${cat.id}`);
    categoryIdSet.add(cat.id);
  }
  if (!cat.name?.trim() || !cat.nameBn?.trim()) {
    errors.push(`Category missing EN/BN name: ${cat.slug}`);
  }
  if (!cat.shortDescription?.trim() || !cat.shortDescriptionBn?.trim()) {
    errors.push(`Category missing EN/BN description: ${cat.slug}`);
  }
  const diskPath = path.resolve("public", cat.imageSrc.replace(/^\//, ""));
  if (!fs.existsSync(diskPath)) {
    errors.push(`Category image missing on disk: ${cat.slug} -> ${cat.imageSrc}`);
  }
  if (!mediaPathSet.has(cat.imageSrc)) {
    errors.push(`Category image missing attribution in MEDIA_REGISTRY: ${cat.slug} -> ${cat.imageSrc}`);
  }
}

const serviceIdSet = new Set();
const serviceSlugSet = new Set();
const variantIdSet = new Set();
const validPricingModes = new Set(["FIXED", "STARTING_FROM", "INSPECTION", "QUOTE_ONLY"]);

let servicesMissingPhotos = 0;
let servicesMissingTranslations = 0;

for (const svc of MOCK_SAMPLE_SERVICES) {
  if (serviceIdSet.has(svc.id)) errors.push(`Duplicate service ID: ${svc.id}`);
  serviceIdSet.add(svc.id);

  if (serviceSlugSet.has(svc.slug)) errors.push(`Duplicate service slug: ${svc.slug}`);
  serviceSlugSet.add(svc.slug);

  if (!categorySlugSet.has(svc.category)) {
    errors.push(`Invalid primary category "${svc.category}" on service ${svc.slug}`);
  }
  for (const sec of svc.secondaryCategories ?? []) {
    if (!categorySlugSet.has(sec)) {
      errors.push(`Invalid secondary category "${sec}" on service ${svc.slug}`);
    }
    if (sec === svc.category) {
      errors.push(`Redundant secondary category "${sec}" matches primary on ${svc.slug}`);
    }
  }

  if (svc.subcategorySlug && !subcatSlugSet.has(`${svc.category}:${svc.subcategorySlug}`)) {
    errors.push(`Invalid subcategory "${svc.subcategorySlug}" for ${svc.category} on ${svc.slug}`);
  }

  for (const room of svc.rooms ?? []) {
    if (!roomIdSet.has(room)) {
      errors.push(`Invalid room "${room}" on service ${svc.slug}`);
    }
  }

  if (!svc.title?.trim() || !svc.titleBn?.trim() || !svc.summary?.trim() || !svc.summaryBn?.trim()) {
    servicesMissingTranslations++;
    errors.push(`Missing EN/BN title or summary on ${svc.slug}`);
  }

  const diskImg = path.resolve("public", svc.imageSrc.replace(/^\//, ""));
  if (!fs.existsSync(diskImg)) {
    servicesMissingPhotos++;
    errors.push(`Missing service photo on disk: ${svc.slug} -> ${svc.imageSrc}`);
  }
  if (!mediaPathSet.has(svc.imageSrc)) {
    errors.push(`Missing attribution for service image: ${svc.slug} -> ${svc.imageSrc}`);
  }

  const mode = svc.pricingMode ?? (svc.pricingModel === "quote" ? "QUOTE_ONLY" : "FIXED");
  if (!validPricingModes.has(mode)) {
    errors.push(`Invalid pricingMode "${mode}" on ${svc.slug}`);
  }
  if (svc.estimatedMinBDT < 0 || svc.estimatedMaxBDT < 0) {
    errors.push(`Negative price on ${svc.slug}`);
  }
  if (svc.estimatedMaxBDT < svc.estimatedMinBDT) {
    errors.push(`maxPrice < minPrice on ${svc.slug}`);
  }
  if (mode === "QUOTE_ONLY" && (svc.estimatedMinBDT > 0 || svc.estimatedMaxBDT > 0)) {
    errors.push(`QUOTE_ONLY service has non-zero estimate on ${svc.slug}`);
  }

  const localVariantSlugs = new Set();
  for (const v of svc.variants ?? []) {
    if (variantIdSet.has(v.id)) errors.push(`Duplicate variant ID: ${v.id}`);
    variantIdSet.add(v.id);
    if (localVariantSlugs.has(v.slug)) errors.push(`Duplicate variant slug ${v.slug} on ${svc.slug}`);
    localVariantSlugs.add(v.slug);
    if (!v.name?.trim() || !v.nameBn?.trim()) {
      errors.push(`Variant missing EN/BN name on ${svc.slug} -> ${v.slug}`);
    }
    if (v.pricingMode === "QUOTE_ONLY" && v.priceBDT !== null) {
      errors.push(`QUOTE_ONLY variant ${v.id} must have priceBDT=null (never 0)`);
    }
    if (v.priceBDT !== null && v.priceBDT <= 0) {
      errors.push(`Priced variant ${v.id} has non-positive priceBDT=${v.priceBDT}`);
    }
  }
}

// Validate every media asset exists on disk and has attribution
let verifiedMediaSources = 0;
for (const asset of ALL_MEDIA_ASSETS) {
  const disk = path.resolve("public", asset.localPath.replace(/^\//, ""));
  if (!fs.existsSync(disk)) {
    errors.push(`MEDIA_REGISTRY asset missing on disk: ${asset.localPath}`);
  }
  if (!asset.originalSourceUrl || !asset.creator || !asset.license || !asset.altEn || !asset.altBn) {
    errors.push(`MEDIA_REGISTRY asset incomplete metadata: ${asset.localPath}`);
  } else {
    verifiedMediaSources++;
  }
}

// Validate room featured service references
for (const room of CATALOG_ROOMS) {
  if (!categorySlugSet.has(room.primaryCategory)) {
    errors.push(`Room ${room.id} references invalid primaryCategory ${room.primaryCategory}`);
  }
  for (const slug of room.featuredServiceSlugs) {
    if (!serviceSlugSet.has(slug)) {
      errors.push(`Room ${room.id} references unknown service slug: ${slug}`);
    }
  }
}

// Validate search alias rules reference real categories & slugs
for (const rule of SEARCH_ALIAS_RULES) {
  for (const cat of rule.categories ?? []) {
    if (!categorySlugSet.has(cat)) errors.push(`Search rule ${rule.id} invalid category: ${cat}`);
  }
  for (const slug of rule.serviceSlugs ?? []) {
    if (!serviceSlugSet.has(slug)) errors.push(`Search rule ${rule.id} invalid slug: ${slug}`);
  }
}

// Check legacy preserved route and Phase 2 100+ catalog minimum
if (!categorySlugSet.has("ac-repair")) {
  errors.push("Required legacy category slug 'ac-repair' is missing!");
}
if (MOCK_SAMPLE_SERVICES.length < 100) {
  errors.push(`Catalog must contain at least 100 distinct services; found ${MOCK_SAMPLE_SERVICES.length}`);
}

const stats = getCatalogStats();
const globalAliases = SEARCH_ALIAS_RULES.reduce(
  (acc, r) => acc + r.aliases.length + (r.symptoms?.length ?? 0),
  0,
);

console.log("=== NearFix Phase 05 Catalog Validation Summary ===");
console.log(`Total categories: ${stats.totalCategories}`);
console.log(`Total subcategories: ${stats.totalSubcategories}`);
console.log(`Total canonical services: ${stats.totalCanonicalServices}`);
console.log(`Total service variants: ${stats.totalVariants}`);
console.log(`Total rooms: ${stats.totalRooms}`);
console.log(`Total search aliases & symptoms: ${stats.totalSearchAliases + globalAliases}`);
console.log(`Total image assets: ${stats.totalImageAssets}`);
console.log(`Total verified image sources: ${verifiedMediaSources}`);
console.log(`Services with missing photographs: ${servicesMissingPhotos}`);
console.log(`Services missing translations: ${servicesMissingTranslations}`);
console.log(`Services with existing approved starter prices: ${stats.pricedStarterServices}`);
console.log(`Services requiring quotation (QUOTE_ONLY): ${stats.quoteOnlyServices}`);
console.log(`Bookable starter services (AVAILABLE): ${stats.availableServices}`);
console.log(`Services awaiting provider/quote (REQUEST_ONLY): ${stats.requestOnlyServices}`);
console.log(`Unavailable services: ${stats.unavailableServices}`);

if (warnings.length > 0) {
  console.warn("\nWarnings:");
  for (const w of warnings) console.warn(" -", w);
}

if (errors.length > 0) {
  console.error(`\nCatalog validation FAILED with ${errors.length} error(s):`);
  for (const e of errors) console.error(" x", e);
  process.exit(1);
}

console.log("\nCatalog validation PASSED with 0 errors.");
