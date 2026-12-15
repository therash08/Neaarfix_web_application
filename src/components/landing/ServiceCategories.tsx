"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { CategoryCard } from "@/components/shared/CategoryCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { buttonClasses } from "@/components/ui";
import {
  MOCK_SAMPLE_SERVICES,
  MOCK_SERVICE_CATEGORIES,
} from "@/data/mock-services";

/**
 * Step 7 — Colourful interactive service category grid powered by the existing 8-category catalog.
 * Designed flexibly to expand cleanly during Phase 05.
 */
export function ServiceCategories() {
  return (
    <AnimatedSection
      id="categories"
      className="border-b border-border-subtle bg-surface py-16 sm:py-20"
    >
      <div className="nf-container">
        <SectionHeading
          eyebrowKey="landing.categoriesEyebrow"
          titleKey="landing.categoriesTitle"
          subtitleKey="landing.categoriesSubtitle"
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

        <div className="mt-10 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {MOCK_SERVICE_CATEGORIES.map((category, index) => (
            <CategoryCard
              key={category.slug}
              category={category}
              serviceCount={
                MOCK_SAMPLE_SERVICES.filter((s) => s.category === category.slug)
                  .length
              }
              index={index}
            />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
