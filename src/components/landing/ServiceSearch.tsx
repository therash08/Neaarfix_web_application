"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Search, Wrench, X } from "lucide-react";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion/tokens";
import { useLanguage } from "@/components/i18n/language-provider";
import { usePublicShell } from "@/components/layout/public-shell-context";
import { CATEGORY_ICONS } from "@/components/shared/CategoryCard";
import {
  getCategoryBySlug,
  MOCK_SAMPLE_SERVICES,
  MOCK_SERVICE_CATEGORIES,
} from "@/data/mock-services";
import { highlightSearchText, searchServices } from "@/lib/search";
import { cn } from "@/lib/cn";
import type { ServiceCategorySlug } from "@/types/domain";

export interface ServiceSearchProps {
  /**
   * "hero" — full search with submit button (default).
   * "header" — compact desktop navbar search input.
   * "mobile-header" — full-width native-app mobile top bar search input.
   */
  variant?: "hero" | "header" | "mobile-header";
  className?: string;
}

/**
 * Reusable marketplace service search powered by NearFix's English, Bengali,
 * Banglish, and problem-based search alias engine.
 */
export function ServiceSearch({
  variant = "hero",
  className,
}: ServiceSearchProps) {
  const router = useRouter();
  const { mode, t, pick } = useLanguage();
  const { selectedAreaId } = usePublicShell();

  const [query, setQuery] = React.useState("");
  const [debouncedQuery, setDebouncedQuery] = React.useState("");
  const [isOpen, setIsOpen] = React.useState(false);
  const [activeIndex, setActiveIndex] = React.useState(-1);

  const containerRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const listboxId = React.useId();

  React.useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedQuery(query), 150);
    return () => window.clearTimeout(timer);
  }, [query]);

  const categoryLookup = React.useMemo(() => {
    const map = new Map<ServiceCategorySlug, { en: string; bn: string }>();
    for (const c of MOCK_SERVICE_CATEGORIES) {
      map.set(c.slug, { en: c.name, bn: c.nameBn });
    }
    return map;
  }, []);

  const matchingServices = React.useMemo(() => {
    const trimmed = debouncedQuery.trim();
    if (!trimmed) {
      return MOCK_SAMPLE_SERVICES.filter((svc) => svc.featured).slice(0, 5);
    }
    return searchServices(MOCK_SAMPLE_SERVICES, trimmed, categoryLookup, 6).map(
      (hit) => hit.service,
    );
  }, [debouncedQuery, categoryLookup]);

  React.useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, []);

  const navigateToSearch = (rawQuery: string) => {
    const cleaned = rawQuery.trim();
    const params = new URLSearchParams();
    if (cleaned) params.set("q", cleaned);
    if (selectedAreaId) params.set("area", selectedAreaId);
    setIsOpen(false);
    router.push(params.toString() ? `/services?${params.toString()}` : "/services");
  };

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

  const isHeader = variant === "header";
  const isMobileHeader = variant === "mobile-header";
  const placeholderText = isHeader
    ? pick("Search for services...", "সেবা খুঁজুন...")
    : isMobileHeader
      ? pick("Search for 'AC service', 'fan', 'cleaning'...", "'এসি', 'ফ্যান', 'ক্লিনিং' খুঁজুন...")
      : t("landing.searchPlaceholder");

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative",
        isHeader ? "w-[220px] 2xl:w-[260px]" : "w-full",
        variant === "hero" && "max-w-[520px]",
        className,
      )}
    >
      <form
        onSubmit={handleSubmit}
        role="search"
        aria-label={t("landing.searchPlaceholder")}
        className={cn(
          "flex items-center border transition-[border-color,background-color,box-shadow] duration-150 focus-within:border-focus-ring focus-within:bg-surface focus-within:ring-2 focus-within:ring-focus-ring/15",
          isHeader
            ? "h-10 rounded-[8px] border-border-default bg-input px-2.5"
            : isMobileHeader
              ? "h-11 rounded-[10px] border-border-default bg-input px-3"
              : "h-[52px] rounded-[10px] border-border-default bg-surface p-1.5",
        )}
      >
        <div
          className={cn(
            "relative flex min-w-0 flex-1 items-center gap-2",
            variant === "hero" && "pl-2 pr-1",
          )}
        >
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
            lang={mode}
            className={cn(
              "w-full min-w-0 bg-transparent text-fg-primary placeholder:text-fg-muted focus:outline-none",
              isHeader ? "text-[13px]" : "text-sm",
              mode === "bn" && "font-bangla",
            )}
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
              className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[6px] text-fg-muted transition-colors hover:bg-muted hover:text-fg-primary"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        {variant === "hero" ? (
          <button
            type="submit"
            lang={mode}
            className={cn(
              "group inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-[8px] bg-brand-button px-4 text-sm font-semibold text-on-brand transition-[background-color,transform] duration-150 hover:bg-brand-button-hover active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
              mode === "bn" && "font-bangla",
            )}
          >
            <span>{t("landing.searchButton")}</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-180 ease-[var(--ease-quiet)] group-hover:translate-x-[3px] motion-reduce:group-hover:translate-x-0"
              aria-hidden="true"
            />
          </button>
        ) : null}
      </form>

      {/* Smooth Animated Search Suggestions Dropdown */}
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            key="search-suggestions"
            id={listboxId}
            role="listbox"
            aria-label={t("landing.searchSuggestionsHeading")}
            initial={{ opacity: 0, y: 6, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.99 }}
            transition={{ duration: MOTION_DURATION.micro, ease: MOTION_EASE.out }}
            className={cn(
              "absolute top-[calc(100%+6px)] z-50 overflow-hidden rounded-[12px] border border-border-default bg-surface shadow-[var(--shadow-md)]",
              isHeader ? "right-0 w-[340px]" : "left-0 right-0",
            )}
          >
          {matchingServices.length > 0 ? (
            <ul className="divide-y divide-border-subtle">
              {matchingServices.map((service, idx) => {
                const isActive = idx === activeIndex;
                const category = getCategoryBySlug(service.category);
                const CategoryIcon = CATEGORY_ICONS[service.category] ?? Wrench;
                const serviceTitle =
                  mode === "bn" ? service.titleBn : service.title;
                const categoryTitle = category
                  ? mode === "bn"
                    ? category.nameBn
                    : category.name
                  : "";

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
                        "flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm transition-colors duration-150",
                        isActive
                          ? "bg-brand-soft text-fg-primary"
                          : "hover:bg-subtle",
                      )}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span
                          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] bg-subtle text-fg-secondary"
                          aria-hidden="true"
                        >
                          <CategoryIcon className="h-3.5 w-3.5" />
                        </span>
                        <span
                          lang={mode}
                          className={cn(
                            "truncate font-medium text-fg-primary",
                            mode === "bn" && "font-bangla",
                          )}
                        >
                          {highlightSearchText(serviceTitle, debouncedQuery).map(
                            (seg, sIdx) =>
                              seg.highlighted ? (
                                <mark
                                  key={sIdx}
                                  className="rounded-[3px] bg-brand-soft px-0.5 text-brand-ink"
                                >
                                  {seg.text}
                                </mark>
                              ) : (
                                <React.Fragment key={sIdx}>
                                  {seg.text}
                                </React.Fragment>
                              ),
                          )}
                        </span>
                      </span>
                      {categoryTitle ? (
                        <span
                          lang={mode}
                          className={cn(
                            "shrink-0 text-[11px] font-medium text-fg-muted",
                            mode === "bn" && "font-bangla",
                          )}
                        >
                          {categoryTitle}
                        </span>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="px-3.5 py-3.5 text-xs text-fg-secondary">
              <p lang={mode} className={cn(mode === "bn" && "font-bangla")}>
                {t("landing.searchNoResults")}
              </p>
            </div>
          )}

          <div className="flex items-center justify-between border-t border-border-subtle bg-subtle px-3.5 py-2 text-xs">
            <span className="truncate text-fg-muted">
              {t("landing.searchHintPrefix")} fan ghure na · ফ্যান মেরামত
            </span>
            <Link
              href="/services"
              onClick={() => setIsOpen(false)}
              className={cn(
                "shrink-0 font-medium text-brand-ink hover:underline underline-offset-4",
                mode === "bn" && "font-bangla",
              )}
            >
              {t("landing.searchBrowseAll")}
            </Link>
          </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
