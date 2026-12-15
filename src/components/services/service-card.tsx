"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { useLanguage } from "@/components/i18n/language-provider";
import { usePublicShell } from "@/components/layout/public-shell-context";
import { LocalizedPrice } from "@/components/shared/localized-price";
import { Button, LinkButton } from "@/components/ui";
import {
  AVAILABILITY_LABELS,
  AVAILABILITY_LABELS_BN,
  getCategoryBySlug,
} from "@/data/mock-services";
import { formatDurationMinutes } from "@/lib/format";
import type { ServiceItem } from "@/types/domain";

export interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const { mode, locale, pick } = useLanguage();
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

  const isQuote = service.pricingModel === "quote";

  return (
    <article className="group flex flex-col overflow-hidden rounded-[var(--radius-lg)] border border-border-subtle bg-surface shadow-[var(--shadow-xs)] transition-[box-shadow,transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-brand-border hover:shadow-[var(--shadow-md)]">
      <Link
        href={`/services/${service.slug}`}
        aria-label={mode === "bn" ? service.titleBn : service.title}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-subtle"
      >
        <Image
          src={service.imageSrc}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 ease-[var(--ease-quiet)] group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        {/* Clean Metadata Strip */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-fg-muted">
          <Link
            href={`/services/category/${service.category}`}
            className="font-semibold text-brand-ink transition-colors duration-150 hover:underline"
          >
            {categoryLabel}
          </Link>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
            {formatDurationMinutes(service.durationMinutes, mode)}
          </span>
          <span aria-hidden="true">·</span>
          <span>{availabilityLabel}</span>
        </div>

        {/* Single Semantic Bilingual Title Supporting All 3 Modes */}
        <h3 className="nf-service-title mt-2.5 text-fg-primary">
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

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-fg-secondary">
          {service.summary}
        </p>

        {/* Localized Price & Consistent Action Row */}
        <div className="mt-5 flex flex-wrap items-end justify-between gap-3 border-t border-border-subtle pt-4">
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
            >
              <BilingualText
                en="Details"
                bn="বিস্তারিত"
                bothLayout="primary-only"
              />
            </LinkButton>
            <Button
              variant={isQuote ? "outline" : "primary"}
              size="sm"
              rightIcon={<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
              onClick={() => openBooking({ serviceId: service.id })}
            >
              {isQuote
                ? pick("Get Quote", "কোটেশন")
                : pick("Book Now", "এখনই বুক করুন")}
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
