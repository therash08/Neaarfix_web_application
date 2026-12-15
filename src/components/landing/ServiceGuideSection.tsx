"use client";

import * as React from "react";
import { ClipboardCheck, Home, MessageSquareText } from "lucide-react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import type { TranslationKey } from "@/i18n";

const GUIDE_ITEMS: Array<{
  num: string;
  icon: React.ElementType;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  accentClass: string;
}> = [
  {
    num: "01",
    icon: ClipboardCheck,
    titleKey: "landing.guideCard1Title",
    descKey: "landing.guideCard1Desc",
    accentClass: "bg-[#E0F2FE] text-[#0369A1] dark:bg-sky-950/80 dark:text-sky-300",
  },
  {
    num: "02",
    icon: MessageSquareText,
    titleKey: "landing.guideCard2Title",
    descKey: "landing.guideCard2Desc",
    accentClass: "bg-[#FEF3C7] text-[#B45309] dark:bg-amber-950/80 dark:text-amber-300",
  },
  {
    num: "03",
    icon: Home,
    titleKey: "landing.guideCard3Title",
    descKey: "landing.guideCard3Desc",
    accentClass: "bg-[#D1FAE5] text-[#047857] dark:bg-emerald-950/80 dark:text-emerald-300",
  },
];

/**
 * Step 14 — Practical Home Service Preparation Guide.
 * Replaces Customer Reviews honestly because no genuine verified customer review
 * records exist in the application yet (zero fabricated testimonials or ratings).
 */
export function ServiceGuideSection() {
  return (
    <AnimatedSection
      id="service-guide"
      className="border-b border-border-subtle bg-canvas py-16 sm:py-20"
    >
      <div className="nf-container">
        <SectionHeading
          eyebrowKey="landing.guideEyebrow"
          titleKey="landing.guideTitle"
          subtitleKey="landing.guideSubtitle"
        />

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {GUIDE_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.num}
                className="flex flex-col rounded-[var(--radius-xl)] border border-border-subtle bg-surface p-6 shadow-[var(--shadow-xs)]"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] ${item.accentClass}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-sm font-bold text-fg-muted">
                    {item.num}
                  </span>
                </div>

                <BilingualText
                  as="h3"
                  tKey={item.titleKey}
                  bothLayout="stacked"
                  className="mt-4 text-lg font-bold text-fg-primary"
                  bnClassName="mt-0.5 text-sm font-semibold text-fg-secondary"
                />

                <BilingualText
                  as="p"
                  tKey={item.descKey}
                  bothLayout="stacked"
                  className="mt-2 text-sm leading-relaxed text-fg-secondary"
                  bnClassName="mt-1 text-xs leading-relaxed text-fg-muted"
                />
              </div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
