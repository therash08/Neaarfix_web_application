"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  ChevronDown,
  Clock,
  MapPin,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion/tokens";
import { useLanguage } from "@/components/i18n/language-provider";
import {
  DEFAULT_AREA_ID,
  MOCK_SERVICE_AREAS,
  OTHER_SYLHET_AREA_ID,
  POPULAR_SYLHET_AREA_IDS,
  searchSylhetAreas,
} from "@/data/mock-areas";
import { cn } from "@/lib/cn";
import { formatLocalizedNumber } from "@/lib/format";
import { usePublicShell } from "./public-shell-context";

export interface LocationSelectorProps {
  /** "compact" for desktop navbar, "mobile-inline" for mobile top bar, "full" for drawers. */
  variant?: "compact" | "mobile-inline" | "full";
  className?: string;
}

/**
 * Searchable Sylhet City Corporation (46 areas + manual fallback) location selector.
 * Supports EN/BN names, alternative spellings, verified SCC ward numbers, recently selected areas,
 * keyboard navigation, and honest demo-coverage note.
 */
export function LocationSelector({
  variant = "compact",
  className,
}: LocationSelectorProps) {
  const { mode, pick } = useLanguage();
  const {
    selectedAreaId,
    setSelectedAreaId,
    customAreaText,
    setCustomAreaText,
    recentAreaIds,
    resetSelectedArea,
  } = usePublicShell();

  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [manualInput, setManualInput] = React.useState(customAreaText);
  const [showManualBox, setShowManualBox] = React.useState(false);
  const [activeIndex, setActiveIndex] = React.useState(0);

  const containerRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    setManualInput(customAreaText);
  }, [customAreaText]);

  const selectedArea = React.useMemo(
    () =>
      MOCK_SERVICE_AREAS.find((a) => a.id === selectedAreaId) ??
      MOCK_SERVICE_AREAS[0],
    [selectedAreaId],
  );

  const filteredAreas = React.useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      return MOCK_SERVICE_AREAS.filter((a) => !a.isOtherManual);
    }
    return searchSylhetAreas(trimmed).filter((a) => !a.isOtherManual);
  }, [query]);

  const recentAreas = React.useMemo(
    () =>
      recentAreaIds
        .map((id) => MOCK_SERVICE_AREAS.find((a) => a.id === id))
        .filter((a): a is NonNullable<typeof a> => Boolean(a) && !a?.isOtherManual),
    [recentAreaIds],
  );

  const popularAreas = React.useMemo(
    () =>
      POPULAR_SYLHET_AREA_IDS.map((id) =>
        MOCK_SERVICE_AREAS.find((a) => a.id === id),
      ).filter((a): a is NonNullable<typeof a> => Boolean(a)),
    [],
  );

  React.useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  React.useEffect(() => {
    if (!open) {
      setShowManualBox(false);
      return;
    }
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 10);

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleSelect = (areaId: string) => {
    setSelectedAreaId(areaId);
    setOpen(false);
    setQuery("");
    setShowManualBox(false);
    triggerRef.current?.focus();
  };

  const handleSaveManualArea = (event: React.FormEvent) => {
    event.preventDefault();
    const cleaned = manualInput.trim();
    if (!cleaned) return;
    setCustomAreaText(cleaned);
    setSelectedAreaId(OTHER_SYLHET_AREA_ID);
    setOpen(false);
    setQuery("");
    setShowManualBox(false);
    triggerRef.current?.focus();
  };

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (filteredAreas.length === 0) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filteredAreas.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) =>
        prev <= 0 ? filteredAreas.length - 1 : prev - 1,
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      const target = filteredAreas[activeIndex];
      if (target) handleSelect(target.id);
    }
  };

  const isManualActive = selectedArea.id === OTHER_SYLHET_AREA_ID;
  const activeName =
    isManualActive && customAreaText.trim()
      ? customAreaText.trim()
      : mode === "bn"
        ? selectedArea.nameBn
        : selectedArea.name;

  const displayLabel =
    mode === "bn" ? `${activeName}, সিলেট` : `${activeName}, Sylhet`;

  const isCompact = variant === "compact";
  const isMobileInline = variant === "mobile-inline";

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative",
        isCompact || isMobileInline ? "min-w-0 shrink" : "w-full",
        className,
      )}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={pick(
          `Select Location: ${displayLabel}`,
          `এলাকা নির্বাচন করুন: ${displayLabel}`,
        )}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "inline-flex cursor-pointer items-center justify-between gap-1.5 rounded-[8px] border transition-[background-color,border-color] duration-150",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
          isCompact
            ? "h-10 w-[170px] border-border-default bg-input px-2.5 text-[13px] font-medium text-fg-primary hover:border-border-strong hover:bg-surface"
            : isMobileInline
              ? "h-11 max-w-full border-transparent bg-transparent px-1.5 text-[13px] font-medium text-fg-primary hover:bg-subtle"
              : "h-11 w-full border-border-default bg-input px-3 text-sm font-medium text-fg-primary hover:border-border-strong",
        )}
      >
        <span className="flex min-w-0 items-center gap-1.5">
          <MapPin
            className="h-3.5 w-3.5 shrink-0 text-fg-secondary"
            aria-hidden="true"
          />
          <span
            lang={mode}
            className={cn("truncate", mode === "bn" && "font-bangla")}
          >
            {isMobileInline ? activeName : displayLabel}
          </span>
        </span>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 shrink-0 text-fg-muted transition-transform duration-150",
            open && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="location-dialog"
            role="dialog"
            aria-label={pick("Select Sylhet location", "সিলেটের এলাকা নির্বাচন")}
            initial={{ opacity: 0, y: 6, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.985 }}
            transition={{ duration: MOTION_DURATION.micro, ease: MOTION_EASE.out }}
            className={cn(
              "absolute z-50 mt-1.5 overflow-hidden rounded-[12px] border border-border-default bg-surface shadow-[var(--shadow-md)]",
              isCompact
                ? "left-0 w-[300px]"
                : isMobileInline
                  ? "right-0 w-[min(300px,calc(100vw-2rem))]"
                  : "left-0 right-0",
            )}
          >
          {/* Search Input */}
          <div className="border-b border-border-subtle p-2.5">
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-fg-muted"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder={pick(
                  "Search area or ward (e.g. Ward 14)...",
                  "এলাকা বা ওয়ার্ড খুঁজুন (যেমন: ওয়ার্ড ১৪)...",
                )}
                aria-label={pick("Search Sylhet area", "সিলেটের এলাকা খুঁজুন")}
                className={cn(
                  "h-9 w-full rounded-[8px] border border-border-subtle bg-canvas pl-8 pr-7 text-xs text-fg-primary placeholder:text-fg-muted focus:border-brand focus:outline-none",
                  mode === "bn" && "font-bangla",
                )}
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label={pick("Clear search", "অনুসন্ধান মুছুন")}
                  className="absolute right-1.5 inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-[4px] text-fg-muted hover:bg-muted hover:text-fg-primary"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>

          {/* Recently selected & Popular quick chips (when not searching) */}
          {!query.trim() && !showManualBox ? (
            <div className="space-y-2 border-b border-border-subtle bg-subtle/40 px-2.5 py-2">
              {recentAreas.length > 0 ? (
                <div>
                  <p className="mb-1 flex items-center gap-1 text-[10.5px] font-semibold uppercase tracking-wide text-fg-muted">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {pick("Recent", "সাম্প্রতিক")}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {recentAreas.map((area) => (
                      <button
                        key={`recent-${area.id}`}
                        type="button"
                        onClick={() => handleSelect(area.id)}
                        className={cn(
                          "cursor-pointer rounded-full border px-2 py-0.5 text-[11px] font-medium transition-colors",
                          area.id === selectedAreaId
                            ? "border-brand bg-brand-wash text-brand-ink"
                            : "border-border-subtle bg-surface text-fg-secondary hover:border-border-strong hover:text-fg-primary",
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
                <p className="mb-1 text-[10.5px] font-semibold uppercase tracking-wide text-fg-muted">
                  {pick("Popular areas", "জনপ্রিয় এলাকা")}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {popularAreas.slice(0, 6).map((area) => (
                    <button
                      key={`pop-${area.id}`}
                      type="button"
                      onClick={() => handleSelect(area.id)}
                      className={cn(
                        "cursor-pointer rounded-full border px-2 py-0.5 text-[11px] font-medium transition-colors",
                        area.id === selectedAreaId
                          ? "border-brand bg-brand-wash text-brand-ink"
                          : "border-border-subtle bg-surface text-fg-secondary hover:border-border-strong hover:text-fg-primary",
                        mode === "bn" && "font-bangla",
                      )}
                    >
                      {mode === "bn" ? area.nameBn : area.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          {/* Manual "Other area in Sylhet" entry form */}
          {showManualBox ? (
            <form onSubmit={handleSaveManualArea} className="space-y-2 p-3">
              <label
                htmlFor="nf-manual-sylhet-area"
                className={cn(
                  "block text-xs font-medium text-fg-primary",
                  mode === "bn" && "font-bangla",
                )}
              >
                {pick(
                  "Enter your neighborhood in Sylhet",
                  "সিলেটের আপনার এলাকার নাম লিখুন",
                )}
              </label>
              <input
                id="nf-manual-sylhet-area"
                type="text"
                value={manualInput}
                onChange={(e) => setManualInput(e.target.value)}
                placeholder={pick(
                  "e.g. Ghashitula, Modina Market Lane",
                  "যেমন: ঘাসিটুলা, মদিনা মার্কেট লেন",
                )}
                maxLength={80}
                className="h-9 w-full rounded-[8px] border border-border-default bg-canvas px-2.5 text-xs text-fg-primary focus:border-brand focus:outline-none"
                autoFocus
              />
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowManualBox(false)}
                  className="cursor-pointer rounded-[6px] px-2.5 py-1.5 text-xs font-medium text-fg-secondary hover:bg-muted"
                >
                  {pick("Back", "ফিরে যান")}
                </button>
                <button
                  type="submit"
                  disabled={!manualInput.trim()}
                  className="cursor-pointer rounded-[6px] bg-brand-button px-3 py-1.5 text-xs font-semibold text-on-brand transition-colors hover:bg-brand-button-hover disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {pick("Save area", "সংরক্ষণ")}
                </button>
              </div>
            </form>
          ) : (
            <>
              {/* Full Area List */}
              <ul
                role="listbox"
                aria-label={pick(
                  "Sylhet City Corporation neighborhoods",
                  "সিলেট সিটি কর্পোরেশনের এলাকাসমূহ",
                )}
                className="max-h-56 overflow-y-auto p-1"
              >
                {filteredAreas.length > 0 ? (
                  filteredAreas.map((area, idx) => {
                    const isSelected = area.id === selectedAreaId;
                    const isHighlighted = idx === activeIndex;
                    const areaTitle =
                      mode === "bn" ? area.nameBn : area.name;
                    const wardText =
                      area.wardVerified && area.wardNumber
                        ? mode === "bn"
                          ? `ওয়ার্ড ${formatLocalizedNumber(area.wardNumber, "bn")}`
                          : `Ward ${area.wardNumber}`
                        : null;

                    return (
                      <li
                        key={area.id}
                        role="option"
                        aria-selected={isSelected}
                      >
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => handleSelect(area.id)}
                          className={cn(
                            "flex w-full cursor-pointer items-center justify-between gap-2 rounded-[7px] px-2.5 py-2 text-left text-xs transition-colors duration-100",
                            isSelected
                              ? "bg-brand-wash font-semibold text-brand-ink"
                              : isHighlighted
                                ? "bg-muted text-fg-primary"
                                : "text-fg-primary hover:bg-muted",
                          )}
                        >
                          <span className="min-w-0 flex-1 truncate">
                            <span
                              lang={mode}
                              className={cn(mode === "bn" && "font-bangla")}
                            >
                              {areaTitle}
                            </span>
                            {wardText ? (
                              <span className="ml-1.5 text-[10.5px] font-normal text-fg-muted">
                                · {wardText}
                              </span>
                            ) : null}
                          </span>
                          {isSelected ? (
                            <Check
                              className="h-3.5 w-3.5 shrink-0 text-brand"
                              aria-hidden="true"
                            />
                          ) : null}
                        </button>
                      </li>
                    );
                  })
                ) : (
                  <li className="px-3 py-4 text-center text-xs text-fg-muted">
                    {pick(
                      "No matching area found.",
                      "কোনো এলাকা পাওয়া যায়নি।",
                    )}
                  </li>
                )}
              </ul>

              {/* Footer Actions: Manual Area + Reset + Honest Note */}
              <div className="space-y-1.5 border-t border-border-subtle bg-subtle/60 p-2">
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setShowManualBox(true)}
                    className={cn(
                      "cursor-pointer text-xs font-medium text-brand-ink hover:underline underline-offset-2",
                      mode === "bn" && "font-bangla",
                    )}
                  >
                    {pick(
                      "+ Other area in Sylhet",
                      "+ সিলেটের অন্য এলাকা লিখুন",
                    )}
                  </button>

                  {selectedAreaId !== DEFAULT_AREA_ID ? (
                    <button
                      type="button"
                      onClick={() => {
                        resetSelectedArea();
                        setQuery("");
                        setOpen(false);
                        triggerRef.current?.focus();
                      }}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-[5px] px-1.5 py-0.5 text-[11px] font-medium text-fg-secondary transition-colors hover:bg-muted hover:text-fg-primary"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      <span>{pick("Reset", "রিসেট")}</span>
                    </button>
                  ) : null}
                </div>

                <p
                  className={cn(
                    "text-[10.5px] leading-snug text-fg-muted",
                    mode === "bn" && "font-bangla",
                  )}
                >
                  {pick(
                    "Demo area selector — live technician availability is not confirmed.",
                    "ডেমো এলাকা নির্বাচক — তাৎক্ষণিক টেকনিশিয়ান উপস্থিতি নিশ্চিত নয়।",
                  )}
                </p>
              </div>
            </>
          )}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
