"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { useLanguage } from "@/components/i18n/language-provider";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServiceImage } from "@/components/shared/ServiceImage";
import {
  CATEGORY_ACCENTS,
  SERVICE_GALLERY_ITEMS,
} from "@/data/landing-config";
import { getCategoryBySlug } from "@/data/mock-services";
import { cn } from "@/lib/cn";
import type { ServiceCategorySlug } from "@/types/domain";

const FILTER_CATEGORIES: Array<"all" | ServiceCategorySlug> = [
  "all",
  "ac-repair",
  "electrical",
  "plumbing",
  "home-cleaning",
  "painting",
  "carpentry",
];

/**
 * Step 12 — Real Service Photography Gallery.
 * Honestly replaces Before/After slider because matched same-job before/after photo
 * pairs are not yet available, showcasing authentic residential trade work instead.
 */
export function ServiceGallery() {
  const { mode, t } = useLanguage();
  const [selectedFilter, setSelectedFilter] = React.useState<
    "all" | ServiceCategorySlug
  >("all");

  const visibleItems = React.useMemo(
    () =>
      selectedFilter === "all"
        ? SERVICE_GALLERY_ITEMS
        : SERVICE_GALLERY_ITEMS.filter(
            (item) => item.category === selectedFilter,
          ),
    [selectedFilter],
  );

  return (
    <AnimatedSection
      id="service-gallery"
      className="border-b border-border-subtle bg-canvas py-16 sm:py-20"
    >
      <div className="nf-container">
        <SectionHeading
          eyebrowKey="landing.galleryEyebrow"
          titleKey="landing.galleryTitle"
          subtitleKey="landing.gallerySubtitle"
        />

        {/* Accessible Trade Filter Controls */}
        <div
          role="group"
          aria-label={t("landing.galleryTitle")}
          className="mt-7 flex flex-wrap gap-2"
        >
          {FILTER_CATEGORIES.map((slug) => {
            const isSelected = selectedFilter === slug;
            const cat = slug === "all" ? null : getCategoryBySlug(slug);
            const label =
              slug === "all"
                ? t("landing.galleryFilterAll")
                : cat
                  ? mode === "bn"
                    ? cat.nameBn
                    : cat.name
                  : slug;

            return (
              <button
                key={slug}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedFilter(slug)}
                className={cn(
                  "inline-flex min-h-10 cursor-pointer items-center rounded-[var(--radius-md)] border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 sm:text-sm",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring",
                  isSelected
                    ? "border-brand bg-brand text-fg-on-brand shadow-[var(--shadow-xs)]"
                    : "border-border-subtle bg-surface text-fg-secondary hover:border-brand-border hover:text-fg-primary",
                )}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Real Photography Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => {
            const cat = getCategoryBySlug(item.category);
            const accent = CATEGORY_ACCENTS[item.category];

            return (
              <Link
                key={item.id}
                href={`/services/${item.serviceSlug}`}
                className="group flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-border-subtle bg-surface shadow-[var(--shadow-xs)] transition-all duration-250 hover:-translate-y-1 hover:border-brand-border hover:shadow-[var(--shadow-md)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <div className="relative aspect-[3/2] w-full overflow-hidden bg-subtle">
                  <ServiceImage
                    assetKey={item.mediaKey}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="transition-transform duration-400 ease-out group-hover:scale-[1.04]"
                  />
                  {cat ? (
                    <span
                      className={cn(
                        "absolute left-3 top-3 rounded-[var(--radius-sm)] px-2.5 py-1 text-xs font-semibold",
                        accent.iconBgClass,
                      )}
                    >
                      {mode === "bn" ? cat.nameBn : cat.name}
                    </span>
                  ) : null}
                </div>

                <div className="flex flex-1 items-start justify-between gap-3 p-4 sm:p-5">
                  <div>
                    <BilingualText
                      as="h3"
                      tKey={item.titleKey}
                      bothLayout="stacked"
                      className="text-base font-bold text-fg-primary group-hover:text-brand"
                      bnClassName="mt-0.5 text-xs font-semibold text-fg-secondary"
                    />
                    <BilingualText
                      as="p"
                      tKey={item.captionKey}
                      bothLayout="stacked"
                      className="mt-1.5 text-sm text-fg-secondary"
                      bnClassName="mt-0.5 text-xs text-fg-muted"
                    />
                  </div>
                  <ArrowUpRight
                    className="mt-0.5 h-4 w-4 shrink-0 text-fg-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
