"use client";

import * as React from "react";
import { Check, ChevronDown, MapPin, RotateCcw, Search, X } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { DEFAULT_AREA_ID, MOCK_SERVICE_AREAS } from "@/data/mock-areas";
import { cn } from "@/lib/cn";
import { usePublicShell } from "./public-shell-context";

export interface LocationSelectorProps {
  /** "compact" for desktop navbar (150-180px), "full" for mobile drawer. */
  variant?: "compact" | "full";
  className?: string;
}

/**
 * Minimal searchable Sylhet location selector with keyboard navigation,
 * Escape dismissal, focus restoration, and verified EN/BN area names.
 */
export function LocationSelector({
  variant = "compact",
  className,
}: LocationSelectorProps) {
  const { mode, pick } = useLanguage();
  const { selectedAreaId, setSelectedAreaId, resetSelectedArea } =
    usePublicShell();

  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);

  const containerRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const selectedArea = React.useMemo(
    () =>
      MOCK_SERVICE_AREAS.find((a) => a.id === selectedAreaId) ??
      MOCK_SERVICE_AREAS[0],
    [selectedAreaId],
  );

  const filteredAreas = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MOCK_SERVICE_AREAS;
    return MOCK_SERVICE_AREAS.filter(
      (area) =>
        area.name.toLowerCase().includes(q) ||
        area.nameBn.toLowerCase().includes(q) ||
        area.id.toLowerCase().includes(q),
    );
  }, [query]);

  React.useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  React.useEffect(() => {
    if (!open) return;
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

  const displayLabel =
    mode === "bn"
      ? `${selectedArea.nameBn}, সিলেট`
      : `${selectedArea.name}, Sylhet`;

  const isCompact = variant === "compact";

  return (
    <div
      ref={containerRef}
      className={cn("relative", isCompact ? "shrink-0" : "w-full", className)}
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
          "inline-flex cursor-pointer items-center justify-between gap-1.5 rounded-[6px] border border-border-default bg-surface px-2.5 text-xs font-medium text-fg-primary transition-[background-color,border-color] duration-150",
          "hover:border-border-strong hover:bg-muted/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
          isCompact ? "h-9 w-[166px]" : "h-10 w-full text-sm",
        )}
      >
        <span className="flex min-w-0 items-center gap-1.5">
          <MapPin
            className="h-3.5 w-3.5 shrink-0 text-brand"
            aria-hidden="true"
          />
          <span
            lang={mode}
            className={cn("truncate", mode === "bn" && "font-bangla")}
          >
            {displayLabel}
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

      {open ? (
        <div
          role="dialog"
          aria-label={pick("Select Sylhet location", "সিলেটের এলাকা নির্বাচন")}
          className={cn(
            "nearfix-dropdown absolute z-50 mt-1.5 overflow-hidden rounded-[8px] border border-border-default bg-surface shadow-[var(--shadow-sm)]",
            isCompact ? "right-0 w-64" : "left-0 right-0",
          )}
        >
          {/* Search Input */}
          <div className="border-b border-border-subtle p-2">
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
                placeholder={pick("Search location...", "এলাকা খুঁজুন...")}
                aria-label={pick("Search location", "এলাকা খুঁজুন")}
                className="h-8 w-full rounded-[6px] border border-border-subtle bg-canvas pl-8 pr-7 text-xs text-fg-primary placeholder:text-fg-muted focus:border-brand focus:outline-none"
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

          {/* Location List */}
          <ul
            role="listbox"
            aria-label={pick("Sylhet neighborhoods", "সিলেটের এলাকাসমূহ")}
            className="max-h-60 overflow-y-auto p-1"
          >
            {filteredAreas.length > 0 ? (
              filteredAreas.map((area, idx) => {
                const isSelected = area.id === selectedAreaId;
                const isHighlighted = idx === activeIndex;
                const areaLabel =
                  mode === "bn"
                    ? `${area.nameBn}, সিলেট`
                    : `${area.name}, Sylhet`;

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
                        "flex w-full cursor-pointer items-center justify-between gap-2 rounded-[6px] px-2.5 py-2 text-left text-xs transition-colors duration-100",
                        isSelected
                          ? "bg-brand-wash font-medium text-brand-ink"
                          : isHighlighted
                            ? "bg-muted text-fg-primary"
                            : "text-fg-primary hover:bg-muted",
                      )}
                    >
                      <span
                        lang={mode}
                        className={cn("truncate", mode === "bn" && "font-bangla")}
                      >
                        {areaLabel}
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
                {pick("No matching area found.", "কোনো এলাকা পাওয়া যায়নি।")}
              </li>
            )}
          </ul>

          {/* Reset to default area when customized */}
          {selectedAreaId !== DEFAULT_AREA_ID ? (
            <div className="border-t border-border-subtle bg-subtle/60 p-1.5">
              <button
                type="button"
                onClick={() => {
                  resetSelectedArea();
                  setQuery("");
                  setOpen(false);
                  triggerRef.current?.focus();
                }}
                className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-[6px] px-2 py-1.5 text-xs font-medium text-fg-secondary transition-colors hover:bg-muted hover:text-fg-primary"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>
                  {pick("Reset to default area", "ডিফল্ট এলাকায় ফিরুন")}
                </span>
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
