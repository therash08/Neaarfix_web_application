"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Clock, Wrench } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { CATEGORY_ICONS } from "@/components/shared/CategoryCard";
import { buttonClasses } from "@/components/ui";
import { CATEGORY_ACCENTS } from "@/data/landing-config";
import { getCategoryBySlug } from "@/data/mock-services";
import { cn } from "@/lib/cn";
import { formatBDT, formatBDTRange, formatDurationMinutes } from "@/lib/format";
import type { ServiceItem } from "@/types/domain";

export interface CompactServiceCardProps {
  service: ServiceItem;
  index?: number;
}

/**
 * Phase 1 Compact Popular Service Card.
 * - Image height: 108px mobile / 136px tablet / 144px desktop (compact!)
 * - Clean title, short 2-line description, estimated duration, preserved price/quote,
 *   and solid Book Now / View Details button.
 */
export function CompactServiceCard({
  service,
  index = 0,
}: CompactServiceCardProps) {
  const { mode, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [imgError, setImgError] = React.useState(false);

  const category = getCategoryBySlug(service.category);
  const accent = CATEGORY_ACCENTS[service.category];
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
    <motion.article
      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.35,
        delay: prefersReduced ? 0 : Math.min((index % 3) * 0.05, 0.15),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex h-full flex-col overflow-hidden rounded-[14px] border border-border-subtle bg-surface shadow-[var(--shadow-xs)] transition-[border-color,transform,box-shadow] duration-[200ms] hover:-translate-y-1 hover:border-brand-border hover:shadow-[var(--shadow-md)]"
    >
      {/* Compact Real Photograph (108px mobile, 136px tablet, 144px desktop) */}
      <Link
        href={`/services/${service.slug}`}
        aria-label={title}
        className="relative block h-[108px] w-full shrink-0 overflow-hidden bg-subtle sm:h-[136px] lg:h-[144px]"
        style={imgError ? { backgroundColor: accent.softBgHex } : undefined}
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
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            onError={() => setImgError(true)}
            className="object-cover transition-transform duration-300 ease-[var(--ease-quiet)] group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 px-3 text-center">
            <CategoryIcon
              className="h-6 w-6"
              style={{ color: accent.accentHex }}
              aria-hidden="true"
            />
            <span className="text-[11px] font-medium text-fg-muted">
              {categoryLabel}
            </span>
          </div>
        )}
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-4.5">
        <div className="flex items-center justify-between gap-2 text-xs text-fg-muted">
          <span
            lang={mode}
            className={cn(
              "inline-flex min-w-0 items-center gap-1 font-medium text-fg-secondary",
              mode === "bn" && "font-bangla",
            )}
          >
            <CategoryIcon
              className="h-3.5 w-3.5 shrink-0"
              style={{ color: accent.accentHex }}
              aria-hidden="true"
            />
            <span className="truncate">{categoryLabel}</span>
          </span>

          {service.durationMinutes > 0 ? (
            <span
              lang={mode}
              className={cn(
                "inline-flex shrink-0 items-center gap-1 whitespace-nowrap",
                mode === "bn" && "font-bangla",
              )}
            >
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {formatDurationMinutes(service.durationMinutes, mode)}
            </span>
          ) : null}
        </div>

        <h3 className="mt-2">
          <Link
            href={`/services/${service.slug}`}
            lang={mode}
            className={cn(
              "block text-[16px] font-semibold leading-snug text-fg-primary transition-colors duration-150 group-hover:text-brand-button dark:group-hover:text-brand-ink sm:text-[17.5px]",
              mode === "bn" && "font-bangla leading-[1.35]",
            )}
          >
            {title}
          </Link>
        </h3>

        <p
          lang={mode}
          className={cn(
            "mt-1.5 flex-1 line-clamp-2 text-[13.5px] leading-relaxed text-fg-secondary sm:text-[14px]",
            mode === "bn" && "font-bangla",
          )}
        >
          {description}
        </p>

        {/* Price & Action Button Row */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 border-t border-border-subtle pt-3.5">
          <div className="min-w-0">
            <span
              lang={mode}
              className={cn(
                "block text-[15px] font-bold tabular-nums text-fg-primary sm:text-[16px]",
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
            {isQuote ? (
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-[180ms] group-hover:translate-x-[3px]"
                aria-hidden="true"
              />
            ) : null}
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
