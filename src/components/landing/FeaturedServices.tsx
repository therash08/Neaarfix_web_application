"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { MOCK_SAMPLE_SERVICES } from "@/data/mock-services";
import { cn } from "@/lib/cn";
import type { ServiceItem } from "@/types/domain";
import { CompactServiceCard } from "./CompactServiceCard";

const HOMEPAGE_FEATURED_SLUGS = [
  "ac-basic-servicing",
  "ceiling-fan-inspection-repair",
  "sink-faucet-leak-repair",
  "bathroom-cleaning",
  "refrigerator-diagnosis",
  "full-apartment-refresh-clean",
] as const;

function resolveHomepageFeaturedServices(): ServiceItem[] {
  const bySlug = new Map(MOCK_SAMPLE_SERVICES.map((svc) => [svc.slug, svc]));
  const picked: ServiceItem[] = [];
  for (const slug of HOMEPAGE_FEATURED_SLUGS) {
    const found = bySlug.get(slug);
    if (found) picked.push(found);
  }
  return picked.slice(0, 6);
}

/**
 * Redesign Phase R03 — Compact Featured Services showcase.
 * Shows 6 curated existing services with distinct verified photographs:
 * 3 cards per row on desktop, 2 compact cards per row on mobile.
 */
export function FeaturedServices() {
  const { mode, t } = useLanguage();

  const featured = React.useMemo(() => resolveHomepageFeaturedServices(), []);

  return (
    <AnimatedSection
      id="featured-services"
      className="border-b border-border-subtle bg-canvas py-10 sm:py-14 lg:py-16"
    >
      <div className="nf-container">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h2 lang={mode} className="nf-h2 text-fg-primary">
              {t("landing.featuredTitle")}
            </h2>
            <p
              lang={mode}
              className={cn(
                "mt-1.5 max-w-[54ch] text-sm text-fg-secondary sm:text-[15px]",
                mode === "bn" && "font-bangla",
              )}
            >
              {t("landing.featuredSubtitle")}
            </p>
          </div>

          <Link
            href="/services"
            lang={mode}
            className={cn(
              "inline-flex items-center gap-1.5 text-sm font-medium text-brand transition-colors duration-150 hover:text-brand-hover hover:underline underline-offset-4",
              mode === "bn" && "font-bangla",
            )}
          >
            <span>{t("landing.categoriesViewAll")}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* 1 col on ultra-narrow 320px, 2 compact cols on mobile 360px+, 3 cols on desktop lg+ */}
        <div className="mt-6 grid grid-cols-1 gap-3.5 min-[360px]:grid-cols-2 sm:gap-5 lg:mt-8 lg:grid-cols-3 lg:gap-6">
          {featured.map((service, index) => (
            <CompactServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
