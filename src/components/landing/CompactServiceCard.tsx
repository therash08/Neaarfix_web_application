"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Wrench } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { CATEGORY_ICONS } from "@/components/shared/CategoryCard";
import { CATEGORY_ACCENTS } from "@/data/landing-config";
import { getCategoryBySlug } from "@/data/mock-services";
import { cn } from "@/lib/cn";
import { formatBDT, formatBDTRange } from "@/lib/format";
import type { ServiceItem } from "@/types/domain";

export interface CompactServiceCardProps {
  service: ServiceItem;
  index?: number;
}

/**
 * Modern colourful service card for the homepage.
 * Keeps photographs compact (120px mobile, 152px desktop) with colourful
 * category badges, serif titles, approved BDT estimates, and smooth hover motion.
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
    <motion.article
      initial={prefersReduced ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.38,
        delay: prefersReduced ? 0 : Math.min((index % 3) * 0.06, 0.18),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex h-full flex-col overflow-hidden rounded-[14px] border border-border-subtle bg-surface shadow-[var(--shadow-xs)] transition-[border-color,transform,box-shadow] duration-250 hover:-translate-y-1 hover:border-brand-border hover:shadow-[var(--shadow-md)]"
    >
      {/* Compact Real Photograph (120px mobile, 152px desktop) */}
      <Link
        href={`/services/${service.slug}`}
        aria-label={title}
        className="relative block h-[120px] w-full shrink-0 overflow-hidden bg-subtle sm:h-[148px] lg:h-[152px]"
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
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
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
      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        {categoryLabel ? (
          <span
            lang={mode}
            className={cn(
              "inline-flex w-fit max-w-full items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold",
              mode === "bn" && "font-bangla",
            )}
            style={{
              backgroundColor: accent.softBgHex,
              color: accent.accentHex,
            }}
          >
            <CategoryIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span className="truncate">{categoryLabel}</span>
          </span>
        ) : null}

        <h3 className="mt-2">
          <Link
            href={`/services/${service.slug}`}
            lang={mode}
            className={cn(
              "font-display block text-[15px] font-semibold leading-snug text-fg-primary transition-colors duration-150 group-hover:text-brand sm:text-[18px]",
              mode === "bn" && "leading-[1.35]",
            )}
          >
            {title}
          </Link>
        </h3>

        <p
          lang={mode}
          className={cn(
            "mt-1.5 flex-1 line-clamp-2 text-[12.5px] leading-relaxed text-fg-secondary sm:text-[14px]",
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
              "text-[14px] font-bold tabular-nums text-brand-navy dark:text-brand-ink sm:text-[15px]",
              mode === "bn" ? "font-bangla" : "nf-price",
            )}
          >
            {priceDisplay}
          </span>

          <Link
            href={`/services/${service.slug}`}
            lang={mode}
            className={cn(
              "inline-flex items-center gap-1 rounded-[7px] px-2 py-1 text-xs font-semibold text-brand transition-colors duration-150 hover:bg-brand-wash hover:text-brand-hover sm:text-[13px]",
              mode === "bn" && "font-bangla",
            )}
          >
            <span>{t("landing.featuredViewDetails")}</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
