"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Wrench } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { CATEGORY_ICONS } from "@/components/shared/CategoryCard";
import { buttonClasses } from "@/components/ui";
import { getCategoryBySlug } from "@/data/mock-services";
import { cn } from "@/lib/cn";
import { formatBDT, formatBDTRange, formatDurationMinutes } from "@/lib/format";
import type { ServiceItem } from "@/types/domain";

export interface CompactServiceCardProps {
  service: ServiceItem;
  index?: number;
  variant?: "default" | "featured";
}

/**
 * Phase 02/04 Creative Popular Service Card.
 * - Alternating Soft Purple / Powder Blue subtle accent pills (zero green/orange/yellow).
 * - Supports horizontal editorial `featured` variant on desktop (`lg+`) for varied grid layouts.
 * - Smooth 240ms card elevation (-3px), 1.04x photo zoom, layered indigo shadow,
 *   animated arrow indicator, and preserved BDT starter pricing.
 */
export function CompactServiceCard({
  service,
  index = 0,
  variant = "default",
}: CompactServiceCardProps) {
  const isFeatured = variant === "featured";
  const { mode, t } = useLanguage();
  const [imgError, setImgError] = React.useState(false);

  const category = getCategoryBySlug(service.category);
  const CategoryIcon = CATEGORY_ICONS[service.category] ?? Wrench;

  const isBlueTone = index % 2 === 1;
  const pillClasses = isBlueTone
    ? "bg-powder-blue/90 text-brand-indigo dark:bg-powder-blue dark:text-brand-periwinkle"
    : "bg-soft-purple text-brand-ink dark:bg-brand-soft dark:text-brand";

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
    service.pricingMode === "QUOTE_ONLY" ||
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

  const actionHref = isQuote
    ? `/services/${service.slug}`
    : `/book?service=${encodeURIComponent(service.slug)}`;
  const actionLabel = isQuote
    ? t("landing.featuredViewDetails")
    : t("navigation.bookNow");

  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-[16px] border border-border-subtle bg-surface shadow-[var(--shadow-xs)] transition-[border-color,transform,box-shadow] duration-[240ms] ease-[var(--ease-quiet)] hover:-translate-y-[3px] hover:border-brand-border hover:shadow-[var(--shadow-md)] motion-reduce:hover:translate-y-0",
        isFeatured && "lg:flex-row",
      )}
    >
      {/* Real Service Photograph with 1.04x hover zoom */}
      <Link
        href={`/services/${service.slug}`}
        aria-label={title}
        className={cn(
          "relative block shrink-0 overflow-hidden",
          isFeatured
            ? "h-[156px] w-full sm:h-[172px] lg:h-auto lg:min-h-[214px] lg:w-[46%]"
            : "h-[126px] w-full sm:h-[144px] lg:h-[152px]",
          isBlueTone ? "bg-powder-blue/40" : "bg-soft-purple/60",
        )}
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
              isFeatured
                ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 28vw"
                : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 24vw"
            }
            onError={() => setImgError(true)}
            className="object-cover transition-transform duration-300 ease-[var(--ease-tactile)] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 px-3 text-center">
            <CategoryIcon
              className="h-6 w-6 text-brand"
              aria-hidden="true"
            />
            <span className="text-[11px] font-medium text-fg-muted">
              {categoryLabel}
            </span>
          </div>
        )}

        {/* Editorial Floating Category Pill */}
        <span
          lang={mode}
          className={cn(
            "pointer-events-none absolute top-2.5 left-2.5 inline-flex max-w-[78%] items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-[var(--shadow-xs)] backdrop-blur-xs",
            pillClasses,
            mode === "bn" && "font-bangla",
          )}
        >
          <CategoryIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span className="truncate">{categoryLabel}</span>
        </span>
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between gap-3.5 p-4 sm:p-5">
        <div className="min-w-0">
          {service.durationMinutes > 0 ? (
            <div className="flex items-center gap-1.5 text-[11.5px] font-medium text-fg-muted">
              <Clock className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              <span
                lang={mode}
                className={cn(mode === "bn" && "font-bangla")}
              >
                {formatDurationMinutes(service.durationMinutes, mode)}
              </span>
            </div>
          ) : null}

          <h3 className="mt-1.5">
            <Link
              href={`/services/${service.slug}`}
              lang={mode}
              className={cn(
                "block text-[16.5px] font-semibold leading-snug text-fg-primary transition-colors duration-150 group-hover:text-brand sm:text-[18px]",
                mode === "bn" && "font-bangla leading-[1.35]",
              )}
            >
              {title}
            </Link>
          </h3>

          <p
            lang={mode}
            className={cn(
              "mt-1.5 line-clamp-2 text-[13.5px] leading-relaxed text-fg-secondary sm:text-[14px]",
              mode === "bn" && "font-bangla",
            )}
          >
            {description}
          </p>
        </div>

        {/* Price & Action Button Row */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2.5 border-t border-border-subtle pt-3.5">
          <div className="min-w-0">
            <span
              lang={mode}
              className={cn(
                "block text-[15.5px] font-bold tabular-nums text-fg-primary sm:text-[16.5px]",
                mode === "bn" ? "font-bangla" : "nf-price",
              )}
            >
              {priceDisplay}
            </span>
          </div>

          <Link
            href={actionHref}
            lang={mode}
            className={buttonClasses({
              variant: isQuote ? "outline" : "primary",
              size: "sm",
              className: cn("px-3.5", mode === "bn" && "font-bangla"),
            })}
          >
            <span>{actionLabel}</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-[170ms] ease-[var(--ease-quiet)] group-hover:translate-x-[3px] motion-reduce:group-hover:translate-x-0"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
