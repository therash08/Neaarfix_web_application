"use client";

import * as React from "react";
import Link from "next/link";
import {
  Info,
  MagnifyingGlass,
  MapPin,
  SlidersHorizontal,
  X,
} from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { usePublicShell } from "@/components/layout/public-shell-context";
import {
  Button,
  Checkbox,
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  EmptyState,
  LinkButton,
  SearchField,
  Select,
  SkeletonCard,
} from "@/components/ui";
import {
  DEFAULT_CITY_ID,
  getAreasByCity,
  getCityById,
  MOCK_SERVICE_AREAS,
} from "@/data/mock-areas";
import {
  AVAILABILITY_LABELS,
  AVAILABILITY_LABELS_BN,
  MOCK_SAMPLE_SERVICES,
  MOCK_SERVICE_CATEGORIES,
} from "@/data/mock-services";
import {
  PRICING_MODEL_LABELS,
  STANDARD_INSPECTION_FEE_BDT,
} from "@/data/service-pricing";
import {
  matchesServiceMultilingualQuery,
  SEARCH_ALIAS_RULES,
} from "@/i18n/search-aliases";
import { formatBDT } from "@/lib/format";
import type {
  ServiceAvailabilityTier,
  ServiceCategorySlug,
  ServicePricingModel,
} from "@/types/domain";
import { ServiceCard } from "./service-card";

type SortOption = "recommended" | "price-asc" | "price-desc" | "duration-asc";

const AVAILABILITY_TIERS: ServiceAvailabilityTier[] = [
  "same-day",
  "next-day",
  "scheduled",
];

const PRICING_MODELS: ServicePricingModel[] = [
  "fixed",
  "range",
  "starting",
  "inspection",
  "quote",
];

const SUGGESTED_SEARCHES = SEARCH_ALIAS_RULES.slice(0, 6).map((rule) => ({
  id: rule.id,
  en: rule.suggestion.en,
  bn: rule.suggestion.bn,
  queryEn: rule.aliases[1] ?? rule.aliases[0],
  queryBn: rule.aliases.find((a) => /[\u0980-\u09FF]/.test(a)) ?? rule.aliases[0],
}));

export interface ServiceDiscoveryViewProps {
  /** When set, scopes the discovery list to a single category page. */
  lockedCategory?: ServiceCategorySlug;
  /** Optional initial search query (used on /search?q=...). */
  initialQuery?: string;
  /** Optional initial category filter from URL query params. */
  initialCategory?: ServiceCategorySlug | "all";
  /** Optional initial area filter from URL query params. */
  initialArea?: string;
}

export function ServiceDiscoveryView({
  lockedCategory,
  initialQuery = "",
  initialCategory = "all",
  initialArea,
}: ServiceDiscoveryViewProps) {
  const { locale, pick } = useLanguage();
  const { selectedAreaId, setSelectedAreaId } = usePublicShell();

  const city = getCityById(DEFAULT_CITY_ID);
  const cityAreas = React.useMemo(() => getAreasByCity(city.id), [city.id]);

  const validInitialArea =
    initialArea && cityAreas.some((a) => a.id === initialArea)
      ? initialArea
      : "all";

  const [searchQuery, setSearchQuery] = React.useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = React.useState<
    ServiceCategorySlug | "all"
  >(lockedCategory ?? initialCategory);
  const [areaFilter, setAreaFilter] = React.useState<string>(validInitialArea);
  const [availabilityFilters, setAvailabilityFilters] = React.useState<
    ServiceAvailabilityTier[]
  >([]);
  const [pricingFilters, setPricingFilters] = React.useState<
    ServicePricingModel[]
  >([]);
  const [sortBy, setSortBy] = React.useState<SortOption>("recommended");
  const [isRefreshing, setIsRefreshing] = React.useState(false);

  React.useEffect(() => {
    setSearchQuery(initialQuery);
  }, [initialQuery]);

  React.useEffect(() => {
    if (lockedCategory) {
      setSelectedCategory(lockedCategory);
    } else if (initialCategory) {
      setSelectedCategory(initialCategory);
    }
  }, [lockedCategory, initialCategory]);

  React.useEffect(() => {
    if (initialArea && cityAreas.some((a) => a.id === initialArea)) {
      setAreaFilter(initialArea);
      setSelectedAreaId(initialArea);
    }
  }, [initialArea, cityAreas, setSelectedAreaId]);

  const triggerBriefSkeleton = React.useCallback(() => {
    setIsRefreshing(true);
    window.setTimeout(() => setIsRefreshing(false), 140);
  }, []);

  const sortOptions = React.useMemo(
    () => [
      { value: "recommended", label: pick("Recommended", "প্রস্তাবিত") },
      {
        value: "price-asc",
        label: pick("Estimate: Low to high", "খরচ: কম থেকে বেশি"),
      },
      {
        value: "price-desc",
        label: pick("Estimate: High to low", "খরচ: বেশি থেকে কম"),
      },
      {
        value: "duration-asc",
        label: pick("Duration: Shortest first", "সময়: কম থেকে বেশি"),
      },
    ],
    [pick],
  );

  const areaOptions = React.useMemo(
    () => [
      {
        value: "all",
        label: pick(
          "All Sylhet sample neighborhoods",
          "সিলেটের সকল নমুনা এলাকা",
        ),
      },
      ...cityAreas.map((area) => ({
        value: area.id,
        label:
          locale === "bn"
            ? `${area.nameBn}, সিলেট`
            : `${area.name}, Sylhet`,
      })),
    ],
    [cityAreas, locale, pick],
  );

  const toggleAvailability = (tier: ServiceAvailabilityTier) => {
    triggerBriefSkeleton();
    setAvailabilityFilters((prev) =>
      prev.includes(tier)
        ? prev.filter((item) => item !== tier)
        : [...prev, tier],
    );
  };

  const togglePricingModel = (model: ServicePricingModel) => {
    triggerBriefSkeleton();
    setPricingFilters((prev) =>
      prev.includes(model)
        ? prev.filter((item) => item !== model)
        : [...prev, model],
    );
  };

  const handleAreaFilterChange = (nextArea: string) => {
    triggerBriefSkeleton();
    setAreaFilter(nextArea);
    if (nextArea !== "all" && cityAreas.some((a) => a.id === nextArea)) {
      setSelectedAreaId(nextArea);
    }
  };

  const handleResetFilters = () => {
    triggerBriefSkeleton();
    setSearchQuery("");
    if (!lockedCategory) setSelectedCategory("all");
    setAreaFilter("all");
    setAvailabilityFilters([]);
    setPricingFilters([]);
    setSortBy("recommended");
  };

  const filteredServices = React.useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = MOCK_SAMPLE_SERVICES.filter((service) => {
      const effectiveCategory = lockedCategory ?? selectedCategory;
      if (
        effectiveCategory !== "all" &&
        service.category !== effectiveCategory
      ) {
        return false;
      }

      if (
        areaFilter !== "all" &&
        !service.availableAreaIds.includes(areaFilter)
      ) {
        return false;
      }

      if (
        availabilityFilters.length > 0 &&
        !availabilityFilters.includes(service.availabilityTier)
      ) {
        return false;
      }

      if (
        pricingFilters.length > 0 &&
        !pricingFilters.includes(service.pricingModel)
      ) {
        return false;
      }

      if (query) {
        const cat = MOCK_SERVICE_CATEGORIES.find(
          (c) => c.slug === service.category,
        );
        if (
          !matchesServiceMultilingualQuery(service, searchQuery, {
            en: cat?.name ?? "",
            bn: cat?.nameBn ?? "",
          })
        ) {
          return false;
        }
      }

      return true;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") {
      // Keep quote-based services (estimatedMinBDT = 0) after priced items
      sorted.sort((a, b) => {
        const aVal = a.pricingModel === "quote" ? Number.MAX_SAFE_INTEGER : a.estimatedMinBDT;
        const bVal = b.pricingModel === "quote" ? Number.MAX_SAFE_INTEGER : b.estimatedMinBDT;
        return aVal - bVal;
      });
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.estimatedMaxBDT - a.estimatedMaxBDT);
    } else if (sortBy === "duration-asc") {
      sorted.sort((a, b) => a.durationMinutes - b.durationMinutes);
    } else {
      sorted.sort(
        (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)),
      );
    }
    return sorted;
  }, [
    lockedCategory,
    selectedCategory,
    areaFilter,
    availabilityFilters,
    pricingFilters,
    searchQuery,
    sortBy,
  ]);

  const activeFilterCount =
    (areaFilter !== "all" ? 1 : 0) +
    availabilityFilters.length +
    pricingFilters.length +
    (!lockedCategory && selectedCategory !== "all" ? 1 : 0) +
    (searchQuery.trim().length > 0 ? 1 : 0);

  const currentAreaObj = MOCK_SERVICE_AREAS.find((a) => a.id === areaFilter);
  const currentAreaLabel = currentAreaObj
    ? locale === "bn"
      ? currentAreaObj.nameBn
      : currentAreaObj.name
    : null;

  const shellAreaObj =
    MOCK_SERVICE_AREAS.find((a) => a.id === selectedAreaId) ??
    MOCK_SERVICE_AREAS[0];
  const shellAreaLabel =
    locale === "bn" ? shellAreaObj.nameBn : shellAreaObj.name;

  const getAvailabilityText = (tier: ServiceAvailabilityTier) =>
    locale === "bn" ? AVAILABILITY_LABELS_BN[tier] : AVAILABILITY_LABELS[tier];

  const renderFilterControls = () => (
    <div className="space-y-6">
      {/* Sylhet Sample Location Filter */}
      <div>
        <Select
          label={pick(
            "Sylhet neighborhood (sample)",
            "সিলেটের এলাকা (নমুনা)",
          )}
          value={areaFilter}
          onValueChange={handleAreaFilterChange}
          options={areaOptions}
        />
        {areaFilter === "all" ? (
          <button
            type="button"
            onClick={() => handleAreaFilterChange(selectedAreaId)}
            className="mt-2 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-brand-ink hover:underline"
          >
            <MapPin size={13} aria-hidden={true} />
            <span>
              {pick(
                `Filter to ${shellAreaLabel}, Sylhet`,
                `${shellAreaLabel}, সিলেট অনুযায়ী ফিল্টার করুন`,
              )}
            </span>
          </button>
        ) : null}
        <p className="mt-2 text-[11px] leading-relaxed text-fg-muted">
          {pick(
            "Sample Sylhet location choices — does not confirm live technician coverage.",
            "সিলেটের নমুনা এলাকা — তাৎক্ষণিক টেকনিশিয়ান উপস্থিতি নিশ্চিত করে না।",
          )}
        </p>
      </div>

      {/* Pricing Type Filter */}
      <fieldset className="border-t border-border-subtle pt-5">
        <legend className="text-xs font-semibold uppercase tracking-[0.07em] text-fg-primary">
          {pick("Pricing type", "মূল্যের ধরন")}
        </legend>
        <div className="mt-3 space-y-2.5">
          {PRICING_MODELS.map((model) => (
            <Checkbox
              key={model}
              label={PRICING_MODEL_LABELS[model][locale]}
              checked={pricingFilters.includes(model)}
              onCheckedChange={() => togglePricingModel(model)}
            />
          ))}
        </div>
      </fieldset>

      {/* Scheduling Tier Filter */}
      <fieldset className="border-t border-border-subtle pt-5">
        <legend className="text-xs font-semibold uppercase tracking-[0.07em] text-fg-primary">
          {pick("Scheduling tier", "সময়সূচির ধরন")}
        </legend>
        <div className="mt-3 space-y-2.5">
          {AVAILABILITY_TIERS.map((tier) => (
            <Checkbox
              key={tier}
              label={getAvailabilityText(tier)}
              checked={availabilityFilters.includes(tier)}
              onCheckedChange={() => toggleAvailability(tier)}
            />
          ))}
        </div>
      </fieldset>

      {/* Category Filter */}
      {!lockedCategory ? (
        <div className="border-t border-border-subtle pt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.07em] text-fg-primary">
            {pick("Categories", "ক্যাটাগরি")}
          </p>
          <div className="mt-2.5 flex flex-col gap-0.5">
            <button
              type="button"
              onClick={() => {
                triggerBriefSkeleton();
                setSelectedCategory("all");
              }}
              className={`flex cursor-pointer items-center justify-between rounded-[var(--radius-sm)] px-2.5 py-1.5 text-left text-sm transition-colors duration-150 ${
                selectedCategory === "all"
                  ? "bg-brand-subtle font-medium text-brand-ink"
                  : "text-fg-secondary hover:bg-subtle hover:text-fg-primary"
              }`}
            >
              <span>{pick("All categories", "সকল ক্যাটাগরি")}</span>
              <span className="font-mono text-xs text-fg-muted">
                {MOCK_SAMPLE_SERVICES.length}
              </span>
            </button>
            {MOCK_SERVICE_CATEGORIES.map((category) => {
              const count = MOCK_SAMPLE_SERVICES.filter(
                (s) => s.category === category.slug,
              ).length;
              const isSelected = selectedCategory === category.slug;
              return (
                <button
                  key={category.slug}
                  type="button"
                  onClick={() => {
                    triggerBriefSkeleton();
                    setSelectedCategory(category.slug);
                  }}
                  className={`flex cursor-pointer items-center justify-between rounded-[var(--radius-sm)] px-2.5 py-1.5 text-left text-sm transition-colors duration-150 ${
                    isSelected
                      ? "bg-brand-subtle font-medium text-brand-ink"
                      : "text-fg-secondary hover:bg-subtle hover:text-fg-primary"
                  }`}
                >
                  <span>
                    {locale === "bn" ? category.nameBn : category.name}
                  </span>
                  <span className="font-mono text-xs text-fg-muted">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {activeFilterCount > 0 ? (
        <div className="border-t border-border-subtle pt-4">
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={handleResetFilters}
          >
            {pick("Reset all filters", "সব ফিল্টার মুছুন")}
          </Button>
        </div>
      ) : null}
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Editorial Category Tab Rail (Borderless Hairline Underline — No Boxed Pills) */}
      <nav
        aria-label={pick("Service categories", "সার্ভিস ক্যাটাগরি")}
        className="-mb-px flex items-center gap-6 overflow-x-auto border-b border-border-subtle"
      >
        <Link
          href="/services"
          className={`shrink-0 border-b-2 pb-3 text-sm font-medium transition-colors duration-150 ${
            !lockedCategory
              ? "border-brand text-fg-primary"
              : "border-transparent text-fg-secondary hover:text-fg-primary"
          }`}
        >
          {pick("All Services", "সকল সার্ভিস")}
        </Link>
        {MOCK_SERVICE_CATEGORIES.map((cat) => {
          const isCurrentPage = lockedCategory === cat.slug;
          return (
            <Link
              key={cat.slug}
              href={`/services/category/${cat.slug}`}
              className={`shrink-0 border-b-2 pb-3 text-sm font-medium transition-colors duration-150 ${
                isCurrentPage
                  ? "border-brand text-fg-primary"
                  : "border-transparent text-fg-secondary hover:text-fg-primary"
              }`}
            >
              {locale === "bn" ? cat.nameBn : cat.name}
            </Link>
          );
        })}
      </nav>

      {/* Transparent Demonstration Pricing Notice (Quiet Hairline Strip) */}
      <div className="flex items-start gap-3 border-l-2 border-brand bg-subtle/75 py-3 pr-4 pl-4 text-xs leading-relaxed text-fg-secondary">
        <Info
          size={15}
          className="mt-0.5 shrink-0 text-brand-ink"
          aria-hidden={true}
        />
        <p>
          <strong className="font-semibold text-fg-primary">
            {pick(
              "Starter demonstration estimates (BDT):",
              "প্রাথমিক নমুনা মূল্য (৳):",
            )}
          </strong>{" "}
          {pick(
            `Materials and replacement parts are excluded unless noted. Standard inspection is ${formatBDT(STANDARD_INSPECTION_FEE_BDT)} and is never charged twice when included in an approved service. Any additional work requires your approval first.`,
            `উল্লেখ না থাকলে যন্ত্রাংশ ও উপকরণ আলাদা। সাধারণ পরিদর্শন ফি ${formatBDT(STANDARD_INSPECTION_FEE_BDT)}, যা অনুমোদিত সার্ভিসে অন্তর্ভুক্ত থাকলে দুইবার নেওয়া হয় না। অতিরিক্ত যেকোনো কাজে আপনার সম্মতি প্রয়োজন।`,
          )}
        </p>
      </div>

      {/* Main Split: Desktop Sidebar Filters + Results */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Desktop Filter Sidebar (Warm Cream Surface, Borderless) */}
        <aside
          aria-label={pick("Service filters", "সার্ভিস ফিল্টার")}
          className="hidden lg:col-span-3 lg:block"
        >
          <div className="sticky top-24 rounded-[var(--radius-lg)] bg-surface p-6">
            <div className="mb-5 flex items-center justify-between border-b border-border-subtle pb-3">
              <h2 className="text-sm font-semibold text-fg-primary">
                {pick("Refine services", "ফিল্টার করুন")}
              </h2>
              {activeFilterCount > 0 ? (
                <span className="font-mono text-xs font-medium text-brand-ink">
                  {activeFilterCount}
                </span>
              ) : null}
            </div>
            {renderFilterControls()}
          </div>
        </aside>

        {/* Results Column */}
        <div className="space-y-6 lg:col-span-9">
          {/* Search + Mobile Filter Trigger + Sort Bar */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex-1">
              <SearchField
                aria-label={pick(
                  "Search services in English, Bengali, or Banglish",
                  "ইংরেজি, বাংলা বা বাংলিশে সেবা খুঁজুন",
                )}
                placeholder={pick(
                  "Search AC service, ফ্যান চলে না, pani mistiri, bathroom cleaning...",
                  "এসি সার্ভিসিং, ফ্যান ঘুরে না, পানির মিস্ত্রি, বাথরুম পরিষ্কার...",
                )}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onClear={() => setSearchQuery("")}
              />
            </div>

            <div className="flex items-center gap-2.5">
              {/* Improved Mobile Filter Drawer */}
              <div className="lg:hidden">
                <Drawer>
                  <DrawerTrigger asChild>
                    <Button
                      variant="outline"
                      leftIcon={
                        <SlidersHorizontal size={16} aria-hidden={true} />
                      }
                    >
                      {pick("Filters", "ফিল্টার")}
                      {activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
                    </Button>
                  </DrawerTrigger>
                  <DrawerContent side="right">
                    <DrawerHeader>
                      <DrawerTitle>
                        {pick(
                          "Refine Sylhet services",
                          "সিলেটের সার্ভিস ফিল্টার",
                        )}
                      </DrawerTitle>
                    </DrawerHeader>
                    <DrawerBody>{renderFilterControls()}</DrawerBody>
                    <DrawerFooter className="flex items-center gap-2">
                      {activeFilterCount > 0 ? (
                        <Button
                          variant="outline"
                          onClick={handleResetFilters}
                          className="shrink-0"
                        >
                          {pick("Reset", "রিসেট")}
                        </Button>
                      ) : null}
                      <DrawerClose asChild>
                        <Button className="w-full">
                          {pick(
                            `Show ${filteredServices.length} ${filteredServices.length === 1 ? "service" : "services"}`,
                            `${filteredServices.length}টি সার্ভিস দেখুন`,
                          )}
                        </Button>
                      </DrawerClose>
                    </DrawerFooter>
                  </DrawerContent>
                </Drawer>
              </div>

              <div className="min-w-0 flex-1 sm:min-w-[200px] sm:flex-none">
                <Select
                  aria-label={pick("Sort services", "সার্ভিস সাজান")}
                  value={sortBy}
                  onValueChange={(v) => setSortBy(v as SortOption)}
                  options={sortOptions}
                />
              </div>
            </div>
          </div>

          {/* Result Count & Removable Active Filter Chips */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-fg-muted">
            <p role="status" aria-live="polite">
              {pick("Showing", "দেখানো হচ্ছে")}{" "}
              <span className="font-semibold text-fg-primary">
                {filteredServices.length}
              </span>{" "}
              {pick(
                filteredServices.length === 1 ? "service" : "services",
                "টি সার্ভিস",
              )}
              {currentAreaLabel
                ? pick(
                    ` · Sample area: ${currentAreaLabel}, Sylhet`,
                    ` · নমুনা এলাকা: ${currentAreaLabel}, সিলেট`,
                  )
                : pick(" · Sylhet City", " · সিলেট সিটি")}
              {searchQuery.trim()
                ? pick(
                    ` matching "${searchQuery.trim()}"`,
                    ` — "${searchQuery.trim()}"`,
                  )
                : ""}
            </p>

            {activeFilterCount > 0 ? (
              <div className="flex flex-wrap items-center gap-1.5">
                {currentAreaLabel ? (
                  <button
                    type="button"
                    onClick={() => handleAreaFilterChange("all")}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-[var(--radius-sm)] bg-subtle px-2.5 py-1 text-xs text-fg-primary hover:bg-muted"
                  >
                    <span>
                      {pick("Area:", "এলাকা:")} {currentAreaLabel}
                    </span>
                    <X size={12} aria-hidden={true} />
                  </button>
                ) : null}

                {pricingFilters.map((model) => (
                  <button
                    key={model}
                    type="button"
                    onClick={() => togglePricingModel(model)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-[var(--radius-sm)] bg-subtle px-2.5 py-1 text-xs text-fg-primary hover:bg-muted"
                  >
                    <span>{PRICING_MODEL_LABELS[model][locale]}</span>
                    <X size={12} aria-hidden={true} />
                  </button>
                ))}

                {availabilityFilters.map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => toggleAvailability(tier)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-[var(--radius-sm)] bg-subtle px-2.5 py-1 text-xs text-fg-primary hover:bg-muted"
                  >
                    <span>{getAvailabilityText(tier)}</span>
                    <X size={12} aria-hidden={true} />
                  </button>
                ))}

                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="ml-1 cursor-pointer text-xs font-medium text-brand-ink hover:underline"
                >
                  {pick("Clear all", "সব মুছুন")}
                </button>
              </div>
            ) : null}
          </div>

          {/* Quick Multilingual Search Suggestions */}
          {!searchQuery ? (
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="font-medium text-fg-muted">
                {pick("Try searching:", "জনপ্রিয় অনুসন্ধান:")}
              </span>
              {SUGGESTED_SEARCHES.map((term) => (
                <button
                  key={term.id}
                  type="button"
                  onClick={() =>
                    setSearchQuery(locale === "bn" ? term.queryBn : term.queryEn)
                  }
                  className="cursor-pointer rounded-full border border-border-subtle bg-surface px-2.5 py-1 text-fg-secondary transition-colors duration-150 hover:border-brand-border hover:bg-brand-wash hover:text-brand-ink"
                >
                  {locale === "bn" ? term.bn : term.en}
                </button>
              ))}
            </div>
          ) : null}

          {/* Loading Skeletons / Service Grid / Empty State */}
          {isRefreshing ? (
            <div
              aria-busy="true"
              aria-label={pick(
                "Updating service results",
                "সার্ভিস তালিকা হালনাগাদ হচ্ছে",
              )}
              className="grid grid-cols-1 gap-6 sm:grid-cols-2"
            >
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </div>
          ) : filteredServices.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {filteredServices.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<MagnifyingGlass size={22} aria-hidden={true} />}
              title={pick(
                "No services found.",
                "কোনো সেবা পাওয়া যায়নি।",
              )}
              description={pick(
                "Try another keyword in English, বাংলা, or Banglish (e.g. fan ghure na, pani mistiri), or reset your filters.",
                "ইংরেজি, বাংলা বা বাংলিশে অন্য শব্দ লিখে খুঁজুন অথবা নিচের সাধারণ সেবাগুলো বেছে নিন।",
              )}
              action={
                <div className="flex flex-col items-center gap-4">
                  <div className="flex flex-wrap justify-center gap-2">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={handleResetFilters}
                    >
                      {pick("Reset Filters", "ফিল্টার রিসেট করুন")}
                    </Button>
                    {lockedCategory ? (
                      <LinkButton href="/services" variant="outline" size="sm">
                        {pick("All Services", "সকল সেবা")}
                      </LinkButton>
                    ) : null}
                  </div>
                  <div className="flex flex-wrap justify-center gap-1.5 text-xs">
                    {SUGGESTED_SEARCHES.map((term) => (
                      <button
                        key={term.id}
                        type="button"
                        onClick={() => {
                          setAreaFilter("all");
                          setAvailabilityFilters([]);
                          setPricingFilters([]);
                          setSearchQuery(
                            locale === "bn" ? term.queryBn : term.queryEn,
                          );
                        }}
                        className="cursor-pointer rounded-[var(--radius-sm)] bg-subtle px-2.5 py-1 text-fg-secondary transition-colors duration-150 hover:bg-muted hover:text-fg-primary"
                      >
                        {locale === "bn" ? term.bn : term.en}
                      </button>
                    ))}
                  </div>
                </div>
              }
            />
          )}
        </div>
      </div>
    </div>
  );
}
