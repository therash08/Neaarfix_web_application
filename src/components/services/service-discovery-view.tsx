"use client";

import * as React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ChevronDown,
  ChevronUp,
  Grid2x2,
  Info,
  List as ListIcon,
  MapPin,
  Search,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { useDemoMarketplace } from "@/components/demo/demo-marketplace-provider";
import { useLanguage } from "@/components/i18n/language-provider";
import { usePublicShell } from "@/components/layout/public-shell-context";
import { CategoryCard } from "@/components/shared/CategoryCard";
import {
  Accordion,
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
  CATALOG_ROOMS,
  getCategoryBySlug,
  getCategoryDefinition,
  getServicesInCategory,
  getSubcategoriesForCategory,
  MOCK_SAMPLE_SERVICES,
  MOCK_SERVICE_CATEGORIES,
} from "@/data/mock-services";
import { STANDARD_INSPECTION_FEE_BDT } from "@/data/service-pricing";
import {
  highlightSearchText,
  QUICK_SEARCH_CHIPS,
  searchServices,
} from "@/lib/search";
import { getEffectiveCatalogServices } from "@/lib/demo-marketplace";
import { getSortableMaxPrice, getSortableMinPrice } from "@/lib/pricing";
import { cn } from "@/lib/cn";
import { formatBDT, formatLocalizedNumber } from "@/lib/format";
import type {
  RoomId,
  ServiceCategorySlug,
  ServiceFulfillmentState,
  ServicePricingMode,
} from "@/types/domain";
import { CustomServiceRequest } from "./custom-service-request";
import { RecentlyViewedServices } from "./recently-viewed";
import { ServiceCard } from "./service-card";
import { ServiceCardsDiagnostics } from "./service-cards-diagnostics";
import cardStyles from "./service-card.module.css";
import { ServiceProblemFinder } from "./service-problem-finder";

type SortOption =
  | "relevance"
  | "featured"
  | "price-asc"
  | "price-desc"
  | "duration-asc"
  | "alpha-asc";

type DurationFilter = "all" | "quick" | "standard" | "extended";

const PAGE_SIZE = 12;
const RECENT_SEARCH_KEY = "nearfix_recent_searches_v1";

const PRICING_MODE_OPTIONS: Array<{
  value: ServicePricingMode;
  en: string;
  bn: string;
}> = [
  { value: "FIXED", en: "Fixed Starter Estimate", bn: "নির্ধারিত প্রাথমিক মূল্য" },
  { value: "STARTING_FROM", en: "Starting From", bn: "শুরু মূল্য" },
  { value: "INSPECTION", en: "Inspection / Diagnosis", bn: "পরিদর্শন / ডায়াগনসিস" },
  { value: "QUOTE_ONLY", en: "Request Quote", bn: "কোটেশন ভিত্তিক" },
];

const FULFILLMENT_OPTIONS: Array<{
  value: ServiceFulfillmentState;
  en: string;
  bn: string;
}> = [
  { value: "AVAILABLE", en: "Bookable Starter Services", bn: "বুকিংযোগ্য প্রাথমিক সেবা" },
  { value: "REQUEST_ONLY", en: "Quote / Request Only", bn: "কোটেশন / অনুরোধ ভিত্তিক" },
];

const POPULAR_SEARCHES = QUICK_SEARCH_CHIPS.map((chip, idx) => ({
  id: `quick-${idx}`,
  en: chip.en,
  bn: chip.bn,
  queryEn: chip.queryEn,
  queryBn: chip.queryBn,
}));

export interface ServiceDiscoveryViewProps {
  lockedCategory?: ServiceCategorySlug;
  initialQuery?: string;
  initialCategory?: ServiceCategorySlug | "all";
  initialArea?: string;
  initialRoom?: RoomId | "all";
  initialPricingMode?: ServicePricingMode;
}

export function ServiceDiscoveryView({
  lockedCategory,
  initialQuery = "",
  initialCategory = "all",
  initialArea,
  initialRoom = "all",
  initialPricingMode,
}: ServiceDiscoveryViewProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { mode, locale, pick } = useLanguage();
  const { state: marketplace } = useDemoMarketplace();
  const { setSelectedAreaId } = usePublicShell();
  const effectiveServices = React.useMemo(
    () =>
      getEffectiveCatalogServices(
        MOCK_SAMPLE_SERVICES,
        marketplace.serviceOverrides,
      ),
    [marketplace.serviceOverrides],
  );

  const city = getCityById(DEFAULT_CITY_ID);
  const cityAreas = React.useMemo(() => getAreasByCity(city.id), [city.id]);

  const validInitialArea =
    initialArea && cityAreas.some((a) => a.id === initialArea)
      ? initialArea
      : "all";

  const [searchQuery, setSearchQuery] = React.useState(
    searchParams.get("q") ?? initialQuery,
  );
  const [debouncedQuery, setDebouncedQuery] = React.useState(
    searchParams.get("q") ?? initialQuery,
  );
  const [selectedCategory, setSelectedCategory] = React.useState<
    ServiceCategorySlug | "all"
  >(
    lockedCategory ??
      (getCategoryBySlug(searchParams.get("category") ?? "")
        ? (searchParams.get("category") as ServiceCategorySlug)
        : initialCategory),
  );
  const [selectedSubcategory, setSelectedSubcategory] = React.useState<string>(
    searchParams.get("sub") ?? "all",
  );
  const [selectedRoom, setSelectedRoom] = React.useState<RoomId | "all">(
    (searchParams.get("room") as RoomId | null) ?? initialRoom,
  );
  const [areaFilter, setAreaFilter] = React.useState<string>(
    searchParams.get("area") ?? validInitialArea,
  );
  const [pricingModes, setPricingModes] = React.useState<ServicePricingMode[]>(
    () => {
      const fromUrl = searchParams.get("pricing");
      if (
        fromUrl &&
        ["FIXED", "STARTING_FROM", "INSPECTION", "QUOTE_ONLY"].includes(fromUrl)
      ) {
        return [fromUrl as ServicePricingMode];
      }
      return initialPricingMode ? [initialPricingMode] : [];
    },
  );
  const [fulfillmentFilters, setFulfillmentFilters] = React.useState<
    ServiceFulfillmentState[]
  >([]);
  const [durationFilter, setDurationFilter] =
    React.useState<DurationFilter>("all");
  const [sortBy, setSortBy] = React.useState<SortOption>(
    (searchParams.get("sort") as SortOption | null) ?? "relevance",
  );
  const [viewMode, setViewMode] = React.useState<"grid" | "list">("grid");
  const [showAllCategories, setShowAllCategories] = React.useState(false);
  const [showAllSidebarCategories, setShowAllSidebarCategories] =
    React.useState(false);
  const [visibleCount, setVisibleCount] = React.useState(PAGE_SIZE);
  const [isRefreshing, setIsRefreshing] = React.useState(false);
  const [showSuggestions, setShowSuggestions] = React.useState(false);
  const [activeSuggestionIdx, setActiveSuggestionIdx] = React.useState(-1);
  const [recentSearches, setRecentSearches] = React.useState<string[]>([]);
  const [customProblemDraft, setCustomProblemDraft] = React.useState("");

  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(RECENT_SEARCH_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setRecentSearches(parsed.slice(0, 5));
      }
    } catch {
      // ignore
    }
  }, []);

  const saveRecentSearch = React.useCallback((term: string) => {
    const clean = term.trim();
    if (clean.length < 2) return;
    setRecentSearches((prev) => {
      const next = [clean, ...prev.filter((t) => t !== clean)].slice(0, 5);
      try {
        window.localStorage.setItem(RECENT_SEARCH_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const clearRecentSearches = () => {
    setRecentSearches([]);
    try {
      window.localStorage.removeItem(RECENT_SEARCH_KEY);
    } catch {
      // ignore
    }
  };

  // Debounce search query for smooth typing over 120+ services
  React.useEffect(() => {
    const t = window.setTimeout(() => setDebouncedQuery(searchQuery), 160);
    return () => window.clearTimeout(t);
  }, [searchQuery]);

  // Sync URL query params into state when navigating via browser Back/Forward
  React.useEffect(() => {
    const urlQ = searchParams.get("q") ?? "";
    const urlCat = searchParams.get("category");
    const urlRoom = searchParams.get("room") as RoomId | null;
    const urlArea = searchParams.get("area");
    if (urlQ !== searchQuery && document.activeElement?.getAttribute("role") !== "combobox") {
      setSearchQuery(urlQ);
      setDebouncedQuery(urlQ);
    }
    if (!lockedCategory) {
      const resolvedCat =
        urlCat && getCategoryBySlug(urlCat)
          ? (urlCat as ServiceCategorySlug)
          : "all";
      if (resolvedCat !== selectedCategory) setSelectedCategory(resolvedCat);
    }
    const resolvedRoom = urlRoom ?? "all";
    if (resolvedRoom !== selectedRoom) setSelectedRoom(resolvedRoom);
    const resolvedArea = urlArea ?? "all";
    if (resolvedArea !== areaFilter && urlArea !== null) setAreaFilter(resolvedArea);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const debugCardsEnabled = searchParams.get("debugCards") === "1";

  // Sync key filters cleanly to URL query params for shareable URLs & Back/Forward
  React.useEffect(() => {
    const params = new URLSearchParams();
    if (debouncedQuery.trim()) params.set("q", debouncedQuery.trim());
    if (!lockedCategory && selectedCategory !== "all") {
      params.set("category", selectedCategory);
    }
    if (selectedSubcategory !== "all") params.set("sub", selectedSubcategory);
    if (selectedRoom !== "all") params.set("room", selectedRoom);
    if (areaFilter !== "all") params.set("area", areaFilter);
    if (pricingModes.length === 1) params.set("pricing", pricingModes[0]);
    if (sortBy !== "relevance") params.set("sort", sortBy);
    if (debugCardsEnabled) params.set("debugCards", "1");

    const qs = params.toString();
    const nextUrl = qs ? `${pathname}?${qs}` : pathname;
    const currentQs = searchParams.toString();
    const currentUrl = currentQs ? `${pathname}?${currentQs}` : pathname;
    if (nextUrl !== currentUrl) {
      router.replace(nextUrl, { scroll: false });
    }
  }, [
    debouncedQuery,
    selectedCategory,
    selectedSubcategory,
    selectedRoom,
    areaFilter,
    pricingModes,
    sortBy,
    lockedCategory,
    pathname,
    router,
    searchParams,
    debugCardsEnabled,
  ]);

  const effectiveCategory = lockedCategory ?? selectedCategory;
  const activeCategoryDef =
    effectiveCategory !== "all"
      ? getCategoryDefinition(effectiveCategory)
      : undefined;
  const activeSubcategories = React.useMemo(
    () =>
      effectiveCategory !== "all"
        ? getSubcategoriesForCategory(effectiveCategory)
        : [],
    [effectiveCategory],
  );

  const categoryLookup = React.useMemo(() => {
    const map = new Map<ServiceCategorySlug, { en: string; bn: string }>();
    for (const c of MOCK_SERVICE_CATEGORIES) {
      map.set(c.slug, { en: c.name, bn: c.nameBn });
    }
    return map;
  }, []);

  const triggerBriefSkeleton = React.useCallback(() => {
    setVisibleCount(PAGE_SIZE);
    setIsRefreshing(true);
    window.setTimeout(() => setIsRefreshing(false), 120);
  }, []);

  // Live ranked suggestions for search dropdown
  const liveSuggestions = React.useMemo(() => {
    const q = debouncedQuery.trim();
    if (q.length < 2) return [];
    return searchServices(effectiveServices, q, categoryLookup, 6).map(
      (x) => x.service,
    );
  }, [debouncedQuery, categoryLookup, effectiveServices]);

  const filteredServices = React.useMemo(() => {
    const q = debouncedQuery.trim();
    const basePool = effectiveServices.filter((service) => {
      if (effectiveCategory !== "all") {
        const matchesCat =
          service.category === effectiveCategory ||
          (service.secondaryCategories?.includes(effectiveCategory) ?? false);
        if (!matchesCat) return false;
      }

      if (
        selectedSubcategory !== "all" &&
        service.subcategorySlug !== selectedSubcategory
      ) {
        return false;
      }

      if (
        selectedRoom !== "all" &&
        !(service.rooms?.includes(selectedRoom) ?? false)
      ) {
        return false;
      }

      if (
        areaFilter !== "all" &&
        !service.availableAreaIds.includes(areaFilter)
      ) {
        return false;
      }

      const svcPricingMode: ServicePricingMode =
        service.pricingMode ??
        (service.pricingModel === "quote" ? "QUOTE_ONLY" : "FIXED");
      if (pricingModes.length > 0 && !pricingModes.includes(svcPricingMode)) {
        return false;
      }

      const svcFulfillment: ServiceFulfillmentState =
        service.fulfillmentState ??
        (svcPricingMode === "QUOTE_ONLY" ? "REQUEST_ONLY" : "AVAILABLE");
      if (
        fulfillmentFilters.length > 0 &&
        !fulfillmentFilters.includes(svcFulfillment)
      ) {
        return false;
      }

      if (durationFilter === "quick" && service.durationMinutes > 45) return false;
      if (
        durationFilter === "standard" &&
        (service.durationMinutes <= 45 || service.durationMinutes > 90)
      ) {
        return false;
      }
      if (durationFilter === "extended" && service.durationMinutes <= 90) return false;
      return true;
    });

    const scored = searchServices(basePool, q, categoryLookup);

    if (sortBy === "price-asc") {
      // Never treat quote-only services as ৳0 / free — always place after priced services
      scored.sort(
        (a, b) => getSortableMinPrice(a.service) - getSortableMinPrice(b.service),
      );
    } else if (sortBy === "price-desc") {
      scored.sort(
        (a, b) => getSortableMaxPrice(b.service) - getSortableMaxPrice(a.service),
      );
    } else if (sortBy === "duration-asc") {
      scored.sort(
        (a, b) => a.service.durationMinutes - b.service.durationMinutes,
      );
    } else if (sortBy === "alpha-asc") {
      scored.sort((a, b) =>
        (locale === "bn" ? a.service.titleBn : a.service.title).localeCompare(
          locale === "bn" ? b.service.titleBn : b.service.title,
        ),
      );
    } else if (sortBy === "featured") {
      scored.sort(
        (a, b) =>
          Number(Boolean(b.service.featured)) -
            Number(Boolean(a.service.featured)) || b.score - a.score,
      );
    } else {
      scored.sort((a, b) => b.score - a.score);
    }

    return scored.map((item) => item.service);
  }, [
    effectiveServices,
    effectiveCategory,
    selectedSubcategory,
    selectedRoom,
    areaFilter,
    pricingModes,
    fulfillmentFilters,
    durationFilter,
    debouncedQuery,
    sortBy,
    categoryLookup,
    locale,
  ]);

  const displayedServices = React.useMemo(
    () => filteredServices.slice(0, visibleCount),
    [filteredServices, visibleCount],
  );

  const featuredHighlights = React.useMemo(
    () => MOCK_SAMPLE_SERVICES.filter((s) => s.featured).slice(0, 4),
    [],
  );

  const visibleCategories = showAllCategories
    ? MOCK_SERVICE_CATEGORIES
    : MOCK_SERVICE_CATEGORIES.slice(0, 10);

  const activeFilterCount =
    (areaFilter !== "all" ? 1 : 0) +
    pricingModes.length +
    fulfillmentFilters.length +
    (selectedRoom !== "all" ? 1 : 0) +
    (selectedSubcategory !== "all" ? 1 : 0) +
    (durationFilter !== "all" ? 1 : 0) +
    (!lockedCategory && selectedCategory !== "all" ? 1 : 0) +
    (searchQuery.trim().length > 0 ? 1 : 0);

  const togglePricingMode = (m: ServicePricingMode) => {
    triggerBriefSkeleton();
    setPricingModes((prev) =>
      prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m],
    );
  };

  const toggleFulfillment = (state: ServiceFulfillmentState) => {
    triggerBriefSkeleton();
    setFulfillmentFilters((prev) =>
      prev.includes(state) ? prev.filter((x) => x !== state) : [...prev, state],
    );
  };

  const handleResetFilters = () => {
    triggerBriefSkeleton();
    setSearchQuery("");
    if (!lockedCategory) setSelectedCategory("all");
    setSelectedSubcategory("all");
    setSelectedRoom("all");
    setAreaFilter("all");
    setPricingModes([]);
    setFulfillmentFilters([]);
    setDurationFilter("all");
    setSortBy("relevance");
  };

  const sortOptions = React.useMemo(
    () => [
      { value: "relevance", label: pick("Sort: Relevance", "সাজান: প্রাসঙ্গিকতা") },
      { value: "featured", label: pick("Sort: Featured", "সাজান: নির্বাচিত") },
      { value: "price-asc", label: pick("Price: Low to high", "মূল্য: কম থেকে বেশি") },
      { value: "price-desc", label: pick("Price: High to low", "মূল্য: বেশি থেকে কম") },
      { value: "duration-asc", label: pick("Duration: Shortest", "সময়: কম থেকে বেশি") },
      { value: "alpha-asc", label: pick("Alphabetical (A–Z)", "বর্ণানুক্রমিক") },
    ],
    [pick],
  );

  const areaOptions = React.useMemo(
    () => [
      {
        value: "all",
        label: pick("All Sylhet areas", "সিলেটের সকল এলাকা"),
      },
      ...cityAreas.map((area) => ({
        value: area.id,
        label: locale === "bn" ? `${area.nameBn}, সিলেট` : `${area.name}, Sylhet`,
      })),
    ],
    [cityAreas, locale, pick],
  );

  const roomOptions = React.useMemo(
    () => [
      { value: "all", label: pick("All rooms (11)", "সকল ঘর (১১টি)") },
      ...CATALOG_ROOMS.map((r) => ({
        value: r.id,
        label: mode === "bn" ? r.nameBn : r.nameEn,
      })),
    ],
    [mode, pick],
  );

  const currentAreaObj = MOCK_SERVICE_AREAS.find((a) => a.id === areaFilter);
  const currentAreaLabel = currentAreaObj
    ? locale === "bn"
      ? currentAreaObj.nameBn
      : currentAreaObj.name
    : null;

  const selectedSidebarCatIndex = MOCK_SERVICE_CATEGORIES.findIndex(
    (c) => c.slug === selectedCategory,
  );
  const sidebarCategoriesToShow =
    showAllSidebarCategories || selectedSidebarCatIndex >= 10
      ? MOCK_SERVICE_CATEGORIES
      : MOCK_SERVICE_CATEGORIES.slice(0, 10);

  const renderFilterControls = () => (
    <div className="divide-y divide-border-subtle">
      {/* Sylhet Location */}
      <details open className="group pb-4">
        <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-bold uppercase tracking-[0.07em] text-fg-primary [&::-webkit-details-marker]:hidden">
          <span>{pick("Sylhet neighborhood", "সিলেটের এলাকা")}</span>
          <ChevronDown
            className="h-3.5 w-3.5 text-fg-muted transition-transform duration-150 group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>
        <div className="mt-2.5">
          <Select
            aria-label={pick("Sylhet neighborhood", "সিলেটের এলাকা")}
            value={areaFilter}
            onValueChange={(next) => {
              triggerBriefSkeleton();
              setAreaFilter(next);
              if (next !== "all") setSelectedAreaId(next);
            }}
            options={areaOptions}
          />
        </div>
      </details>

      {/* Room Filter */}
      <details open className="group py-4">
        <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-bold uppercase tracking-[0.07em] text-fg-primary [&::-webkit-details-marker]:hidden">
          <span>{pick("Filter by room", "ঘর অনুযায়ী ফিল্টার")}</span>
          <ChevronDown
            className="h-3.5 w-3.5 text-fg-muted transition-transform duration-150 group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>
        <div className="mt-2.5">
          <Select
            aria-label={pick("Filter by room", "ঘর অনুযায়ী ফিল্টার")}
            value={selectedRoom}
            onValueChange={(v) => {
              triggerBriefSkeleton();
              setSelectedRoom(v as RoomId | "all");
            }}
            options={roomOptions}
          />
        </div>
      </details>

      {/* Subcategories when category is selected */}
      {activeSubcategories.length > 0 ? (
        <details open className="group py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-bold uppercase tracking-[0.07em] text-fg-primary [&::-webkit-details-marker]:hidden">
            <span>{pick("Subcategories", "উপ-বিভাগ")}</span>
            <ChevronDown
              className="h-3.5 w-3.5 text-fg-muted transition-transform duration-150 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="mt-2.5 flex flex-col gap-1">
            <button
              type="button"
              onClick={() => {
                triggerBriefSkeleton();
                setSelectedSubcategory("all");
              }}
              className={cn(
                "cursor-pointer rounded-[var(--radius-sm)] px-2.5 py-1.5 text-left text-xs font-semibold transition-colors",
                selectedSubcategory === "all"
                  ? "bg-brand-wash text-brand-ink"
                  : "text-fg-secondary hover:bg-subtle",
              )}
            >
              {pick("All subcategories", "সব উপ-বিভাগ")}
            </button>
            {activeSubcategories.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => {
                  triggerBriefSkeleton();
                  setSelectedSubcategory(sub.slug);
                }}
                className={cn(
                  "cursor-pointer rounded-[var(--radius-sm)] px-2.5 py-1.5 text-left text-xs font-medium transition-colors",
                  selectedSubcategory === sub.slug
                    ? "bg-brand-wash font-semibold text-brand-ink"
                    : "text-fg-secondary hover:bg-subtle",
                )}
              >
                {mode === "bn" ? sub.nameBn : sub.name}
              </button>
            ))}
          </div>
        </details>
      ) : null}

      {/* Pricing Mode */}
      <details open className="group py-4">
        <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-bold uppercase tracking-[0.07em] text-fg-primary [&::-webkit-details-marker]:hidden">
          <span>{pick("Pricing mode", "মূল্যের ধরন")}</span>
          <ChevronDown
            className="h-3.5 w-3.5 text-fg-muted transition-transform duration-150 group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>
        <fieldset className="mt-2.5 space-y-2">
          <legend className="sr-only">
            {pick("Pricing mode", "মূল্যের ধরন")}
          </legend>
          {PRICING_MODE_OPTIONS.map((opt) => (
            <Checkbox
              key={opt.value}
              label={pick(opt.en, opt.bn)}
              checked={pricingModes.includes(opt.value)}
              onCheckedChange={() => togglePricingMode(opt.value)}
            />
          ))}
        </fieldset>
      </details>

      {/* Availability / Fulfillment State */}
      <details open className="group py-4">
        <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-bold uppercase tracking-[0.07em] text-fg-primary [&::-webkit-details-marker]:hidden">
          <span>{pick("Service availability", "সেবার অবস্থা")}</span>
          <ChevronDown
            className="h-3.5 w-3.5 text-fg-muted transition-transform duration-150 group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>
        <fieldset className="mt-2.5 space-y-2">
          <legend className="sr-only">
            {pick("Service availability", "সেবার অবস্থা")}
          </legend>
          {FULFILLMENT_OPTIONS.map((opt) => (
            <Checkbox
              key={opt.value}
              label={pick(opt.en, opt.bn)}
              checked={fulfillmentFilters.includes(opt.value)}
              onCheckedChange={() => toggleFulfillment(opt.value)}
            />
          ))}
        </fieldset>
      </details>

      {/* Duration */}
      <details open className="group py-4">
        <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-bold uppercase tracking-[0.07em] text-fg-primary [&::-webkit-details-marker]:hidden">
          <span>{pick("Estimated duration", "আনুমানিক সময়")}</span>
          <ChevronDown
            className="h-3.5 w-3.5 text-fg-muted transition-transform duration-150 group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {(
            [
              { id: "all", en: "Any", bn: "যেকোনো" },
              { id: "quick", en: "≤ 45m", bn: "≤ ৪৫ মি." },
              { id: "standard", en: "45–90m", bn: "৪৫–৯০ মি." },
              { id: "extended", en: "90m+", bn: "৯০+ মি." },
            ] as const
          ).map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => {
                triggerBriefSkeleton();
                setDurationFilter(d.id);
              }}
              className={cn(
                "cursor-pointer rounded-full border px-2.5 py-1 text-xs font-medium transition-colors",
                durationFilter === d.id
                  ? "border-brand bg-brand-wash font-semibold text-brand-ink"
                  : "border-border-subtle bg-canvas text-fg-secondary hover:border-brand-border",
              )}
            >
              {pick(d.en, d.bn)}
            </button>
          ))}
        </div>
      </details>

      {/* Category List (when not locked) — expandable without nested scrollbar */}
      {!lockedCategory ? (
        <details open className="group pt-4">
          <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-bold uppercase tracking-[0.07em] text-fg-primary [&::-webkit-details-marker]:hidden">
            <span>
              {pick(
                `Categories (${MOCK_SERVICE_CATEGORIES.length})`,
                `বিভাগসমূহ (${formatLocalizedNumber(MOCK_SERVICE_CATEGORIES.length, "bn")})`,
              )}
            </span>
            <ChevronDown
              className="h-3.5 w-3.5 text-fg-muted transition-transform duration-150 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="mt-2.5 flex flex-col gap-0.5">
            <button
              type="button"
              onClick={() => {
                triggerBriefSkeleton();
                setSelectedCategory("all");
                setSelectedSubcategory("all");
              }}
              className={cn(
                "flex cursor-pointer items-center justify-between rounded-[var(--radius-sm)] px-2.5 py-1.5 text-left text-xs transition-colors",
                selectedCategory === "all"
                  ? "bg-brand-wash font-semibold text-brand-ink"
                  : "text-fg-secondary hover:bg-subtle hover:text-fg-primary",
              )}
            >
              <span>{pick("All categories", "সকল বিভাগ")}</span>
              <span className="font-mono text-[11px] text-fg-muted">
                {MOCK_SAMPLE_SERVICES.length}
              </span>
            </button>
            {sidebarCategoriesToShow.map((category) => {
              const count = getServicesInCategory(category.slug).length;
              const isSelected = selectedCategory === category.slug;
              return (
                <button
                  key={category.slug}
                  type="button"
                  onClick={() => {
                    triggerBriefSkeleton();
                    setSelectedCategory(category.slug);
                    setSelectedSubcategory("all");
                  }}
                  className={cn(
                    "flex cursor-pointer items-center justify-between rounded-[var(--radius-sm)] px-2.5 py-1.5 text-left text-xs transition-colors",
                    isSelected
                      ? "bg-brand-wash font-semibold text-brand-ink"
                      : "text-fg-secondary hover:bg-subtle hover:text-fg-primary",
                  )}
                >
                  <span className="truncate pr-2">
                    {mode === "bn" ? category.nameBn : category.name}
                  </span>
                  <span className="shrink-0 font-mono text-[11px] text-fg-muted">
                    {count}
                  </span>
                </button>
              );
            })}
            {MOCK_SERVICE_CATEGORIES.length > 10 &&
            selectedSidebarCatIndex < 10 ? (
              <button
                type="button"
                onClick={() => setShowAllSidebarCategories((prev) => !prev)}
                className="mt-1.5 flex cursor-pointer items-center justify-center gap-1 rounded-[var(--radius-sm)] border border-border-subtle px-2.5 py-1.5 text-xs font-semibold text-brand transition-colors hover:border-brand-border hover:bg-brand-wash/60"
              >
                <span>
                  {showAllSidebarCategories
                    ? pick("Show fewer", "কম দেখুন")
                    : pick(
                        `Show all ${MOCK_SERVICE_CATEGORIES.length} categories`,
                        `সকল ${formatLocalizedNumber(MOCK_SERVICE_CATEGORIES.length, "bn")}টি বিভাগ`,
                      )}
                </span>
                {showAllSidebarCategories ? (
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            ) : null}
          </div>
        </details>
      ) : null}

      {activeFilterCount > 0 ? (
        <div className="pt-4">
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
    <div className="space-y-10">
      {/* 1. Smart Multilingual Search + Suggestions Dropdown */}
      <div className="space-y-4">
        <div className="relative">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                role="combobox"
                aria-expanded={showSuggestions && liveSuggestions.length > 0}
                aria-controls="marketplace-search-suggestions"
                aria-label={pick(
                  "Search services in English, Bengali, or Banglish",
                  "ইংরেজি, বাংলা বা বাংলিশে সেবা খুঁজুন",
                )}
                placeholder={pick(
                  "Search fan ghure na, ফ্রিজ ঠান্ডা হয় না, pani mistiri, AC wash, CCTV, sofa...",
                  "ফ্যান ঘুরে না, ফ্রিজ ঠান্ডা হয় না, পানির মিস্ত্রি, এসি ওয়াশ, সিসিটিভি, সোফা...",
                )}
                value={searchQuery}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => window.setTimeout(() => setShowSuggestions(false), 180)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setActiveSuggestionIdx(-1);
                  setVisibleCount(PAGE_SIZE);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown" && liveSuggestions.length > 0) {
                    e.preventDefault();
                    setActiveSuggestionIdx((p) =>
                      Math.min(p + 1, liveSuggestions.length - 1),
                    );
                  } else if (e.key === "ArrowUp" && liveSuggestions.length > 0) {
                    e.preventDefault();
                    setActiveSuggestionIdx((p) => Math.max(p - 1, -1));
                  } else if (e.key === "Enter") {
                    if (
                      activeSuggestionIdx >= 0 &&
                      liveSuggestions[activeSuggestionIdx]
                    ) {
                      e.preventDefault();
                      const chosen = liveSuggestions[activeSuggestionIdx];
                      saveRecentSearch(chosen.title);
                      router.push(`/services/${chosen.slug}`);
                    } else if (searchQuery.trim()) {
                      saveRecentSearch(searchQuery);
                      setShowSuggestions(false);
                    }
                  } else if (e.key === "Escape") {
                    setShowSuggestions(false);
                  }
                }}
                className="min-h-12 w-full rounded-[var(--radius-md)] border border-border-default bg-surface pl-11 pr-10 text-sm text-fg-primary placeholder:text-fg-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-focus-ring/20"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label={pick("Clear search", "সার্চ মুছুন")}
                  className="absolute right-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-fg-muted hover:bg-subtle hover:text-fg-primary"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : null}

              {/* Accessible Suggestions List */}
              {showSuggestions && liveSuggestions.length > 0 ? (
                <ul
                  id="marketplace-search-suggestions"
                  role="listbox"
                  className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 overflow-hidden rounded-[var(--radius-lg)] border border-border-subtle bg-surface shadow-[var(--shadow-lg)]"
                >
                  {liveSuggestions.map((svc, idx) => {
                    const activeTitle = mode === "bn" ? svc.titleBn : svc.title;
                    const catLabel = categoryLookup.get(svc.category)?.[locale] ?? "";
                    const segments = highlightSearchText(activeTitle, searchQuery);
                    return (
                      <li
                        key={svc.id}
                        role="option"
                        aria-selected={idx === activeSuggestionIdx}
                      >
                        <button
                          type="button"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            saveRecentSearch(activeTitle);
                            router.push(`/services/${svc.slug}`);
                          }}
                          className={cn(
                            "flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-left text-sm transition-colors",
                            idx === activeSuggestionIdx
                              ? "bg-brand-wash text-brand-ink"
                              : "hover:bg-subtle",
                          )}
                        >
                          <div className="min-w-0">
                            <p
                              lang={mode}
                              className={cn(
                                "truncate font-semibold text-fg-primary",
                                mode === "bn" && "font-bangla",
                              )}
                            >
                              {segments.map((seg, sIdx) =>
                                seg.highlighted ? (
                                  <mark
                                    key={sIdx}
                                    className="rounded-[3px] bg-brand-wash px-0.5 text-brand-ink"
                                  >
                                    {seg.text}
                                  </mark>
                                ) : (
                                  <React.Fragment key={sIdx}>{seg.text}</React.Fragment>
                                ),
                              )}
                            </p>
                            {catLabel ? (
                              <p className="truncate text-xs text-fg-muted">
                                {catLabel}
                              </p>
                            ) : null}
                          </div>
                          <span className="shrink-0 text-xs font-semibold text-brand">
                            {pick("View", "দেখুন")}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </div>

            <div className="flex items-center gap-2">
              {/* Mobile Filter Drawer */}
              <div className="lg:hidden">
                <Drawer>
                  <DrawerTrigger asChild>
                    <Button
                      variant="outline"
                      className="min-h-12"
                      leftIcon={<SlidersHorizontal className="h-4 w-4" aria-hidden="true" />}
                    >
                      {pick("Filters", "ফিল্টার")}
                      {activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
                    </Button>
                  </DrawerTrigger>
                  <DrawerContent side="bottom" className="pb-[env(safe-area-inset-bottom)]">
                    <DrawerHeader>
                      <DrawerTitle>
                        {pick("Refine Sylhet services", "সিলেটের সেবা ফিল্টার")}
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
                          {pick("Clear", "মুছুন")}
                        </Button>
                      ) : null}
                      <DrawerClose asChild>
                        <Button className="w-full">
                          {pick(
                            `Show ${filteredServices.length} services`,
                            `${formatLocalizedNumber(filteredServices.length, "bn")}টি সেবা দেখুন`,
                          )}
                        </Button>
                      </DrawerClose>
                    </DrawerFooter>
                  </DrawerContent>
                </Drawer>
              </div>

              <div className="min-w-0 flex-1 sm:min-w-[205px] sm:flex-none">
                <Select
                  aria-label={pick("Sort services", "সেবা সাজান")}
                  value={sortBy}
                  onValueChange={(v) => setSortBy(v as SortOption)}
                  options={sortOptions}
                />
              </div>

              {/* Grid / List View Toggle */}
              <div
                role="group"
                aria-label={pick("Layout view", "লেআউট পরিবর্তন")}
                className="hidden items-center rounded-[var(--radius-md)] border border-border-default bg-surface p-1 sm:inline-flex"
              >
                <button
                  type="button"
                  aria-pressed={viewMode === "grid"}
                  aria-label={pick("Grid view", "গ্রিড ভিউ")}
                  onClick={() => setViewMode("grid")}
                  className={cn(
                    "inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] transition-colors",
                    viewMode === "grid"
                      ? "bg-brand-button text-on-brand"
                      : "text-fg-secondary hover:bg-subtle",
                  )}
                >
                  <Grid2x2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-pressed={viewMode === "list"}
                  aria-label={pick("List view", "লিস্ট ভিউ")}
                  onClick={() => setViewMode("list")}
                  className={cn(
                    "inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] transition-colors",
                    viewMode === "list"
                      ? "bg-brand-button text-on-brand"
                      : "text-fg-secondary hover:bg-subtle",
                  )}
                >
                  <ListIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Popular Suggestions & Recent Searches */}
          <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-2 text-xs">
            <span className="font-medium text-fg-muted">
              {pick("Popular:", "জনপ্রিয়:")}
            </span>
            {POPULAR_SEARCHES.slice(0, 5).map((term) => (
              <button
                key={term.id}
                type="button"
                onClick={() => {
                  const q = mode === "bn" ? term.queryBn : term.queryEn;
                  setSearchQuery(q);
                  saveRecentSearch(q);
                }}
                className="cursor-pointer rounded-[var(--radius-sm)] bg-subtle px-2.5 py-1.5 text-fg-secondary transition-colors hover:bg-brand-soft hover:text-brand-ink"
              >
                {mode === "bn" ? term.bn : term.en}
              </button>
            ))}

            {recentSearches.length > 0 ? (
              <div className="flex flex-wrap items-center gap-1.5 border-l border-border-subtle pl-2.5">
                <span className="font-semibold text-fg-muted">
                  {pick("Recent:", "সাম্প্রতিক:")}
                </span>
                {recentSearches.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setSearchQuery(term)}
                    className="cursor-pointer rounded-full bg-subtle px-2.5 py-1 text-fg-primary hover:bg-brand-wash hover:text-brand-ink"
                  >
                    {term}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={clearRecentSearches}
                  aria-label={pick("Clear search history", "সার্চ ইতিহাস মুছুন")}
                  className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-fg-muted hover:text-danger-fg"
                >
                  <Trash2 className="h-3 w-3" />
                  <span>{pick("Clear", "মুছুন")}</span>
                </button>
              </div>
            ) : null}
          </div>
        </div>

        {/* 2. Problem-Based Service Finder (Public Marketplace Only) */}
        {!lockedCategory ? (
          <ServiceProblemFinder
            onRequestCustom={(prob) => setCustomProblemDraft(prob)}
          />
        ) : null}
      </div>

      {/* 3. Colourful 30-Category Visual Browser (on /services) */}
      {!lockedCategory ? (
        <section aria-labelledby="all-categories-heading">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <BilingualText
                as="h2"
                en={`Browse ${MOCK_SERVICE_CATEGORIES.length} Household Categories`}
                bn={`${formatLocalizedNumber(MOCK_SERVICE_CATEGORIES.length, "bn")}টি গৃহস্থালি সেবার বিভাগ`}
                bothLayout="stacked"
                className="text-xl font-extrabold tracking-[-0.015em] text-fg-primary sm:text-2xl"
                bnClassName="mt-0.5 text-sm font-semibold text-fg-secondary"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowAllCategories((prev) => !prev)}
              className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-[var(--radius-md)] border border-border-default bg-surface px-4 text-xs font-bold text-fg-primary transition-colors hover:border-brand hover:text-brand"
            >
              <span>
                {showAllCategories
                  ? pick("Show fewer categories", "কম বিভাগ দেখুন")
                  : pick(
                      `View all ${MOCK_SERVICE_CATEGORIES.length} categories`,
                      `সকল ${formatLocalizedNumber(MOCK_SERVICE_CATEGORIES.length, "bn")}টি বিভাগ দেখুন`,
                    )}
              </span>
              {showAllCategories ? (
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {visibleCategories.map((cat, idx) => (
              <CategoryCard
                key={cat.slug}
                category={cat}
                serviceCount={getServicesInCategory(cat.slug).length}
                index={idx}
                selected={selectedCategory === cat.slug}
              />
            ))}
          </div>
        </section>
      ) : null}

      {/* Subcategory Quick Chips on Locked Category Pages */}
      {lockedCategory && activeSubcategories.length > 0 ? (
        <nav
          aria-label={pick("Subcategories", "উপ-বিভাগ")}
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            onClick={() => {
              triggerBriefSkeleton();
              setSelectedSubcategory("all");
            }}
            className={cn(
              "min-h-10 cursor-pointer rounded-[var(--radius-md)] border px-3.5 text-xs font-semibold transition-colors",
              selectedSubcategory === "all"
                ? "border-brand-button bg-brand-button text-on-brand"
                : "border-border-subtle bg-surface text-fg-secondary hover:border-brand-border",
            )}
          >
            {pick("All tasks", "সকল কাজ")}
          </button>
          {activeSubcategories.map((sub) => (
            <button
              key={sub.id}
              type="button"
              onClick={() => {
                triggerBriefSkeleton();
                setSelectedSubcategory(sub.slug);
              }}
              className={cn(
                "min-h-10 cursor-pointer rounded-[var(--radius-md)] border px-3.5 text-xs font-medium transition-colors",
                selectedSubcategory === sub.slug
                  ? "border-brand-button bg-brand-button text-on-brand"
                  : "border-border-subtle bg-surface text-fg-secondary hover:border-brand-border",
              )}
            >
              {mode === "bn" ? sub.nameBn : sub.name}
            </button>
          ))}
        </nav>
      ) : null}

      {/* Honest Pricing & Availability Policy Strip */}
      <div className="flex items-start gap-3 rounded-[var(--radius-lg)] border-l-2 border-brand bg-subtle/75 py-3 pr-4 pl-4 text-xs leading-relaxed text-fg-secondary">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink" aria-hidden="true" />
        <p>
          <strong className="font-semibold text-fg-primary">
            {pick(
              "Transparent catalog pricing:",
              "স্বচ্ছ ক্যাটালগ মূল্যনীতি:",
            )}
          </strong>{" "}
          {pick(
            `Starter demo estimates and preliminary Bangladesh marketplace ranges are shown in BDT (standard inspection ${formatBDT(STANDARD_INSPECTION_FEE_BDT)}, never charged twice). Quote-based services confirm final Sylhet pricing after reviewing scope.`,
            `প্রাথমিক ডেমো মূল্য ও তুলনামূলক বাংলাদেশি বাজারদরের ধারণা টাকায় (৳) দেখানো হয়েছে (স্ট্যান্ডার্ড পরিদর্শন ${formatBDT(STANDARD_INSPECTION_FEE_BDT)}, দুইবার ধরা হয় না)। কোটেশন-ভিত্তিক সেবায় কাজের পরিধি দেখে সিলেটের চূড়ান্ত মূল্য জানানো হয়।`,
          )}
        </p>
      </div>

      {/* 4. Main Split: Sidebar Filters + Paginated Service Results */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start lg:gap-7">
        <aside
          aria-label={pick("Service filters", "সার্ভিস ফিল্টার")}
          className="hidden lg:block"
        >
          <div className="sticky top-24 rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-4">
            <div className="mb-4 flex items-center justify-between border-b border-border-subtle pb-3">
              <h2 className="text-sm font-bold text-fg-primary">
                {pick("Filter Services", "সেবা ফিল্টার")}
              </h2>
              {activeFilterCount > 0 ? (
                <span className="rounded-full bg-brand-wash px-2 py-0.5 font-mono text-xs font-bold text-brand-ink">
                  {activeFilterCount}
                </span>
              ) : null}
            </div>
            {renderFilterControls()}
          </div>
        </aside>

        <div className="min-w-0 space-y-6">
          {debugCardsEnabled ? (
            <ServiceCardsDiagnostics
              layoutMode={viewMode}
              renderedCount={displayedServices.length}
            />
          ) : null}

          {/* Result Count & Active Filter Chips */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-fg-muted">
            <p role="status" aria-live="polite">
              {pick("Showing", "দেখানো হচ্ছে")}{" "}
              <span className="font-bold text-fg-primary">
                {formatLocalizedNumber(displayedServices.length, mode === "bn" ? "bn" : "en")}
              </span>{" "}
              {pick("of", "এর মধ্যে")}{" "}
              <span className="font-bold text-fg-primary">
                {formatLocalizedNumber(filteredServices.length, mode === "bn" ? "bn" : "en")}
              </span>{" "}
              {pick("services", "টি সেবা")}
              {currentAreaLabel
                ? pick(` · ${currentAreaLabel}, Sylhet`, ` · ${currentAreaLabel}, সিলেট`)
                : pick(" · Sylhet City", " · সিলেট সিটি")}
            </p>

            {activeFilterCount > 0 ? (
              <div className="flex flex-wrap items-center gap-1.5">
                {!lockedCategory && selectedCategory !== "all" ? (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("all");
                      setSelectedSubcategory("all");
                    }}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-brand-wash px-2.5 py-1 text-xs font-semibold text-brand-ink"
                  >
                    <span>{categoryLookup.get(selectedCategory)?.[locale] ?? selectedCategory}</span>
                    <X className="h-3 w-3" />
                  </button>
                ) : null}

                {selectedRoom !== "all" ? (
                  <button
                    type="button"
                    onClick={() => setSelectedRoom("all")}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-subtle px-2.5 py-1 text-xs font-medium text-fg-primary"
                  >
                    <span>
                      {CATALOG_ROOMS.find((r) => r.id === selectedRoom)?.[
                        mode === "bn" ? "nameBn" : "nameEn"
                      ] ?? selectedRoom}
                    </span>
                    <X className="h-3 w-3" />
                  </button>
                ) : null}

                {pricingModes.map((pm) => (
                  <button
                    key={pm}
                    type="button"
                    onClick={() => togglePricingMode(pm)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-subtle px-2.5 py-1 text-xs font-medium text-fg-primary"
                  >
                    <span>
                      {PRICING_MODE_OPTIONS.find((o) => o.value === pm)?.[locale] ?? pm}
                    </span>
                    <X className="h-3 w-3" />
                  </button>
                ))}

                {currentAreaLabel ? (
                  <button
                    type="button"
                    onClick={() => setAreaFilter("all")}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-subtle px-2.5 py-1 text-xs font-medium text-fg-primary"
                  >
                    <MapPin className="h-3 w-3" />
                    <span>{currentAreaLabel}</span>
                    <X className="h-3 w-3" />
                  </button>
                ) : null}

                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="ml-1 cursor-pointer text-xs font-semibold text-brand hover:underline"
                >
                  {pick("Clear all", "সব মুছুন")}
                </button>
              </div>
            ) : null}
          </div>

          {/* Service Results Grid / List / Skeleton / Empty */}
          {isRefreshing ? (
            <div aria-busy="true" className={cardStyles.serviceGrid}>
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </div>
          ) : displayedServices.length > 0 ? (
            <>
              <div
                data-nf-service-grid={viewMode}
                className={
                  viewMode === "list"
                    ? cardStyles.serviceList
                    : cardStyles.serviceGrid
                }
              >
                {displayedServices.map((service) => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                    view={viewMode}
                    highlightQuery={debouncedQuery}
                  />
                ))}
              </div>

              {/* Accessible Pagination / Load More */}
              {visibleCount < filteredServices.length ? (
                <div className="flex flex-col items-center gap-2 pt-4">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                    className="min-h-11 px-5 sm:px-8"
                  >
                    {pick(
                      `Load more services (${filteredServices.length - visibleCount} remaining)`,
                      `আরও সেবা দেখুন (${formatLocalizedNumber(filteredServices.length - visibleCount, "bn")}টি বাকি)`,
                    )}
                  </Button>
                </div>
              ) : null}
            </>
          ) : (
            <EmptyState
              icon={<Search className="h-5 w-5" aria-hidden="true" />}
              title={pick("No matching services found", "কোনো মিল থাকা সেবা পাওয়া যায়নি")}
              description={pick(
                "Try another English, বাংলা, or Banglish keyword (e.g. fan ghure na, ফ্রিজ ঠান্ডা হয় না, pani mistiri), clear filters, or submit a Custom Service Enquiry below.",
                "ইংরেজি, বাংলা বা বাংলিশে অন্য শব্দ লিখে খুঁজুন, ফিল্টার মুছুন অথবা নিচে কাস্টম সেবার অনুরোধ পাঠান।",
              )}
              action={
                <div className="flex flex-wrap justify-center gap-2">
                  <Button variant="primary" size="sm" onClick={handleResetFilters}>
                    {pick("Reset Filters", "ফিল্টার রিসেট করুন")}
                  </Button>
                  <a
                    href="#custom-service-request"
                    onClick={() => setCustomProblemDraft(searchQuery)}
                    className="inline-flex min-h-9 items-center rounded-[var(--radius-md)] border border-border-default bg-surface px-3.5 text-xs font-semibold text-fg-primary hover:border-brand hover:text-brand"
                  >
                    {pick("Request Custom Service", "কাস্টম সেবা অনুরোধ")}
                  </a>
                </div>
              }
            />
          )}
        </div>
      </div>

      {/* 5. Featured Services Highlight (on /services when unfiltered) */}
      {!lockedCategory && activeFilterCount === 0 && featuredHighlights.length > 0 ? (
        <section className="border-t border-border-subtle pt-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {pick("Featured in Sylhet", "সিলেটে নির্বাচিত")}
              </span>
              <BilingualText
                as="h2"
                en="Popular Household Services"
                bn="জনপ্রিয় গৃহস্থালি সেবাসমূহ"
                bothLayout="stacked"
                className="mt-1 text-xl font-extrabold text-fg-primary sm:text-2xl"
                bnClassName="text-sm font-semibold text-fg-secondary"
              />
            </div>
            <LinkButton href="/services/rooms" variant="outline" size="sm">
              {pick("Explore by Room", "ঘর অনুযায়ী খুঁজুন")}
            </LinkButton>
          </div>

          <div className="mt-5 grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredHighlights.map((svc) => (
              <ServiceCard key={`feat-${svc.id}`} service={svc} />
            ))}
          </div>
        </section>
      ) : null}

      {/* 6. Related Categories & Category FAQs (on /services/category/[slug]) */}
      {lockedCategory && activeCategoryDef ? (
        <div className="space-y-10 border-t border-border-subtle pt-10">
          {activeCategoryDef.relatedCategorySlugs.length > 0 ? (
            <section aria-labelledby="related-cats-heading">
              <BilingualText
                as="h2"
                en="Related Service Categories"
                bn="সম্পর্কিত সেবার বিভাগসমূহ"
                bothLayout="stacked"
                className="text-xl font-extrabold text-fg-primary"
                bnClassName="mt-0.5 text-sm font-semibold text-fg-secondary"
              />
              <div className="mt-5 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
                {activeCategoryDef.relatedCategorySlugs
                  .map((slug) => getCategoryBySlug(slug))
                  .filter((c): c is NonNullable<typeof c> => Boolean(c))
                  .map((cat, idx) => (
                    <CategoryCard
                      key={cat.slug}
                      category={cat}
                      serviceCount={getServicesInCategory(cat.slug).length}
                      index={idx}
                    />
                  ))}
              </div>
            </section>
          ) : null}

          {activeCategoryDef.faqs && activeCategoryDef.faqs.length > 0 ? (
            <section aria-labelledby="cat-faq-heading">
              <BilingualText
                as="h2"
                en="Category Frequently Asked Questions"
                bn="এই বিভাগ সম্পর্কিত সচরাচর জিজ্ঞাসা"
                bothLayout="stacked"
                className="text-xl font-extrabold text-fg-primary"
                bnClassName="mt-0.5 text-sm font-semibold text-fg-secondary"
              />
              <div className="mt-4">
                <Accordion
                  items={activeCategoryDef.faqs.map((f) => ({
                    id: f.id,
                    question:
                      mode === "bn" ? (f.questionBn ?? f.question) : f.question,
                    answer: mode === "bn" ? (f.answerBn ?? f.answer) : f.answer,
                  }))}
                  defaultOpenId={activeCategoryDef.faqs[0].id}
                />
              </div>
            </section>
          ) : null}
        </div>
      ) : null}

      {/* 7. Recently Viewed Services */}
      <RecentlyViewedServices />

      {/* 8. Custom Service Request ("Can't Find Your Service?") */}
      <CustomServiceRequest
        defaultCategorySlug={lockedCategory}
        defaultProblem={customProblemDraft}
      />
    </div>
  );
}
