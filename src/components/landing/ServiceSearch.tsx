"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Search, Wrench, X } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { usePublicShell } from "@/components/layout/public-shell-context";
import { CATEGORY_ICONS } from "@/components/shared/CategoryCard";
import { CATEGORY_ACCENTS } from "@/data/landing-config";
import {
  getCategoryBySlug,
  MOCK_SAMPLE_SERVICES,
  MOCK_SERVICE_CATEGORIES,
} from "@/data/mock-services";
import { highlightSearchText, searchServices } from "@/lib/search";
import { cn } from "@/lib/cn";
import type { ServiceCategorySlug } from "@/types/domain";

/**
 * Compact hero service search reusing NearFix's existing English, Bengali,
 * Banglish, and problem-based search alias engine.
 */
export function ServiceSearch() {
  const router = useRouter();
  const { mode, t } = useLanguage();
  const { selectedAreaId } = usePublicShell();

  const [query, setQuery] = React.useState("");
  const [debouncedQuery, setDebouncedQuery] = React.useState("");
  const [isOpen, setIsOpen] = React.useState(false);
  const [activeIndex, setActiveIndex] = React.useState(-1);

  const containerRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const listboxId = React.useId();

  React.useEffect(() => {
    const t = window.setTimeout(() => setDebouncedQuery(query), 150);
    return () => window.clearTimeout(t);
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
    return searchServices(MOCK_SAMPLE_SERVICES, trimmed, categoryLookup, 5).map(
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

  const placeholderText = t("landing.searchPlaceholder");

  return (
    <div ref={containerRef} className="relative w-full max-w-[520px]">
      <form
        onSubmit={handleSubmit}
        role="search"
        aria-label={placeholderText}
        className="flex h-[52px] items-center rounded-[var(--radius-md)] border border-border-default bg-surface p-1.5 shadow-[var(--shadow-xs)] transition-[border-color,box-shadow] duration-200 focus-within:border-brand focus-within:ring-2 focus-within:ring-focus-ring/20"
      >
        <div className="relative flex min-w-0 flex-1 items-center gap-2.5 pl-2.5 pr-1">
          <Search
            className="h-4 w-4 shrink-0 text-brand"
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
              "w-full min-w-0 bg-transparent text-sm text-fg-primary placeholder:text-fg-muted focus:outline-none",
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

        <button
          type="submit"
          lang={mode}
          className={cn(
            "inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-[9px] bg-brand-button px-4 text-sm font-semibold text-white transition-[background-color,transform] duration-[180ms] hover:bg-brand-button-hover active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
            mode === "bn" && "font-bangla",
          )}
        >
          <span>{t("landing.searchButton")}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </form>

      {/* Compact Single-Language Suggestions Dropdown (up to 5 results) */}
      {isOpen ? (
        <div
          id={listboxId}
          role="listbox"
          aria-label={t("landing.searchSuggestionsHeading")}
          className="nearfix-dropdown absolute left-0 right-0 top-[calc(100%+8px)] z-40 overflow-hidden rounded-[12px] border border-border-default bg-surface shadow-[var(--shadow-md)]"
        >
          {matchingServices.length > 0 ? (
            <ul className="divide-y divide-border-subtle">
              {matchingServices.map((service, idx) => {
                const isActive = idx === activeIndex;
                const category = getCategoryBySlug(service.category);
                const accent = CATEGORY_ACCENTS[service.category];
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
                        isActive ? "bg-brand-wash/70 text-fg-primary" : "hover:bg-subtle/75",
                      )}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span
                          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px]"
                          style={{
                            backgroundColor: accent.softBgHex,
                            color: accent.accentHex,
                          }}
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
                          {highlightSearchText(serviceTitle, debouncedQuery).map((seg, sIdx) =>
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
                        </span>
                      </span>
                      {categoryTitle ? (
                        <span
                          lang={mode}
                          className={cn(
                            "shrink-0 rounded-full bg-subtle px-2 py-0.5 text-[11px] font-medium text-fg-secondary",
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
            <div className="px-3.5 py-3 text-xs text-fg-secondary">
              <p lang={mode} className={cn(mode === "bn" && "font-bangla")}>
                {t("landing.searchNoResults")}
              </p>
            </div>
          )}

          <div className="flex items-center justify-between border-t border-border-subtle bg-subtle/60 px-3.5 py-2 text-xs">
            <span className="truncate text-fg-muted">
              {t("landing.searchHintPrefix")} fan ghure na · ফ্যান মেরামত
            </span>
            <Link
              href="/services"
              onClick={() => setIsOpen(false)}
              className={cn(
                "shrink-0 font-medium text-brand hover:underline underline-offset-4",
                mode === "bn" && "font-bangla",
              )}
            >
              {t("landing.searchBrowseAll")}
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}
