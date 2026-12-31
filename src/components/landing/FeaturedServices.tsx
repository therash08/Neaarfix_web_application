"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SubtleGridBackdrop } from "@/components/creative";
import { useLanguage } from "@/components/i18n/language-provider";
import { StaggerContainer, StaggerItem } from "@/components/motion";
import { MOCK_SAMPLE_SERVICES } from "@/data/mock-services";
import { cn } from "@/lib/cn";
import type { ServiceItem } from "@/types/domain";
import { CompactServiceCard } from "./CompactServiceCard";

const HOMEPAGE_FEATURED_SLUGS = [
  "ac-basic-servicing",
  "ceiling-fan-light-fixture-installation",
  "sink-faucet-leak-repair",
  "bathroom-cleaning",
  "refrigerator-diagnosis",
  "kitchen-bathroom-deep-clean",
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
 * Phase 1 Popular Services showcase.
 * Shows 6 relevant existing services with authentic compact photography:
 * 3 cards per row on desktop, 2 on tablet/sm, 1 on narrow mobile.
 */
export function FeaturedServices() {
  const { mode, t } = useLanguage();
  const featured = React.useMemo(() => resolveHomepageFeaturedServices(), []);

  return (
    <section
      id="featured-services"
      aria-labelledby="popular-services-heading"
      className="relative overflow-hidden border-b border-border-subtle bg-canvas py-10 sm:py-13 lg:py-16"
    >
      <SubtleGridBackdrop variant="dots" className="opacity-45" />
      <div className="nf-container relative z-10">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h2
              id="popular-services-heading"
              lang={mode}
              className={cn(
                "nf-h2 text-fg-primary",
                mode === "bn" && "leading-[1.3]",
              )}
            >
              {t("landing.featuredTitle")}
            </h2>
            <p
              lang={mode}
              className={cn(
                "mt-1.5 max-w-[54ch] text-[15px] text-fg-secondary",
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
              "group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-button transition-colors duration-150 hover:text-brand dark:text-brand-ink",
              mode === "bn" && "font-bangla",
            )}
          >
            <span>{t("landing.categoriesViewAll")}</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-[180ms] group-hover:translate-x-[3px]"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Phase 04 Varied Editorial Service Grid: 2 Horizontal Lead Cards + 4 Compact Cards */}
        <StaggerContainer
          trigger="view"
          staggerDelay={0.05}
          className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-8 lg:grid-cols-12 lg:gap-5"
        >
          {featured.map((service, index) => {
            const isLead = index < 2;
            return (
              <StaggerItem
                key={service.id}
                y={10}
                className={cn(
                  isLead ? "lg:col-span-6" : "lg:col-span-3",
                )}
              >
                <CompactServiceCard
                  service={service}
                  index={index}
                  variant={isLead ? "featured" : "default"}
                />
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
