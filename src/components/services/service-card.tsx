"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Layers, ShieldAlert, Wrench } from "lucide-react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { useLanguage } from "@/components/i18n/language-provider";
import { usePublicShell } from "@/components/layout/public-shell-context";
import { CATEGORY_ICONS } from "@/components/shared/CategoryCard";
import { LocalizedPrice } from "@/components/shared/localized-price";
import { Button, LinkButton } from "@/components/ui";
import { CATEGORY_ACCENTS } from "@/data/landing-config";
import { getCategoryBySlug } from "@/data/mock-services";
import { cn } from "@/lib/cn";
import { formatDurationMinutes } from "@/lib/format";
import type { ServiceItem } from "@/types/domain";
import { FavouriteButton } from "./favourite-button";

export interface ServiceCardProps {
  service: ServiceItem;
  view?: "grid" | "list";
}

export function ServiceCard({ service, view = "grid" }: ServiceCardProps) {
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

  const fulfillment = service.fulfillmentState ?? (service.pricingModel === "quote" ? "REQUEST_ONLY" : "AVAILABLE");
  const isQuote = service.pricingModel === "quote" || service.pricingMode === "QUOTE_ONLY";
  const isUnavailable = fulfillment === "UNAVAILABLE" || fulfillment === "COMING_SOON";
  const variantCount = service.variants?.length ?? 0;

  const summaryText =
    mode === "bn" ? (service.summaryBn ?? service.summary) : service.summary;

  return (
    <article
      className={cn(
        "group flex overflow-hidden rounded-[14px] border border-border-subtle bg-surface shadow-[var(--shadow-xs)] transition-[border-color,transform,box-shadow] duration-250 hover:-translate-y-1 hover:border-brand-border hover:shadow-[var(--shadow-md)]",
        view === "list" ? "flex-col sm:flex-row" : "flex-col",
      )}
    >
      {/* Service Photograph with Graceful Branded Fallback (120px mobile / 152px desktop in grid) */}
      <div
        className={cn(
          "relative shrink-0 overflow-hidden bg-subtle",
          view === "list"
            ? "h-[130px] w-full sm:h-auto sm:w-64"
            : "h-[120px] w-full sm:h-[148px] lg:h-[152px]",
        )}
        style={imgError ? { backgroundColor: accent.softBgHex } : undefined}
      >
        <Link
          href={`/services/${service.slug}`}
          aria-label={mode === "bn" ? service.titleBn : service.title}
          className="relative block h-full w-full"
        >
          {!imgError && service.imageSrc ? (
            <Image
              src={service.imageSrc}
              alt={mode === "bn" ? (service.imageAltBn ?? service.titleBn) : service.imageAlt}
              fill
              loading="lazy"
              sizes={
                view === "list"
                  ? "(max-width: 640px) 100vw, 256px"
                  : "(max-width: 640px) 50vw, (max-width: 1280px) 50vw, 33vw"
              }
              onError={() => setImgError(true)}
              className="object-cover transition-transform duration-300 ease-[var(--ease-quiet)] group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full min-h-[120px] w-full flex-col items-center justify-center gap-2 px-4 text-center">
              <CategoryIcon
                className="h-9 w-9"
                style={{ color: accent.accentHex }}
                aria-hidden="true"
              />
              <span className="text-xs font-semibold text-fg-secondary">
                {categoryLabel}
              </span>
            </div>
          )}
        </Link>

        {/* Colourful Category Badge */}
        <Link
          href={`/services/category/${service.category}`}
          className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-[var(--shadow-xs)] transition-transform duration-150 hover:scale-[1.03]"
          style={{
            backgroundColor: accent.softBgHex,
            color: accent.accentHex,
          }}
        >
          <CategoryIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span>{categoryLabel}</span>
        </Link>

        {/* Favourite Action */}
        <div className="absolute right-3 top-3">
          <FavouriteButton
            serviceId={service.id}
            serviceTitle={mode === "bn" ? service.titleBn : service.title}
          />
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        {/* Metadata Strip */}
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-fg-muted">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {formatDurationMinutes(service.durationMinutes, mode)}
          </span>
          {variantCount > 0 ? (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {pick(
                  `${variantCount} ${variantCount === 1 ? "option" : "options"}`,
                  `${variantCount}টি ধরন`,
                )}
              </span>
            </>
          ) : null}
          {service.requiresQualification ? (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-300">
                <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {pick("Qualified specialist", "দক্ষ বিশেষজ্ঞ")}
              </span>
            </>
          ) : null}
        </div>

        {/* Bilingual Title */}
        <h3 className="nf-service-title mt-2 text-fg-primary">
          <Link
            href={`/services/${service.slug}`}
            className="block transition-colors duration-150 hover:text-brand"
          >
            <BilingualText
              en={service.title}
              bn={service.titleBn}
              bothLayout="stacked"
              bnClassName="mt-0.5 text-xs font-medium text-fg-secondary"
            />
          </Link>
        </h3>

        <p className="mt-2 flex-1 line-clamp-2 text-sm leading-relaxed text-fg-secondary">
          {summaryText}
        </p>

        {/* Localized Price & Truthful Action Row */}
        <div className="mt-4 flex flex-wrap items-end justify-between gap-3 border-t border-border-subtle pt-4">
          <LocalizedPrice
            minBDT={service.estimatedMinBDT}
            maxBDT={service.estimatedMaxBDT}
            pricingModel={service.pricingModel}
            materialsExcluded={service.materialsExcluded}
          />

          <div className="flex items-center gap-1.5">
            <LinkButton
              href={`/services/${service.slug}`}
              variant="ghost"
              size="sm"
              className="min-h-10"
            >
              <BilingualText
                en="View Details"
                bn="বিস্তারিত দেখুন"
                bothLayout="primary-only"
              />
            </LinkButton>

            {isUnavailable ? (
              <span className="inline-flex min-h-10 items-center rounded-[var(--radius-md)] border border-border-subtle bg-subtle px-3 text-xs font-semibold text-fg-muted">
                {pick("Currently Unavailable", "বর্তমানে উপলব্ধ নয়")}
              </span>
            ) : isQuote || fulfillment === "REQUEST_ONLY" ? (
              <LinkButton
                href={`/services/${service.slug}#request-quote`}
                variant="outline"
                size="sm"
                className="min-h-10"
                rightIcon={<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
              >
                {pick("Request Quote", "কোটেশন অনুরোধ")}
              </LinkButton>
            ) : (
              <Button
                variant="primary"
                size="sm"
                className="min-h-10"
                rightIcon={<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
                onClick={() => openBooking({ serviceId: service.id })}
              >
                {pick("Book Now", "এখনই বুক করুন")}
              </Button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
