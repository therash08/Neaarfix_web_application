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
  Badge,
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
import type {
  ServiceAvailabilityTier,
  ServiceCategorySlug,
} from "@/types/domain";
import { ServiceCard } from "./service-card";

type SortOption = "recommended" | "price-asc" | "price-desc" | "duration-asc";

const AVAILABILITY_TIERS: ServiceAvailabilityTier[] = [
  "same-day",
  "next-day",
  "scheduled",
];

const SUGGESTED_SEARCHES = [
  "Split AC",
  "Switchboard",
  "Sink leak",
  "Deep cleaning",
  "Carpentry",
  "Pest control",
];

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
  const [sortBy, setSortBy] = React.useState<SortOption>("recommended");
  const [isRefreshing, setIsRefreshing] = React.useState(false);

  // Sync URL query updates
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
    window.setTimeout(() => setIsRefreshing(false), 150);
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

      if (query) {
        const haystack = [
          service.title,
          service.titleBn,
          service.summary,
          service.detailedDescription,
          service.category,
          ...service.included,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.estimatedMinBDT - b.estimatedMinBDT);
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
    searchQuery,
    sortBy,
  ]);

  const activeFilterCount =
    (areaFilter !== "all" ? 1 : 0) +
    availabilityFilters.length +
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
        <p className="mt-2 flex items-start gap-1.5 text-[11px] leading-relaxed text-fg-muted">
          <Info size={13} className="mt-0.5 shrink-0" aria-hidden={true} />
          <span>
            {pick(
              "Sample Sylhet location choices — not verified live technician coverage.",
              "সিলেটের নমুনা এলাকা — তাৎক্ষণিক টেকনিশিয়ান উপস্থিতি নিশ্চিত করে না।",
            )}
          </span>
        </p>
      </div>

      {/* Scheduling Tier Filter (Mock Data Supported Only) */}
      <fieldset className="border-t border-border-subtle pt-5">
        <legend className="text-sm font-medium text-fg-primary">
          {pick("Sample scheduling tier", "নমুনা সময়সূচি")}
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
          <p className="text-sm font-medium text-fg-primary">
            {pick("Categories", "ক্যাটাগরি")}
          </p>
          <div className="mt-2.5 flex flex-col gap-1">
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
    <div className="space-y-7">
      {/* Category Quick-Navigation Strip (All 8 Categories) */}
      <nav
        aria-label={pick("Service categories", "সার্ভিস ক্যাটাগরি")}
        className="flex items-center gap-2 overflow-x-auto border-b border-border-subtle pb-4"
      >
        <Link
          href="/services"
          className={`shrink-0 rounded-[var(--radius-md)] border px-3 py-1.5 text-sm font-medium transition-colors duration-150 ${
            !lockedCategory
              ? "border-brand bg-brand-subtle text-brand-ink"
              : "border-border-subtle bg-surface text-fg-secondary hover:border-border-strong hover:text-fg-primary"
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
              className={`shrink-0 rounded-[var(--radius-md)] border px-3 py-1.5 text-sm font-medium transition-colors duration-150 ${
                isCurrentPage
                  ? "border-brand bg-brand-subtle text-brand-ink"
                  : "border-border-subtle bg-surface text-fg-secondary hover:border-border-strong hover:text-fg-primary"
              }`}
            >
              {locale === "bn" ? cat.nameBn : cat.name}
            </Link>
          );
        })}
      </nav>

      {/* Main Split: Desktop Sidebar Filters + Results */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Desktop Filter Sidebar */}
        <aside
          aria-label={pick("Service filters", "সার্ভিস ফিল্টার")}
          className="hidden lg:col-span-3 lg:block"
        >
          <div className="sticky top-24 rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-5">
            <div className="mb-4 flex items-center justify-between border-b border-border-subtle pb-3">
              <h2 className="text-sm font-semibold text-fg-primary">
                {pick("Filters", "ফিল্টার")}
              </h2>
              {activeFilterCount > 0 ? (
                <Badge variant="brand">
                  {pick(
                    `${activeFilterCount} active`,
                    `${activeFilterCount}টি সক্রিয়`,
                  )}
                </Badge>
              ) : null}
            </div>
            {renderFilterControls()}
          </div>
        </aside>

        {/* Results Column */}
        <div className="space-y-5 lg:col-span-9">
          {/* Search + Mobile Filter Trigger + Sort Bar */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex-1">
              <SearchField
                aria-label={pick(
                  "Filter services by keyword",
                  "কীওয়ার্ড দিয়ে সার্ভিস খুঁজুন",
                )}
                placeholder={pick(
                  "Search AC servicing, carpentry, pest control, switchboard...",
                  "এসি সার্ভিসিং, কার্পেন্ট্রি, পেস্ট কন্ট্রোল, সুইচবোর্ড খুঁজুন...",
                )}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onClear={() => setSearchQuery("")}
              />
            </div>

            <div className="flex items-center gap-2.5">
              {/* Mobile Filter Drawer */}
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
                        {pick("Filter Sylhet services", "সিলেটের সার্ভিস ফিল্টার")}
                      </DrawerTitle>
                    </DrawerHeader>
                    <DrawerBody>{renderFilterControls()}</DrawerBody>
                    <DrawerFooter>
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

              <div className="min-w-0 flex-1 sm:min-w-[196px] sm:flex-none">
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
              <span className="font-medium text-fg-primary">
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
                    className="inline-flex cursor-pointer items-center gap-1 rounded-[var(--radius-sm)] border border-border-default bg-surface px-2 py-1 text-xs text-fg-primary hover:border-border-strong"
                  >
                    <span>
                      {pick("Area:", "এলাকা:")} {currentAreaLabel}
                    </span>
                    <X size={12} aria-hidden={true} />
                  </button>
                ) : null}

                {availabilityFilters.map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => toggleAvailability(tier)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-[var(--radius-sm)] border border-border-default bg-surface px-2 py-1 text-xs text-fg-primary hover:border-border-strong"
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

          {/* Accessible Loading Skeletons / Service Grid / Empty State */}
          {isRefreshing ? (
            <div
              aria-busy="true"
              aria-label={pick(
                "Updating service results",
                "সার্ভিস তালিকা হালনাগাদ হচ্ছে",
              )}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2"
            >
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </div>
          ) : filteredServices.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {filteredServices.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<MagnifyingGlass size={22} aria-hidden={true} />}
              title={pick(
                "No matching home services found",
                "কোনো মিল থাকা সার্ভিস পাওয়া যায়নি",
              )}
              description={pick(
                "Try a broader keyword, clear a scheduling filter, or pick one of the common Sylhet service searches below.",
                "অন্য কীওয়ার্ড চেষ্টা করুন, ফিল্টার মুছুন অথবা নিচের সাধারণ সার্ভিসগুলো থেকে একটি বেছে নিন।",
              )}
              action={
                <div className="flex flex-col items-center gap-4">
                  <div className="flex flex-wrap justify-center gap-2">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={handleResetFilters}
                    >
                      {pick("Reset filters", "ফিল্টার রিসেট করুন")}
                    </Button>
                    {lockedCategory ? (
                      <LinkButton href="/services" variant="outline" size="sm">
                        {pick("Browse all services", "সকল সার্ভিস দেখুন")}
                      </LinkButton>
                    ) : null}
                  </div>
                  <div className="flex flex-wrap justify-center gap-1.5 text-xs">
                    {SUGGESTED_SEARCHES.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => {
                          setAreaFilter("all");
                          setAvailabilityFilters([]);
                          setSearchQuery(term);
                        }}
                        className="cursor-pointer rounded-[var(--radius-sm)] border border-border-subtle bg-subtle px-2.5 py-1 text-fg-secondary transition-colors duration-150 hover:border-border-strong hover:text-fg-primary"
                      >
                        {term}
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
