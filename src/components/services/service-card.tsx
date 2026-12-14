"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { usePublicShell } from "@/components/layout/public-shell-context";
import { Badge, type BadgeVariant, Button, LinkButton } from "@/components/ui";
import {
  AVAILABILITY_LABELS,
  AVAILABILITY_LABELS_BN,
  getCategoryBySlug,
} from "@/data/mock-services";
import { formatBDTRange, formatDurationMinutes } from "@/lib/format";
import type { ServiceAvailabilityTier, ServiceItem } from "@/types/domain";

const AVAILABILITY_BADGE: Record<ServiceAvailabilityTier, BadgeVariant> = {
  "same-day": "success",
  "next-day": "brand",
  scheduled: "neutral",
};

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

  const availabilityLabel = service.availabilityTier
    ? locale === "bn"
      ? AVAILABILITY_LABELS_BN[service.availabilityTier]
      : AVAILABILITY_LABELS[service.availabilityTier]
    : null;

  return (
    <article className="group flex flex-col overflow-hidden rounded-[var(--radius-lg)] border border-border-subtle bg-surface transition-colors duration-150 hover:border-border-strong">
      <Link
        href={`/services/${service.slug}`}
        aria-label={locale === "bn" ? service.titleBn : service.title}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-border-subtle bg-subtle"
      >
        <Image
          src={service.imageSrc}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href={`/services/category/${service.category}`}
            className="text-xs font-medium text-brand-ink hover:underline"
          >
            {categoryLabel}
          </Link>
          {availabilityLabel ? (
            <Badge variant={AVAILABILITY_BADGE[service.availabilityTier]} dot>
              {availabilityLabel}
            </Badge>
          ) : null}
        </div>

        <h3 className="mt-2.5 text-lg font-semibold leading-snug text-fg-primary">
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

        <div className="mt-4 flex items-center gap-4 text-xs text-fg-muted">
          <span className="inline-flex items-center gap-1.5">
            <Clock size={14} aria-hidden={true} />
            {pick(
              `Estimated visit ${formatDurationMinutes(service.durationMinutes)}`,
              `আনুমানিক সময় ${formatDurationMinutes(service.durationMinutes)}`,
            )}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-end justify-between gap-3 border-t border-border-subtle pt-4">
          <div>
            <span className="block text-[11px] font-medium text-fg-muted">
              {pick("Sample estimate (BDT)", "আনুমানিক খরচ (নমুনা)")}
            </span>
            <span className="font-mono text-base font-medium tabular-nums text-fg-primary">
              {formatBDTRange(service.estimatedMinBDT, service.estimatedMaxBDT)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <LinkButton
              href={`/services/${service.slug}`}
              variant="ghost"
              size="sm"
            >
              {pick("Details", "বিস্তারিত")}
            </LinkButton>
            <Button
              variant="outline"
              size="sm"
              rightIcon={<ArrowRight size={14} aria-hidden={true} />}
              onClick={() => openBooking({ serviceId: service.id })}
            >
              {pick("Book", "বুক করুন")}
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
