"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, MapPin, Search, X } from "lucide-react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { useLanguage } from "@/components/i18n/language-provider";
import { usePublicShell } from "@/components/layout/public-shell-context";
import { LocalizedPrice } from "@/components/shared/localized-price";
import { DEFAULT_CITY_ID, getAreasByCity } from "@/data/mock-areas";
import {
  getCategoryBySlug,
  MOCK_SAMPLE_SERVICES,
} from "@/data/mock-services";
import {
  matchesServiceMultilingualQuery,
  SEARCH_ALIAS_RULES,
} from "@/i18n/search-aliases";
import { cn } from "@/lib/cn";

const POPULAR_SHORTCUTS = [
  { query: "AC servicing", en: "AC Servicing", bn: "এসি সার্ভিসিং" },
  { query: "ফ্যান ঘুরে না", en: "Fan Repair", bn: "ফ্যান মেরামত" },
  { query: "kitchen cleaning", en: "Kitchen Cleaning", bn: "রান্নাঘর পরিষ্কার" },
  { query: "pani mistiri", en: "Plumbing", bn: "প্লাম্বিং" },
] as const;

/**
 * Hero-integrated multilingual smart service search reusing Phase 02 search-aliases logic.
 * Supports English, Bengali Unicode, and Banglish symptom queries without resetting user input on language switch.
 */
export function ServiceSearch() {
  const router = useRouter();
  const { mode, t } = useLanguage();
  const { selectedAreaId, setSelectedAreaId } = usePublicShell();

  const [query, setQuery] = React.useState("");
  const [isOpen, setIsOpen] = React.useState(false);
  const [activeIndex, setActiveIndex] = React.useState(-1);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const listboxId = React.useId();

  const sylhetAreas = React.useMemo(() => getAreasByCity(DEFAULT_CITY_ID), []);

  // Matching services from existing catalog using Phase 02 multilingual engine
  const matchingServices = React.useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      return MOCK_SAMPLE_SERVICES.filter((s) => s.featured).slice(0, 5);
    }
    return MOCK_SAMPLE_SERVICES.filter((service) => {
      const cat = getCategoryBySlug(service.category);
      return matchesServiceMultilingualQuery(
        service,
        trimmed,
        cat ? { en: cat.name, bn: cat.nameBn } : undefined,
      );
    }).slice(0, 6);
  }, [query]);

  // Close dropdown on outside click
  React.useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const navigateToSearch = React.useCallback(
    (term: string) => {
      const clean = term.trim();
      setIsOpen(false);
      const params = new URLSearchParams();
      if (clean) params.set("q", clean);
      if (selectedAreaId) params.set("area", selectedAreaId);
      const qs = params.toString();
      router.push(qs ? `/services?${qs}` : "/services");
    },
    [router, selectedAreaId],
  );

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (activeIndex >= 0 && matchingServices[activeIndex]) {
      setIsOpen(false);
      router.push(`/services/${matchingServices[activeIndex].slug}`);
      return;
    }
    navigateToSearch(query);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      setIsOpen(false);
      setActiveIndex(-1);
      return;
    }
    if (!isOpen && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
      setIsOpen(true);
      setActiveIndex(0);
      return;
    }
    if (!isOpen || matchingServices.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % matchingServices.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) =>
        prev <= 0 ? matchingServices.length - 1 : prev - 1,
      );
    }
  };

  const placeholderText =
    mode === "bn"
      ? t("landing.searchPlaceholder")
      : mode === "en"
        ? t("landing.searchPlaceholder")
        : `${t("landing.searchPlaceholder")} / আপনার কী সেবা প্রয়োজন?`;

  return (
    <div ref={containerRef} className="relative w-full">
      <form
        onSubmit={handleSubmit}
        role="search"
        aria-label={t("landing.searchPlaceholder")}
        className="flex flex-col gap-2 rounded-[var(--radius-lg)] border border-border-default bg-surface p-2 shadow-[var(--shadow-md)] transition-shadow focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/20 sm:flex-row sm:items-center"
      >
        {/* Sylhet Location Selector */}
        <div className="relative flex min-h-11 items-center gap-2 border-b border-border-subtle px-2.5 pb-1.5 sm:w-[175px] sm:shrink-0 sm:border-b-0 sm:border-r sm:pb-0">
          <MapPin
            className="h-4 w-4 shrink-0 text-brand"
            aria-hidden="true"
          />
          <label htmlFor="hero-sylhet-area" className="sr-only">
            {t("locations.sylhetCity")}
          </label>
          <select
            id="hero-sylhet-area"
            value={selectedAreaId}
            onChange={(e) => setSelectedAreaId(e.target.value)}
            className="w-full cursor-pointer appearance-none bg-transparent pr-2 text-sm font-semibold text-fg-primary focus:outline-none"
          >
            {sylhetAreas.map((area) => (
              <option
                key={area.id}
                value={area.id}
                className="bg-surface text-fg-primary"
              >
                {mode === "bn" ? area.nameBn : area.name}
              </option>
            ))}
          </select>
        </div>

        {/* Service Query Input */}
        <div className="relative flex min-h-11 flex-1 items-center gap-2 px-2">
          <Search
            className="h-4 w-4 shrink-0 text-fg-muted"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
              setActiveIndex(-1);
            }}
            onFocus={() => setIsOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder={placeholderText}
            role="combobox"
            aria-expanded={isOpen}
            aria-controls={listboxId}
            aria-autocomplete="list"
            aria-activedescendant={
              activeIndex >= 0 ? `${listboxId}-opt-${activeIndex}` : undefined
            }
            className="w-full bg-transparent text-sm text-fg-primary placeholder:text-fg-muted focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveIndex(-1);
                inputRef.current?.focus();
              }}
              aria-label={t("landing.searchClear")}
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-fg-muted transition-colors hover:bg-subtle hover:text-fg-primary"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        {/* Search Submit Button */}
        <button
          type="submit"
          className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-md)] bg-brand px-5 text-sm font-semibold text-fg-on-brand shadow-[var(--shadow-xs)] transition-all duration-200 hover:bg-brand-hover active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2"
        >
          <span>{t("landing.searchButton")}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>

      {/* Accessible Suggestions Dropdown */}
      {isOpen ? (
        <div
          id={listboxId}
          role="listbox"
          aria-label={t("landing.searchSuggestionsHeading")}
          className="absolute left-0 right-0 top-[calc(100%+8px)] z-40 overflow-hidden rounded-[var(--radius-lg)] border border-border-default bg-surface shadow-[var(--shadow-lg)]"
        >
          <div className="border-b border-border-subtle bg-subtle/60 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-fg-muted">
            {t("landing.searchSuggestionsHeading")}
          </div>

          {matchingServices.length > 0 ? (
            <ul className="max-h-72 divide-y divide-border-subtle/60 overflow-y-auto">
              {matchingServices.map((service, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li
                    key={service.id}
                    id={`${listboxId}-opt-${idx}`}
                    role="option"
                    aria-selected={isActive}
                  >
                    <Link
                      href={`/services/${service.slug}`}
                      onClick={() => setIsOpen(false)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={cn(
                        "flex items-center justify-between gap-3 px-4 py-3 text-sm transition-colors",
                        isActive
                          ? "bg-brand-wash text-brand-ink"
                          : "hover:bg-subtle",
                      )}
                    >
                      <div className="min-w-0">
                        <BilingualText
                          en={service.title}
                          bn={service.titleBn}
                          bothLayout="stacked"
                          className="truncate font-semibold text-fg-primary"
                          bnClassName="truncate text-xs text-fg-secondary"
                        />
                      </div>
                      <LocalizedPrice
                        pricingModel={service.pricingModel}
                        minBDT={service.estimatedMinBDT}
                        maxBDT={service.estimatedMaxBDT}
                        className="shrink-0 text-right"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="p-4 text-sm text-fg-secondary">
              <p>{t("landing.searchNoResults")}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {SEARCH_ALIAS_RULES.slice(0, 4).map((rule) => (
                  <button
                    key={rule.id}
                    type="button"
                    onClick={() => navigateToSearch(rule.suggestion.en)}
                    className="rounded-[var(--radius-sm)] border border-border-subtle bg-subtle px-2.5 py-1 text-xs font-medium text-fg-primary hover:border-brand hover:text-brand"
                  >
                    {mode === "bn" ? rule.suggestion.bn : rule.suggestion.en}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between border-t border-border-subtle bg-subtle/40 px-4 py-2.5 text-xs">
            <span className="text-fg-muted">
              {t("landing.searchHintPrefix")} ac thanda hoy na · ফ্যান ঘুরে না
            </span>
            <Link
              href="/services"
              onClick={() => setIsOpen(false)}
              className="font-semibold text-brand hover:underline"
            >
              {t("landing.searchBrowseAll")}
            </Link>
          </div>
        </div>
      ) : null}

      {/* Clickable Popular Search Shortcuts underneath search */}
      <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
        <span className="mr-1 font-medium text-fg-muted">
          {t("landing.heroShortcutsLabel")}
        </span>
        {POPULAR_SHORTCUTS.map((item) => (
          <button
            key={item.query}
            type="button"
            onClick={() => navigateToSearch(item.query)}
            className="inline-flex min-h-8 cursor-pointer items-center rounded-[var(--radius-sm)] border border-border-subtle bg-surface px-2.5 py-1 font-medium text-fg-secondary transition-colors hover:border-brand hover:bg-brand-wash hover:text-brand-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
          >
            {mode === "bn"
              ? item.bn
              : mode === "en"
                ? item.en
                : `${item.en} · ${item.bn}`}
          </button>
        ))}
      </div>
    </div>
  );
}
