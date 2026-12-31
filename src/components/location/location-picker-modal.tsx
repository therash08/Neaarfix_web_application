"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  LocateFixed,
  MapPin,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { usePublicShell } from "@/components/layout/public-shell-context";
import {
  DEFAULT_AREA_ID,
  MOCK_SERVICE_AREAS,
  OTHER_SYLHET_AREA_ID,
  POPULAR_SYLHET_AREA_IDS,
  getAreaById,
} from "@/data/mock-areas";
import { cn } from "@/lib/cn";
import {
  reverseGeocodeCoordinate,
  searchLocations,
  type LocationSearchSuggestion,
} from "@/lib/location/geocoder";
import {
  SYLHET_CENTER,
  evaluateSylhetCoverage,
  getAreaCoordinates,
  type GeoCoordinate,
} from "@/lib/location/sylhet-coverage";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion/tokens";

// Lazy-load MapLibre GL map strictly client-side when modal opens
const SylhetMapView = dynamic(
  () => import("./sylhet-map-view").then((m) => m.SylhetMapView),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-soft-purple/70 text-xs text-fg-muted">
        Loading map...
      </div>
    ),
  },
);

type GeoFeedback =
  | { kind: "idle" }
  | { kind: "locating" }
  | { kind: "accuracy-warning"; message: string }
  | { kind: "error"; message: string }
  | { kind: "unsupported"; message: string; distanceKm: number };

const NON_SYLHET_CITY_TERMS = [
  "dhaka",
  "ঢাকা",
  "dhanmondi",
  "ধানমন্ডি",
  "gulshan",
  "গুলশান",
  "banani",
  "বনানী",
  "uttara",
  "উত্তরা",
  "mirpur",
  "মিরপুর",
  "chattogram",
  "chittagong",
  "চট্টগ্রাম",
  "khulna",
  "খুলনা",
  "rajshahi",
  "রাজশাহী",
  "barishal",
  "barisal",
  "বরিশাল",
  "rangpur",
  "রংপুর",
  "mymensingh",
  "ময়মনসিংহ",
  "cumilla",
  "comilla",
  "কুমিল্লা",
  "gazipur",
  "গাজীপুর",
  "narayanganj",
  "নারায়ণগঞ্জ",
  "cox",
  "কক্সবাজার",
];

function isKnownNonSylhetQuery(raw: string): boolean {
  const normalized = raw.trim().toLowerCase();
  if (normalized.length < 3) return false;
  return NON_SYLHET_CITY_TERMS.some((term) => normalized.includes(term));
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const selector = [
    "button:not([disabled])",
    "a[href]",
    "input:not([disabled])",
    "select:not([disabled])",
    "textarea:not([disabled])",
    '[tabindex]:not([tabindex="-1"])',
  ].join(",");

  return Array.from(container.querySelectorAll<HTMLElement>(selector)).filter(
    (el) => el.offsetParent !== null && !el.hasAttribute("aria-hidden"),
  );
}

/**
 * Urban Company-inspired Interactive Location Picker.
 *
 * - Desktop (lg+): Centered split-screen modal (Interactive Sylhet map left + search,
 *   GPS button, popular areas, editable address preview & confirm CTA right).
 * - Mobile (< lg): Full-screen native experience (interactive map top + animated
 *   bottom sheet with 44px+ touch targets and sticky Confirm button).
 * - Strictly uses Phase 02 Violet / Indigo / Periwinkle / Powder Blue / Pearl White tokens.
 */
export function LocationPickerModal() {
  const { mode, pick } = useLanguage();
  const {
    selectedAreaId,
    customAreaText,
    recentAreaIds,
    locationConfirmed,
    locationModalOpen,
    locationOnboardingMode,
    closeLocationModal,
    confirmLocation,
    clearSavedLocation,
  } = usePublicShell();

  const dialogRef = React.useRef<HTMLDivElement | null>(null);
  const searchInputRef = React.useRef<HTMLInputElement | null>(null);
  const previouslyFocusedRef = React.useRef<HTMLElement | null>(null);

  const [draftAreaId, setDraftAreaId] = React.useState(selectedAreaId);
  const [draftLabel, setDraftLabel] = React.useState(customAreaText);
  const [draftCoord, setDraftCoord] = React.useState<GeoCoordinate>(() =>
    getAreaCoordinates(selectedAreaId),
  );
  const [isSupported, setIsSupported] = React.useState(true);
  const [query, setQuery] = React.useState("");
  const [suggestions, setSuggestions] = React.useState<LocationSearchSuggestion[]>(
    [],
  );
  const [geoFeedback, setGeoFeedback] = React.useState<GeoFeedback>({
    kind: "idle",
  });
  const [justConfirmed, setJustConfirmed] = React.useState(false);

  // Sync draft state whenever modal opens
  React.useEffect(() => {
    if (!locationModalOpen) return;
    const area = getAreaById(selectedAreaId);
    setDraftAreaId(area.id);
    setDraftLabel(
      area.id === OTHER_SYLHET_AREA_ID && customAreaText
        ? customAreaText
        : mode === "bn"
          ? area.nameBn
          : area.name,
    );
    setDraftCoord(getAreaCoordinates(area.id));
    setIsSupported(true);
    setQuery("");
    setGeoFeedback({ kind: "idle" });
    setJustConfirmed(false);

    // Save previously focused element for accessible focus restoration on close
    previouslyFocusedRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    // Lock body scroll & focus search input cleanly
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 90);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(focusTimer);
      const prevEl = previouslyFocusedRef.current;
      if (prevEl && prevEl.isConnected) {
        window.requestAnimationFrame(() => {
          prevEl.focus();
        });
      }
    };
  }, [locationModalOpen, selectedAreaId, customAreaText, mode]);

  // Escape key closes modal safely & Tab/Shift+Tab traps focus within dialog
  React.useEffect(() => {
    if (!locationModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeLocationModal();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = getFocusableElements(dialogRef.current);
        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (!active || active === first || !dialogRef.current.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !dialogRef.current.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [locationModalOpen, closeLocationModal]);

  // Debounced neighborhood & optional geocoder search with AbortController
  React.useEffect(() => {
    if (!locationModalOpen) return;
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      void searchLocations(query, controller.signal).then((results) => {
        if (!controller.signal.aborted) {
          setSuggestions(results);
        }
      });
    }, query.trim() ? 240 : 0);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query, locationModalOpen]);

  const popularAreas = React.useMemo(
    () =>
      POPULAR_SYLHET_AREA_IDS.map((id) =>
        MOCK_SERVICE_AREAS.find((a) => a.id === id),
      ).filter((a): a is NonNullable<typeof a> => Boolean(a)),
    [],
  );

  const recentAreas = React.useMemo(
    () =>
      recentAreaIds
        .map((id) => MOCK_SERVICE_AREAS.find((a) => a.id === id))
        .filter((a): a is NonNullable<typeof a> => Boolean(a)),
    [recentAreaIds],
  );

  const selectConfiguredArea = React.useCallback(
    (areaId: string) => {
      const area = getAreaById(areaId);
      setDraftAreaId(area.id);
      setDraftLabel(mode === "bn" ? area.nameBn : area.name);
      setDraftCoord(getAreaCoordinates(area.id));
      setIsSupported(true);
      setGeoFeedback({ kind: "idle" });
    },
    [mode],
  );

  const applyCoordinateSelection = React.useCallback(
    async (coord: GeoCoordinate, accuracyMeters?: number) => {
      setDraftCoord(coord);
      const coverage = evaluateSylhetCoverage(coord);
      setIsSupported(coverage.supported);

      if (!coverage.supported) {
        setGeoFeedback({
          kind: "unsupported",
          distanceKm: coverage.distanceFromSylhetKm,
          message: pick(
            `This location is ~${coverage.distanceFromSylhetKm} km outside Sylhet City. NearFix currently serves Sylhet City neighborhoods.`,
            `এই অবস্থানটি সিলেট শহর থেকে প্রায় ${coverage.distanceFromSylhetKm} কিমি দূরে। নিয়ারফিক্স বর্তমানে সিলেট শহরে সেবা দিচ্ছে।`,
          ),
        });
        return;
      }

      setDraftAreaId(coverage.nearestArea.id);
      const baseName =
        mode === "bn"
          ? coverage.nearestArea.nameBn
          : coverage.nearestArea.name;
      setDraftLabel(baseName);

      if (accuracyMeters && accuracyMeters > 2500) {
        setGeoFeedback({
          kind: "accuracy-warning",
          message: pick(
            `Approximate GPS signal (±${Math.round(accuracyMeters / 1000)} km). You can refine your Sylhet area below.`,
            `আনুমানিক জিপিএস অবস্থান (±${Math.round(accuracyMeters / 1000)} কিমি)। নিচে থেকে সঠিক এলাকা ঠিক করে নিন।`,
          ),
        });
      } else {
        setGeoFeedback({ kind: "idle" });
      }

      // Optional reverse geocode if configured
      const rev = await reverseGeocodeCoordinate(coord);
      if (rev.formattedLabel) {
        setDraftLabel(rev.formattedLabel.slice(0, 72));
      }
    },
    [mode, pick],
  );

  const handleUseMyLocation = () => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setGeoFeedback({
        kind: "error",
        message: pick(
          "Geolocation is not supported in this browser. Please select your Sylhet area manually.",
          "এই ব্রাউজারে লোকেশন সুবিধা নেই। অনুগ্রহ করে নিচে থেকে আপনার সিলেটের এলাকা বেছে নিন।",
        ),
      });
      return;
    }

    setGeoFeedback({ kind: "locating" });
    navigator.geolocation.getCurrentPosition(
      (position) => {
        void applyCoordinateSelection(
          {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          },
          position.coords.accuracy,
        );
      },
      (err) => {
        if (err.code === 1) {
          setGeoFeedback({
            kind: "error",
            message: pick(
              "Location permission was denied. You can choose your Sylhet area manually below.",
              "লোকেশন অনুমতি দেওয়া হয়নি। আপনি নিচে থেকে সিলেটের এলাকা বেছে নিতে পারেন।",
            ),
          });
        } else if (err.code === 3) {
          setGeoFeedback({
            kind: "error",
            message: pick(
              "Location request timed out. Please try again or pick an area manually.",
              "লোকেশন পেতে সময় বেশি লাগছে। আবার চেষ্টা করুন অথবা ম্যানুয়ালি এলাকা বেছে নিন।",
            ),
          });
        } else {
          setGeoFeedback({
            kind: "error",
            message: pick(
              "Could not determine your current location right now. Please pick a Sylhet area below.",
              "এই মুহূর্তে আপনার অবস্থান নির্ণয় করা যায়নি। নিচে থেকে সিলেটের এলাকা বেছে নিন।",
            ),
          });
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 9000,
        maximumAge: 60000,
      },
    );
  };

  const handleSuggestionClick = (item: LocationSearchSuggestion) => {
    if (item.areaId && item.supported) {
      setDraftAreaId(item.areaId);
      setDraftLabel(mode === "bn" ? item.labelBn : item.labelEn);
      setDraftCoord(item.coord);
      setIsSupported(true);
      setGeoFeedback({ kind: "idle" });
      setQuery("");
    } else {
      void applyCoordinateSelection(item.coord);
    }
  };

  const handleConfirm = () => {
    if (!isSupported) return;
    const area = getAreaById(draftAreaId);
    const trimmed = draftLabel.trim();
    const matchesDefaultName =
      trimmed === area.name || trimmed === area.nameBn || !trimmed;

    setJustConfirmed(true);
    confirmLocation(
      matchesDefaultName ? area.id : area.id === OTHER_SYLHET_AREA_ID ? OTHER_SYLHET_AREA_ID : area.id,
      matchesDefaultName ? "" : trimmed,
    );

    window.setTimeout(() => {
      setJustConfirmed(false);
      closeLocationModal();
    }, 260);
  };

  const handleClearSaved = () => {
    clearSavedLocation();
    selectConfiguredArea(DEFAULT_AREA_ID);
  };

  const activeArea = getAreaById(draftAreaId);

  return (
    <AnimatePresence>
      {locationModalOpen ? (
        <motion.div
          key="location-picker-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: MOTION_DURATION.ui, ease: MOTION_EASE.out }}
          className="fixed inset-0 z-[70] flex items-end justify-center bg-[#14102E]/55 backdrop-blur-xs lg:items-center lg:p-6"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeLocationModal();
          }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="location-picker-title"
            data-testid="nearfix-location-picker"
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.985 }}
            transition={{ duration: 0.28, ease: MOTION_EASE.out }}
            className="flex h-[100dvh] w-full flex-col overflow-hidden bg-surface text-fg-primary shadow-[var(--shadow-lg)] lg:grid lg:h-[620px] lg:max-h-[90vh] lg:max-w-[940px] lg:grid-cols-12 lg:rounded-[20px] lg:border lg:border-brand-border/80"
          >
            {/* LEFT / TOP: Interactive Sylhet Map */}
            <div className="relative h-[38vh] min-h-[210px] w-full shrink-0 border-b border-border-subtle lg:col-span-7 lg:h-full lg:border-r lg:border-b-0">
              <SylhetMapView
                coordinate={draftCoord}
                selectedAreaId={draftAreaId}
                supported={isSupported}
                onCoordinateChange={(coord) => {
                  void applyCoordinateSelection(coord);
                }}
                onQuickAreaSelect={selectConfiguredArea}
              />

              {/* Mobile floating header controls over map */}
              <div className="pointer-events-none absolute inset-x-3 top-3 z-20 flex items-center justify-between lg:hidden">
                <button
                  type="button"
                  onClick={closeLocationModal}
                  aria-label={pick("Close location picker", "লোকেশন নির্বাচক বন্ধ করুন")}
                  className="pointer-events-auto inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border-default bg-surface/95 text-fg-primary shadow-[var(--shadow-sm)]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleUseMyLocation}
                  disabled={geoFeedback.kind === "locating"}
                  aria-label={pick("Use my current location", "আমার বর্তমান অবস্থান ব্যবহার করুন")}
                  className="pointer-events-auto inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-full border border-brand-border bg-surface/95 px-3.5 text-xs font-semibold text-brand-ink shadow-[var(--shadow-sm)]"
                >
                  <LocateFixed className="h-4 w-4 text-brand" aria-hidden="true" />
                  <span className={cn(mode === "bn" && "font-bangla")}>
                    {pick("Use GPS", "জিপিএস")}
                  </span>
                </button>
              </div>
            </div>

            {/* RIGHT / BOTTOM SHEET: Search, GPS, Areas & Confirm */}
            <div className="flex min-h-0 flex-1 flex-col bg-surface lg:col-span-5">
              {/* Mobile Bottom-Sheet Visual Handle */}
              <div className="flex justify-center pt-2.5 pb-1 lg:hidden" aria-hidden="true">
                <span className="h-1 w-10 rounded-full bg-border-strong" />
              </div>

              {/* Header */}
              <div className="flex items-start justify-between gap-3 border-b border-border-subtle px-5 py-3.5 lg:py-4">
                <div className="min-w-0">
                  <p
                    lang={mode}
                    className={cn(
                      "text-[11px] font-semibold uppercase tracking-[0.08em] text-brand-ink",
                      mode === "bn" && "font-bangla normal-case tracking-normal",
                    )}
                  >
                    {locationOnboardingMode
                      ? pick("Welcome to NearFix · Sylhet", "নিয়ারফিক্সে স্বাগতম · সিলেট")
                      : pick("Service Location · Sylhet", "সেবার এলাকা · সিলেট")}
                  </p>
                  <h2
                    id="location-picker-title"
                    lang={mode}
                    className={cn(
                      "mt-0.5 font-display text-[18px] font-bold leading-snug text-fg-primary sm:text-[20px]",
                      mode === "bn" && "font-bangla",
                    )}
                  >
                    {pick("Where do you need a service?", "আপনার কোন এলাকায় সেবা প্রয়োজন?")}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={closeLocationModal}
                  aria-label={pick("Close location modal", "বন্ধ করুন")}
                  className="hidden h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[8px] text-fg-muted transition-colors hover:bg-soft-purple hover:text-fg-primary lg:inline-flex"
                >
                  <X className="h-4.5 w-4.5" aria-hidden="true" />
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
                {/* Search Input + Use My Location */}
                <div className="space-y-2.5">
                  <div className="relative flex items-center">
                    <Search
                      className="pointer-events-none absolute left-3 h-4 w-4 text-fg-muted"
                      aria-hidden="true"
                    />
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder={pick(
                        "Search Sylhet area or ward (e.g. Zindabazar, Ward 14)...",
                        "সিলেটের এলাকা বা ওয়ার্ড খুঁজুন (যেমন: জিন্দাবাজার)...",
                      )}
                      aria-label={pick("Search Sylhet location", "সিলেটের এলাকা খুঁজুন")}
                      className={cn(
                        "h-11 w-full rounded-[10px] border border-border-default bg-input pl-9.5 pr-9 text-sm text-fg-primary placeholder:text-fg-muted focus:border-brand focus:bg-surface focus:outline-none",
                        mode === "bn" && "font-bangla",
                      )}
                    />
                    {query ? (
                      <button
                        type="button"
                        onClick={() => setQuery("")}
                        aria-label={pick("Clear search", "মুছুন")}
                        className="absolute right-2 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[6px] text-fg-muted hover:bg-muted hover:text-fg-primary"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    ) : null}
                  </div>

                  <button
                    type="button"
                    onClick={handleUseMyLocation}
                    disabled={geoFeedback.kind === "locating"}
                    data-testid="use-my-location-btn"
                    className={cn(
                      "flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] border border-brand-border bg-soft-purple px-3.5 text-sm font-semibold text-brand-ink transition-colors hover:bg-lavender/70 disabled:opacity-60",
                      mode === "bn" && "font-bangla",
                    )}
                  >
                    <LocateFixed
                      className={cn(
                        "h-4 w-4 shrink-0 text-brand",
                        geoFeedback.kind === "locating" && "animate-pulse",
                      )}
                      aria-hidden="true"
                    />
                    <span>
                      {geoFeedback.kind === "locating"
                        ? pick("Detecting your location...", "আপনার অবস্থান খোঁজা হচ্ছে...")
                        : pick("Use my current location", "আমার বর্তমান অবস্থান ব্যবহার করুন")}
                    </span>
                  </button>
                </div>

                {/* Geolocation Feedback / Unsupported Area Banner */}
                {geoFeedback.kind === "error" ||
                geoFeedback.kind === "accuracy-warning" ? (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-[12px] border border-brand-border bg-periwinkle-tint px-3.5 py-2.5 text-xs text-fg-primary"
                  >
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                    <p className={cn("leading-relaxed", mode === "bn" && "font-bangla")}>
                      {geoFeedback.message}
                    </p>
                  </div>
                ) : null}

                {geoFeedback.kind === "unsupported" ? (
                  <div
                    role="alert"
                    data-testid="unsupported-area-notice"
                    className="space-y-2.5 rounded-[12px] border border-brand-border bg-soft-purple p-3.5 text-xs text-fg-primary"
                  >
                    <div className="flex items-start gap-2">
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                        aria-hidden="true"
                      />
                      <p className={cn("leading-relaxed font-medium", mode === "bn" && "font-bangla")}>
                        {geoFeedback.message}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => selectConfiguredArea(DEFAULT_AREA_ID)}
                        className="cursor-pointer rounded-[8px] bg-[#6C3ED6] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#5A2EC0]"
                      >
                        {pick("Choose Sylhet City", "সিলেট সিটি বেছে নিন")}
                      </button>
                      <button
                        type="button"
                        onClick={closeLocationModal}
                        className="cursor-pointer rounded-[8px] border border-border-default bg-surface px-3 py-1.5 text-xs font-semibold text-fg-secondary hover:text-fg-primary"
                      >
                        {pick("Browse Sylhet anyway", "সিলেটের সেবা ঘুরে দেখুন")}
                      </button>
                    </div>
                  </div>
                ) : null}

                {/* Search Results OR Recent + Popular Sylhet Areas */}
                {query.trim().length > 0 ? (
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-fg-muted">
                      {pick("Matching areas", "মিল পাওয়া এলাকা")}
                    </p>
                    {suggestions.length > 0 ? (
                      <ul className="divide-y divide-border-subtle overflow-hidden rounded-[12px] border border-border-subtle bg-canvas">
                        {suggestions.map((item) => (
                          <li key={item.id}>
                            <button
                              type="button"
                              onClick={() => handleSuggestionClick(item)}
                              className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 px-3.5 py-2 text-left transition-colors hover:bg-soft-purple/70"
                            >
                              <span className="min-w-0">
                                <span
                                  className={cn(
                                    "block truncate text-sm font-medium text-fg-primary",
                                    mode === "bn" && "font-bangla",
                                  )}
                                >
                                  {mode === "bn" ? item.labelBn : item.labelEn}
                                </span>
                                <span className="block truncate text-[11px] text-fg-muted">
                                  {item.subtitle}
                                </span>
                              </span>
                              <MapPin
                                className="h-4 w-4 shrink-0 text-brand"
                                aria-hidden="true"
                              />
                            </button>
                          </li>
                        ))}
                      </ul>
                    ) : isKnownNonSylhetQuery(query) ? (
                      <div
                        role="alert"
                        data-testid="unsupported-search-notice"
                        className="space-y-2.5 rounded-[12px] border border-brand-border bg-soft-purple p-3.5 text-xs text-fg-primary"
                      >
                        <p className={cn("leading-relaxed font-medium", mode === "bn" && "font-bangla")}>
                          {pick(
                            `"${query.trim()}" is outside our current service area. NearFix currently serves Sylhet City neighborhoods.`,
                            `"${query.trim()}" বর্তমানে আমাদের সেবার এলাকার বাইরে। নিয়ারফিক্স বর্তমানে সিলেট শহরে সেবা দিচ্ছে।`,
                          )}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setQuery("");
                              selectConfiguredArea(DEFAULT_AREA_ID);
                            }}
                            className="cursor-pointer rounded-[8px] bg-[#6C3ED6] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#5A2EC0]"
                          >
                            {pick("Choose Sylhet City", "সিলেট সিটি বেছে নিন")}
                          </button>
                          <button
                            type="button"
                            onClick={closeLocationModal}
                            className="cursor-pointer rounded-[8px] border border-border-default bg-surface px-3 py-1.5 text-xs font-semibold text-fg-secondary hover:text-fg-primary"
                          >
                            {pick("Browse Sylhet anyway", "সিলেটের সেবা ঘুরে দেখুন")}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-[12px] border border-border-subtle bg-subtle/60 p-3 text-xs text-fg-secondary">
                        <p className={cn(mode === "bn" && "font-bangla")}>
                          {pick(
                            "No matching Sylhet area found. You can enter a custom Sylhet neighborhood below.",
                            "কোনো মিল পাওয়া যায়নি। নিচে আপনার সিলেটের এলাকার নাম লিখতে পারেন।",
                          )}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setDraftAreaId(OTHER_SYLHET_AREA_ID);
                            setDraftLabel(query.trim());
                            setDraftCoord(SYLHET_CENTER);
                            setIsSupported(true);
                            setQuery("");
                          }}
                          className="mt-2 cursor-pointer font-semibold text-brand-ink hover:underline"
                        >
                          {pick(`Use "${query.trim()}" in Sylhet`, `"${query.trim()}" ব্যবহার করুন`)}
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {recentAreas.length > 0 ? (
                      <div>
                        <p className="mb-1.5 flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-fg-muted">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          <span>{pick("Recent", "সাম্প্রতিক")}</span>
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {recentAreas.map((area) => (
                            <button
                              key={`rec-${area.id}`}
                              type="button"
                              onClick={() => selectConfiguredArea(area.id)}
                              className={cn(
                                "min-h-9 cursor-pointer rounded-full border px-3 text-xs font-medium transition-colors",
                                draftAreaId === area.id && isSupported
                                  ? "border-[#6C3ED6] bg-[#6C3ED6] text-white dark:border-[#9E7DF5] dark:bg-[#6C3ED6] dark:text-white"
                                  : "border-border-default bg-surface text-fg-secondary hover:border-brand-border hover:bg-soft-purple hover:text-brand-ink",
                                mode === "bn" && "font-bangla",
                              )}
                            >
                              {mode === "bn" ? area.nameBn : area.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : null}

                    <div>
                      <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-fg-muted">
                        {pick("Popular Sylhet neighborhoods", "সিলেটের জনপ্রিয় এলাকা")}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {popularAreas.map((area) => (
                          <button
                            key={area.id}
                            type="button"
                            onClick={() => selectConfiguredArea(area.id)}
                            className={cn(
                              "min-h-9 cursor-pointer rounded-full border px-3 text-xs font-medium transition-colors",
                              draftAreaId === area.id && isSupported
                                ? "border-[#6C3ED6] bg-[#6C3ED6] text-white dark:border-[#9E7DF5] dark:bg-[#6C3ED6] dark:text-white"
                                : "border-border-default bg-canvas text-fg-secondary hover:border-brand-border hover:bg-soft-purple hover:text-brand-ink",
                              mode === "bn" && "font-bangla",
                            )}
                          >
                            {mode === "bn" ? area.nameBn : area.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Selected Address Preview & Editable Confirmation */}
                {isSupported ? (
                  <div className="space-y-2 rounded-[12px] border border-brand-border/80 bg-soft-purple/55 p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-ink">
                        <CheckCircle2 className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                        <span className={cn(mode === "bn" && "font-bangla")}>
                          {pick("Sylhet service area selected", "সিলেট সেবা এলাকা নির্বাচিত")}
                        </span>
                      </span>
                      <span className="text-[11px] text-fg-muted">
                        {activeArea.postalRange}
                      </span>
                    </div>

                    <label className="block">
                      <span className="sr-only">
                        {pick("Address or area label", "এলাকা বা ঠিকানার নাম")}
                      </span>
                      <input
                        type="text"
                        value={draftLabel}
                        onChange={(e) => setDraftLabel(e.target.value.slice(0, 80))}
                        placeholder={pick(
                          "Confirm or refine house / road / area label...",
                          "বাড়ি / রোড / এলাকার নাম নিশ্চিত বা সংশোধন করুন...",
                        )}
                        className={cn(
                          "h-10 w-full rounded-[8px] border border-border-default bg-surface px-3 text-sm font-medium text-fg-primary focus:border-brand focus:outline-none",
                          mode === "bn" && "font-bangla",
                        )}
                      />
                    </label>
                    <p className="text-[11px] leading-snug text-fg-muted">
                      {pick(
                        "Area selection personalizes service discovery for Sylhet City; exact technician dispatch is confirmed at booking.",
                        "এলাকা নির্বাচন সিলেট শহরের সেবা খোঁজা সহজ করে; চূড়ান্ত টেকনিশিয়ান অ্যাসাইনমেন্ট বুকিংয়ের সময় নিশ্চিত হয়।",
                      )}
                    </p>
                  </div>
                ) : null}
              </div>

              {/* Sticky Footer: Confirm Location + Secondary Controls */}
              <div className="shrink-0 space-y-2 border-t border-border-subtle bg-surface px-5 py-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))]">
                <button
                  type="button"
                  disabled={!isSupported}
                  onClick={handleConfirm}
                  data-testid="confirm-location-btn"
                  className={cn(
                    "flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] px-5 text-sm font-semibold text-white shadow-[var(--shadow-sm)] transition-[transform,opacity,background-color] duration-170 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45",
                    mode === "bn" && "font-bangla",
                  )}
                  style={{ background: "var(--grad-indigo-editorial)" }}
                >
                  {justConfirmed ? (
                    <>
                      <Check className="h-4.5 w-4.5" aria-hidden="true" />
                      <span>{pick("Location Confirmed", "অবস্থান নিশ্চিত হয়েছে")}</span>
                    </>
                  ) : (
                    <>
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                      <span>{pick("Confirm Location", "অবস্থান নিশ্চিত করুন")}</span>
                    </>
                  )}
                </button>

                <div className="flex items-center justify-between gap-2 text-xs">
                  <button
                    type="button"
                    onClick={closeLocationModal}
                    className={cn(
                      "cursor-pointer font-medium text-fg-secondary hover:text-fg-primary",
                      mode === "bn" && "font-bangla",
                    )}
                  >
                    {locationOnboardingMode
                      ? pick("Skip for now", "এখন এড়িয়ে যান")
                      : pick("Cancel", "বাতিল")}
                  </button>

                  {locationConfirmed ? (
                    <button
                      type="button"
                      onClick={handleClearSaved}
                      className="inline-flex cursor-pointer items-center gap-1 font-medium text-brand-ink hover:underline"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      <span className={cn(mode === "bn" && "font-bangla")}>
                        {pick("Clear saved location", "সংরক্ষিত এলাকা মুছুন")}
                      </span>
                    </button>
                  ) : null}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
