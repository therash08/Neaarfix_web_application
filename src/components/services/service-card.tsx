"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Layers, ShieldAlert, Wrench } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { usePublicShell } from "@/components/layout/public-shell-context";
import { CATEGORY_ICONS } from "@/components/shared/CategoryCard";
import { LocalizedPrice } from "@/components/shared/localized-price";
import { Button, LinkButton } from "@/components/ui";
import { CATEGORY_ACCENTS } from "@/data/landing-config";
import { getCategoryBySlug } from "@/data/mock-services";
import { cn } from "@/lib/cn";
import { formatDurationMinutes } from "@/lib/format";
import { highlightSearchText } from "@/lib/search";
import type { ServiceItem } from "@/types/domain";
import { FavouriteButton } from "./favourite-button";

export interface ServiceCardProps {
  service: ServiceItem;
  view?: "grid" | "list";
  /** Optional active search query for subtle matched-term highlighting in title. */
  highlightQuery?: string;
}

function HighlightedTitle({
  text,
  query,
}: {
  text: string;
  query?: string;
}) {
  if (!query || query.trim().length < 2) return <>{text}</>;
  const segments = highlightSearchText(text, query);
  return (
    <>
      {segments.map((seg, idx) =>
        seg.highlighted ? (
          <mark
            key={idx}
            className="rounded-[3px] bg-brand-wash px-0.5 text-brand-ink"
          >
            {seg.text}
          </mark>
        ) : (
          <React.Fragment key={idx}>{seg.text}</React.Fragment>
        ),
      )}
    </>
  );
}

export function ServiceCard({
  service,
  view = "grid",
  highlightQuery,
}: ServiceCardProps) {
  const { mode, locale, pick } = useLanguage();
  const { openBooking } = usePublicShell();
  const [imgError, setImgError] = React.useState(false);

  const category = getCategoryBySlug(service.category);
  const accent = CATEGORY_ACCENTS[service.category];
  const CategoryIcon = CATEGORY_ICONS[service.category] ?? Wrench;

  const categoryLabel = category
    ? locale === "bn"
      ? category.nameBn
      : category.name
    : service.category;

  const fulfillment =
    service.fulfillmentState ??
    (service.pricingModel === "quote" ? "REQUEST_ONLY" : "AVAILABLE");
  const isQuote =
    service.pricingModel === "quote" || service.pricingMode === "QUOTE_ONLY";
  const isUnavailable =
    fulfillment === "UNAVAILABLE" || fulfillment === "COMING_SOON";
  const variantCount = service.variants?.length ?? 0;

  const activeTitle = mode === "bn" ? service.titleBn : service.title;
  const summaryText =
    mode === "bn" ? (service.summaryBn ?? service.summary) : service.summary;

  return (
    <article
      className={cn(
        "group overflow-hidden rounded-[14px] border border-border-subtle bg-surface shadow-[var(--shadow-xs)] transition-[border-color,transform,box-shadow] duration-[220ms] hover:-translate-y-[3px] hover:border-brand-border hover:shadow-[var(--shadow-md)] motion-reduce:hover:translate-y-0",
        view === "list"
          ? "flex flex-row"
          : "flex flex-row sm:flex-col",
      )}
    >
      {/* Thumbnail: Mobile compact horizontal (96px x 96px+) | Desktop grid (136px-144px tall) */}
      <div
        className={cn(
          "relative shrink-0 overflow-hidden bg-subtle",
          view === "list"
            ? "w-[100px] min-h-[108px] sm:w-52 sm:h-auto"
            : "w-[98px] min-h-[104px] sm:h-[136px] sm:w-full lg:h-[144px]",
        )}
        style={imgError ? { backgroundColor: accent.softBgHex } : undefined}
      >
        <Link
          href={`/services/${service.slug}`}
          aria-label={activeTitle}
          className="relative block h-full w-full"
        >
          {!imgError && service.imageSrc ? (
            <Image
              src={service.imageSrc}
              alt={
                mode === "bn"
                  ? (service.imageAltBn ?? service.titleBn)
                  : service.imageAlt
              }
              fill
              loading="lazy"
              sizes={
                view === "list"
                  ? "(max-width: 640px) 104px, 208px"
                  : "(max-width: 640px) 104px, (max-width: 1280px) 50vw, 33vw"
              }
              onError={() => setImgError(true)}
              className="object-cover transition-transform duration-300 ease-[var(--ease-quiet)] group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full min-h-[96px] w-full flex-col items-center justify-center gap-1.5 px-2 text-center">
              <CategoryIcon
                className="h-7 w-7 sm:h-8 sm:w-8"
                style={{ color: accent.accentHex }}
                aria-hidden="true"
              />
              <span className="hidden text-[11px] font-semibold text-fg-secondary sm:inline">
                {categoryLabel}
              </span>
            </div>
          )}
        </Link>

        {/* Colourful Category Badge (desktop/sm+ overlay; mobile shows inline label cleanly) */}
        <Link
          href={`/services/category/${service.category}`}
          className="hidden sm:inline-flex absolute left-2.5 top-2.5 items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold shadow-[var(--shadow-xs)] transition-transform duration-150 hover:scale-[1.03]"
          style={{
            backgroundColor: accent.softBgHex,
            color: accent.accentHex,
          }}
        >
          <CategoryIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span className="truncate max-w-[140px]">{categoryLabel}</span>
        </Link>

        {/* Favourite Action */}
        <div
          className={cn(
            "absolute right-1.5 top-1.5 sm:right-2.5 sm:top-2.5",
            view === "grid" && "scale-[0.85] sm:scale-100 origin-top-right",
          )}
        >
          <FavouriteButton
            serviceId={service.id}
            serviceTitle={activeTitle}
          />
        </div>
      </div>

      {/* Card Content */}
      <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-4">
        {/* Category pill on mobile only + metadata */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-fg-muted sm:text-xs">
          <span
            className="inline-flex sm:hidden items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] font-semibold"
            style={{
              backgroundColor: accent.softBgHex,
              color: accent.accentHex,
            }}
          >
            {categoryLabel}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
            {formatDurationMinutes(service.durationMinutes, mode)}
          </span>
          {variantCount > 0 ? (
            <span className="hidden sm:inline-flex items-center gap-1">
              <span aria-hidden="true">·</span>
              <Layers className="h-3 w-3 shrink-0" aria-hidden="true" />
              {pick(
                `${variantCount} ${variantCount === 1 ? "option" : "options"}`,
                `${variantCount}টি ধরন`,
              )}
            </span>
          ) : null}
          {service.requiresQualification ? (
            <span className="hidden sm:inline-flex items-center gap-1 text-amber-700 dark:text-amber-300">
              <span aria-hidden="true">·</span>
              <ShieldAlert className="h-3 w-3 shrink-0" aria-hidden="true" />
              {pick("Specialist", "বিশেষজ্ঞ")}
            </span>
          ) : null}
        </div>

        {/* Single-language Title (matching active locale strictly) */}
        <h3
          lang={mode}
          className={cn(
            "nf-service-title mt-1 line-clamp-2 text-[14.5px] font-semibold leading-snug text-fg-primary sm:mt-1.5 sm:text-[15.5px]",
            mode === "bn" && "font-bangla leading-[1.35]",
          )}
        >
          <Link
            href={`/services/${service.slug}`}
            className="transition-colors duration-150 hover:text-brand"
          >
            <HighlightedTitle text={activeTitle} query={highlightQuery} />
          </Link>
        </h3>

        {/* Summary (compact on mobile, 2 lines on desktop) */}
        <p
          lang={mode}
          className={cn(
            "mt-1 hidden flex-1 line-clamp-2 text-[13px] leading-relaxed text-fg-secondary sm:block",
            mode === "bn" && "font-bangla",
          )}
        >
          {summaryText}
        </p>

        {/* Price & Action Row */}
        <div className="mt-auto flex flex-wrap items-end justify-between gap-2 border-t border-border-subtle/80 pt-2.5 sm:mt-3.5 sm:pt-3">
          <LocalizedPrice
            minBDT={service.estimatedMinBDT}
            maxBDT={service.estimatedMaxBDT}
            pricingModel={service.pricingModel}
            materialsExcluded={service.materialsExcluded}
            compact
          />

          <div className="flex items-center gap-1.5">
            <LinkButton
              href={`/services/${service.slug}`}
              variant="ghost"
              size="sm"
              className="hidden sm:inline-flex min-h-9 px-2.5 text-xs"
            >
              {pick("Details", "বিস্তারিত")}
            </LinkButton>

            {isUnavailable ? (
              <span className="inline-flex min-h-8 items-center rounded-[var(--radius-md)] border border-border-subtle bg-subtle px-2.5 text-[11px] font-semibold text-fg-muted sm:min-h-9 sm:text-xs">
                {pick("Unavailable", "উপলব্ধ নয়")}
              </span>
            ) : isQuote || fulfillment === "REQUEST_ONLY" ? (
              <LinkButton
                href={`/book?service=${service.slug}`}
                variant="outline"
                size="sm"
                className="min-h-8 px-2.5 text-[11.5px] sm:min-h-9 sm:px-3 sm:text-xs"
                rightIcon={<ArrowRight className="h-3 w-3" aria-hidden="true" />}
              >
                {pick("Quote", "কোটেশন")}
              </LinkButton>
            ) : (
              <Button
                variant="primary"
                size="sm"
                className="min-h-8 px-2.5 text-[11.5px] sm:min-h-9 sm:px-3.5 sm:text-xs"
                rightIcon={<ArrowRight className="h-3 w-3" aria-hidden="true" />}
                onClick={() => openBooking({ serviceId: service.id })}
              >
                {pick("Book", "বুক")}
              </Button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
