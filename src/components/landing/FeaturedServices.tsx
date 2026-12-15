"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Clock, Info } from "lucide-react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { useLanguage } from "@/components/i18n/language-provider";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { LocalizedPrice } from "@/components/shared/localized-price";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { buttonClasses } from "@/components/ui";
import { CATEGORY_ACCENTS } from "@/data/landing-config";
import {
  getCategoryBySlug,
  MOCK_SAMPLE_SERVICES,
} from "@/data/mock-services";
import { formatDurationMinutes } from "@/lib/format";
import { cn } from "@/lib/cn";

/**
 * Step 8 — Photography-based Featured Services showcase connected to existing catalog records.
 * Uses honest "Featured Services" heading (no fabricated ratings, reviews, or discounts).
 */
export function FeaturedServices() {
  const { mode, t } = useLanguage();
  const prefersReduced = useReducedMotion();

  const featured = React.useMemo(
    () => MOCK_SAMPLE_SERVICES.filter((svc) => svc.featured).slice(0, 6),
    [],
  );

  return (
    <AnimatedSection
      id="featured-services"
      className="border-b border-border-subtle bg-canvas py-16 sm:py-20"
    >
      <div className="nf-container">
        <SectionHeading
          eyebrowKey="landing.featuredEyebrow"
          titleKey="landing.featuredTitle"
          subtitleKey="landing.featuredSubtitle"
          action={
            <Link
              href="/services"
              className={buttonClasses({ variant: "outline", size: "md", className: "min-h-11" })}
            >
              <BilingualText
                tKey="landing.categoriesViewAll"
                bothLayout="inline"
              />
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((service, index) => {
            const category = getCategoryBySlug(service.category);
            const accent = CATEGORY_ACCENTS[service.category];
            const durationText = formatDurationMinutes(
              service.durationMinutes,
              mode === "bn" ? "bn" : "en",
            );

            return (
              <motion.article
                key={service.id}
                initial={prefersReduced ? false : { opacity: 0.92, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.4,
                  delay: prefersReduced ? 0 : Math.min(index * 0.06, 0.3),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-border-subtle bg-surface shadow-[var(--shadow-sm)] transition-all duration-250 hover:-translate-y-1 hover:border-brand-border hover:shadow-[var(--shadow-md)]"
              >
                {/* 4:3 Real Photography */}
                <Link
                  href={`/services/${service.slug}`}
                  className="relative block aspect-[4/3] w-full overflow-hidden bg-subtle"
                >
                  <Image
                    src={service.imageSrc}
                    alt={mode === "bn" ? service.titleBn : service.title}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-350 ease-out group-hover:scale-[1.04]"
                  />
                  {category ? (
                    <span
                      className={cn(
                        "absolute left-3 top-3 inline-flex items-center rounded-[var(--radius-sm)] px-2.5 py-1 text-xs font-semibold shadow-xs",
                        accent.iconBgClass,
                      )}
                    >
                      {mode === "bn" ? category.nameBn : category.name}
                    </span>
                  ) : null}
                </Link>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-5">
                  <Link
                    href={`/services/${service.slug}`}
                    className="focus-visible:outline-none focus-visible:underline"
                  >
                    <BilingualText
                      as="h3"
                      en={service.title}
                      bn={service.titleBn}
                      bothLayout="stacked"
                      className="text-lg font-bold leading-snug text-fg-primary transition-colors group-hover:text-brand"
                      bnClassName="mt-0.5 text-sm font-semibold text-fg-secondary"
                    />
                  </Link>

                  <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-fg-secondary">
                    {mode === "bn"
                      ? (service.summaryBn ?? service.summary)
                      : service.summary}
                  </p>

                  {/* Pricing & Duration Row */}
                  <div className="mt-4 flex items-end justify-between gap-3 border-t border-border-subtle pt-4">
                    <LocalizedPrice
                      pricingModel={service.pricingModel}
                      minBDT={service.estimatedMinBDT}
                      maxBDT={service.estimatedMaxBDT}
                    />
                    <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-subtle px-2.5 py-1 text-xs font-medium text-fg-secondary">
                      <Clock className="h-3.5 w-3.5 text-fg-muted" aria-hidden="true" />
                      {durationText}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <Link
                      href={`/services/${service.slug}`}
                      className={buttonClasses({
                        variant: "outline",
                        size: "sm",
                        className: "min-h-10 w-full",
                      })}
                    >
                      {t("landing.featuredViewDetails")}
                    </Link>
                    <Link
                      href={`/book?service=${service.slug}`}
                      className={buttonClasses({
                        size: "sm",
                        className: "min-h-10 w-full",
                      })}
                    >
                      {t("landing.featuredBookNow")}
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-6 flex items-start gap-2 text-xs text-fg-muted">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />
          <BilingualText
            tKey="landing.featuredEstimateNote"
            bothLayout="inline"
          />
        </p>
      </div>
    </AnimatedSection>
  );
}
