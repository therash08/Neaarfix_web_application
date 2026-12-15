"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Wrench } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { CATEGORY_ICONS } from "@/components/shared/CategoryCard";
import { formatBDT, formatBDTRange } from "@/lib/format";
import { getCategoryBySlug } from "@/data/mock-services";
import { cn } from "@/lib/cn";
import type { ServiceItem } from "@/types/domain";

export interface CompactServiceCardProps {
  service: ServiceItem;
}

/**
 * Compact editorial service card specifically designed for the R03 homepage.
 * Enforces smaller photography (120px mobile, 152px desktop), thin warm border,
 * single-language serif title, and understated price + View Details row.
 */
export function CompactServiceCard({ service }: CompactServiceCardProps) {
  const { mode, t } = useLanguage();
  const [imgError, setImgError] = React.useState(false);

  const category = getCategoryBySlug(service.category);
  const CategoryIcon = CATEGORY_ICONS[service.category] ?? Wrench;

  const title = mode === "bn" ? service.titleBn : service.title;
  const description =
    mode === "bn" ? (service.summaryBn ?? service.summary) : service.summary;
  const categoryLabel = category
    ? mode === "bn"
      ? category.nameBn
      : category.name
    : "";

  const isQuote =
    service.pricingModel === "quote" ||
    (service.estimatedMinBDT <= 0 && service.estimatedMaxBDT <= 0);

  const priceDisplay = isQuote
    ? mode === "bn"
      ? "কোটেশন অনুরোধ"
      : "Request a quote"
    : service.pricingModel === "starting"
      ? mode === "bn"
        ? `শুরু ${formatBDT(service.estimatedMinBDT, "bn")}`
        : `From ${formatBDT(service.estimatedMinBDT, "en")}`
      : formatBDTRange(service.estimatedMinBDT, service.estimatedMaxBDT, mode);

  return (
    <article className="group flex flex-col overflow-hidden rounded-[10px] border border-border-subtle bg-surface transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-[2px] hover:border-border-strong hover:shadow-[var(--shadow-xs)]">
      {/* Compact Real Photograph (120px mobile, 152px desktop) */}
      <Link
        href={`/services/${service.slug}`}
        aria-label={title}
        className="relative block h-[120px] w-full shrink-0 overflow-hidden bg-subtle sm:h-[148px] lg:h-[152px]"
      >
        {!imgError && service.imageSrc ? (
          <Image
            src={service.imageSrc}
            alt={mode === "bn" ? (service.imageAltBn ?? service.titleBn) : service.imageAlt}
            fill
            loading="lazy"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
            onError={() => setImgError(true)}
            className="object-cover transition-transform duration-200 ease-[var(--ease-quiet)] group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-subtle px-3 text-center">
            <CategoryIcon className="h-6 w-6 text-brand" aria-hidden="true" />
            <span className="text-[11px] font-medium text-fg-muted">
              {categoryLabel}
            </span>
          </div>
        )}
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        {categoryLabel ? (
          <p
            lang={mode}
            className={cn(
              "truncate text-[11px] font-medium text-fg-muted",
              mode === "bn" && "font-bangla",
            )}
          >
            {categoryLabel}
          </p>
        ) : null}

        <h3 className="mt-1">
          <Link
            href={`/services/${service.slug}`}
            lang={mode}
            className={cn(
              "font-display block text-[15px] font-medium leading-snug text-fg-primary transition-colors duration-150 group-hover:text-brand sm:text-[18px]",
              mode === "bn" && "leading-[1.35]",
            )}
          >
            {title}
          </Link>
        </h3>

        <p
          lang={mode}
          className={cn(
            "mt-1.5 flex-1 line-clamp-2 text-[13px] leading-relaxed text-fg-secondary sm:text-[14px]",
            mode === "bn" && "font-bangla",
          )}
        >
          {description}
        </p>

        {/* Price & View Details Row */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 border-t border-border-subtle pt-3">
          <span
            lang={mode}
            className={cn(
              "text-[14px] font-semibold tabular-nums text-fg-primary sm:text-[15px]",
              mode === "bn" ? "font-bangla" : "nf-price",
            )}
          >
            {priceDisplay}
          </span>

          <Link
            href={`/services/${service.slug}`}
            lang={mode}
            className={cn(
              "inline-flex items-center gap-1 text-xs font-medium text-brand transition-colors duration-150 hover:text-brand-hover hover:underline underline-offset-4 sm:text-[13px]",
              mode === "bn" && "font-bangla",
            )}
          >
            <span>{t("landing.featuredViewDetails")}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
