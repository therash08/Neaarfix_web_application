"use client";

import * as React from "react";
import { ClipboardCheck, Search, SlidersHorizontal } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import type { TranslationKey } from "@/i18n";
import { cn } from "@/lib/cn";

interface SimpleStep {
  numEn: string;
  numBn: string;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  Icon: React.ElementType;
}

const STEPS: readonly SimpleStep[] = [
  {
    numEn: "01",
    numBn: "০১",
    titleKey: "landing.howStep1Title",
    descKey: "landing.howStep1Desc",
    Icon: Search,
  },
  {
    numEn: "02",
    numBn: "০২",
    titleKey: "landing.howStep2Title",
    descKey: "landing.howStep2Desc",
    Icon: SlidersHorizontal,
  },
  {
    numEn: "03",
    numBn: "০৩",
    titleKey: "landing.howStep3Title",
    descKey: "landing.howStep3Desc",
    Icon: ClipboardCheck,
  },
];

/**
 * Redesign Phase R03 — Simple 3-step How It Works section.
 * Clean three-column editorial layout with thin dividers and zero heavy timelines.
 */
export function HowItWorks() {
  const { mode, t } = useLanguage();

  return (
    <AnimatedSection
      id="how-it-works"
      className="scroll-mt-20 border-b border-border-subtle bg-surface py-10 sm:py-14 lg:py-16"
    >
      <div className="nf-container">
        <div className="max-w-xl">
          <h2 lang={mode} className="nf-h2 text-fg-primary">
            {t("landing.howTitle")}
          </h2>
          <p
            lang={mode}
            className={cn(
              "mt-1.5 text-sm text-fg-secondary sm:text-[15px]",
              mode === "bn" && "font-bangla",
            )}
          >
            {t("landing.howSubtitle")}
          </p>
        </div>

        <ol className="mt-8 grid grid-cols-1 divide-y divide-border-subtle border-t border-border-subtle md:grid-cols-3 md:divide-x md:divide-y-0">
          {STEPS.map(({ numEn, numBn, titleKey, descKey, Icon }, idx) => (
            <li
              key={numEn}
              className={cn(
                "py-6 md:py-7",
                idx === 0 && "md:pr-8",
                idx === 1 && "md:px-8",
                idx === 2 && "md:pl-8",
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-border-subtle bg-canvas text-brand">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span
                  lang={mode}
                  className={cn(
                    "font-mono text-xs font-medium text-fg-muted",
                    mode === "bn" && "font-bangla text-sm",
                  )}
                >
                  {mode === "bn" ? numBn : numEn}
                </span>
              </div>

              <h3
                lang={mode}
                className={cn(
                  "font-display mt-4 text-lg font-medium text-fg-primary",
                  mode === "bn" && "leading-[1.35]",
                )}
              >
                {t(titleKey)}
              </h3>

              <p
                lang={mode}
                className={cn(
                  "mt-1.5 text-sm leading-relaxed text-fg-secondary",
                  mode === "bn" && "font-bangla",
                )}
              >
                {t(descKey)}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </AnimatedSection>
  );
}
