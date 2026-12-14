"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { usePublicShell } from "@/components/layout/public-shell-context";
import { Button, LinkButton } from "@/components/ui";
import {
  AVAILABILITY_LABELS,
  AVAILABILITY_LABELS_BN,
  getCategoryBySlug,
} from "@/data/mock-services";
import {
  formatServiceItemPrice,
  PRICING_MODEL_LABELS,
} from "@/data/service-pricing";
import { formatDurationMinutes } from "@/lib/format";
import type { ServiceItem } from "@/types/domain";

export interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const { locale, pick } = useLanguage();
  const { openBooking } = usePublicShell();
  const category = getCategoryBySlug(service.category);
  const categoryLabel = category
    ? locale === "bn"
      ? category.nameBn
      : category.name
    : service.category;

  const availabilityLabel =
    locale === "bn"
      ? AVAILABILITY_LABELS_BN[service.availabilityTier]
      : AVAILABILITY_LABELS[service.availabilityTier];

  const pricingTypeLabel = PRICING_MODEL_LABELS[service.pricingModel][locale];
  const priceDisplay = formatServiceItemPrice(service, locale);
  const isQuote = service.pricingModel === "quote";

  return (
    <article className="group flex flex-col overflow-hidden rounded-[var(--radius-lg)] bg-surface transition-shadow duration-200 hover:shadow-[var(--shadow-sm)]">
      <Link
        href={`/services/${service.slug}`}
        aria-label={locale === "bn" ? service.titleBn : service.title}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-subtle"
      >
        <Image
          src={service.imageSrc}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* Quiet Metadata Line (No Repetitive Badges) */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-fg-muted">
          <Link
            href={`/services/category/${service.category}`}
            className="font-semibold text-brand-ink transition-colors duration-150 hover:underline"
          >
            {categoryLabel}
          </Link>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Clock size={12} aria-hidden={true} />
            {formatDurationMinutes(service.durationMinutes)}
          </span>
          <span aria-hidden="true">·</span>
          <span>{availabilityLabel}</span>
        </div>

        {/* Refined Editorial Title Hierarchy */}
        <h3 className="mt-2.5 font-display text-[1.3rem] font-medium leading-snug text-fg-primary">
          <Link
            href={`/services/${service.slug}`}
            className="transition-colors duration-150 hover:text-brand-ink"
          >
            {locale === "bn" ? service.titleBn : service.title}
          </Link>
        </h3>

        <p
          lang={locale === "bn" ? "en" : "bn"}
          className="mt-0.5 text-xs text-fg-muted"
        >
          {locale === "bn" ? service.title : service.titleBn}
        </p>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-fg-secondary">
          {service.summary}
        </p>

        {/* Scannable Pricing & Clear Actions */}
        <div className="mt-5 flex flex-wrap items-end justify-between gap-3 border-t border-border-subtle pt-4">
          <div className="min-w-0">
            <span className="block text-[11px] font-medium text-fg-muted">
              {pricingTypeLabel}
              {service.materialsExcluded
                ? pick(" · Parts excl.", " · পার্টস আলাদা")
                : ""}
            </span>
            <span className="mt-0.5 block font-mono text-[1.0625rem] font-semibold tabular-nums text-fg-primary">
              {priceDisplay}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <LinkButton
              href={`/services/${service.slug}`}
              variant="ghost"
              size="sm"
            >
              {pick("Details", "বিস্তারিত")}
            </LinkButton>
            <Button
              variant={isQuote ? "outline" : "primary"}
              size="sm"
              rightIcon={<ArrowRight size={14} aria-hidden={true} />}
              onClick={() => openBooking({ serviceId: service.id })}
            >
              {isQuote
                ? pick("Get quote", "কোটেশন")
                : pick("Book", "বুক করুন")}
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
