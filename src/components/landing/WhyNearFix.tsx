"use client";

import * as React from "react";
import {
  CalendarCheck,
  ClipboardList,
  Compass,
  FileText,
  Languages,
  MapPin,
} from "lucide-react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServiceImage } from "@/components/shared/ServiceImage";
import type { TranslationKey } from "@/i18n";
import { cn } from "@/lib/cn";

interface WhyFeature {
  id: string;
  icon: React.ElementType;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  iconBg: string;
}

const WHY_FEATURES: readonly WhyFeature[] = [
  {
    id: "discovery",
    icon: Compass,
    titleKey: "landing.whyFeature1Title",
    descKey: "landing.whyFeature1Desc",
    iconBg: "bg-[#E0F2FE] text-[#0369A1] dark:bg-sky-950/80 dark:text-sky-300",
  },
  {
    id: "bilingual",
    icon: Languages,
    titleKey: "landing.whyFeature2Title",
    descKey: "landing.whyFeature2Desc",
    iconBg:
      "bg-[#EDE9FE] text-[#6D28D9] dark:bg-violet-950/80 dark:text-violet-300",
  },
  {
    id: "local",
    icon: MapPin,
    titleKey: "landing.whyFeature3Title",
    descKey: "landing.whyFeature3Desc",
    iconBg:
      "bg-[#D1FAE5] text-[#047857] dark:bg-emerald-950/80 dark:text-emerald-300",
  },
  {
    id: "booking",
    icon: CalendarCheck,
    titleKey: "landing.whyFeature4Title",
    descKey: "landing.whyFeature4Desc",
    iconBg:
      "bg-[#FEF3C7] text-[#B45309] dark:bg-amber-950/80 dark:text-amber-300",
  },
  {
    id: "clarity",
    icon: FileText,
    titleKey: "landing.whyFeature5Title",
    descKey: "landing.whyFeature5Desc",
    iconBg:
      "bg-[#CFFAFE] text-[#0E7490] dark:bg-cyan-950/80 dark:text-cyan-300",
  },
  {
    id: "management",
    icon: ClipboardList,
    titleKey: "landing.whyFeature6Title",
    descKey: "landing.whyFeature6Desc",
    iconBg:
      "bg-[#FFEDD5] text-[#C2410C] dark:bg-orange-950/80 dark:text-orange-300",
  },
];

/**
 * Step 11 — Why Choose NearFix asymmetric grid with real lifestyle photography
 * and one restrained Magic UI animated border highlight around the feature visual.
 */
export function WhyNearFix() {
  return (
    <AnimatedSection
      id="about"
      className="scroll-mt-20 border-b border-border-subtle bg-surface py-16 sm:py-20"
    >
      <div className="nf-container">
        <SectionHeading
          eyebrowKey="landing.whyEyebrow"
          titleKey="landing.whyTitle"
          subtitleKey="landing.whySubtitle"
        />

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Asymmetric Lifestyle Photograph with Restrained Magic UI Border */}
          <div className="lg:col-span-5">
            <div className="nearfix-magic-border rounded-[calc(var(--radius-xl)+2px)] p-[2px] shadow-[var(--shadow-lg)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-xl)] bg-surface lg:aspect-[4/5]">
                <ServiceImage
                  assetKey="featureWhyNearfix"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  objectPosition="34% 22%"
                />
              </div>
            </div>
          </div>

          {/* Right 6 Truthful Capability Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {WHY_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.id}
                  className="rounded-[var(--radius-lg)] border border-border-subtle bg-canvas p-5 transition-colors duration-200 hover:border-brand-border"
                >
                  <span
                    className={cn(
                      "inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)]",
                      feat.iconBg,
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <BilingualText
                    as="h3"
                    tKey={feat.titleKey}
                    bothLayout="stacked"
                    className="mt-3.5 text-base font-bold text-fg-primary"
                    bnClassName="mt-0.5 text-xs font-semibold text-fg-secondary"
                  />
                  <BilingualText
                    as="p"
                    tKey={feat.descKey}
                    bothLayout="stacked"
                    className="mt-2 text-sm leading-relaxed text-fg-secondary"
                    bnClassName="mt-1 text-xs leading-relaxed text-fg-muted"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
