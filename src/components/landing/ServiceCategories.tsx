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
  getServicesInCategory,
  MOCK_SERVICE_CATEGORIES,
} from "@/data/mock-services";

const HOMEPAGE_CATEGORY_LIMIT = 12;

/**
 * Colourful interactive service category showcase on the homepage.
 * Displays a curated 12-category overview with a clear link to all 30 categories on /services.
 */
export function ServiceCategories() {
  const featuredCategories = React.useMemo(
    () => MOCK_SERVICE_CATEGORIES.slice(0, HOMEPAGE_CATEGORY_LIMIT),
    [],
  );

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
                en={`Explore all ${MOCK_SERVICE_CATEGORIES.length} categories`}
                bn={`সকল ${MOCK_SERVICE_CATEGORIES.length}টি বিভাগ দেখুন`}
                bothLayout="inline"
              />
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-10 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {featuredCategories.map((category, index) => (
            <CategoryCard
              key={category.slug}
              category={category}
              serviceCount={getServicesInCategory(category.slug).length}
              index={index}
            />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
