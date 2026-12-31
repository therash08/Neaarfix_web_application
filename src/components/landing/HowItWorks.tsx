"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { CalendarClock, CheckCircle2, Search } from "lucide-react";
import {
  SoftBlueGradientBackground,
  SubtleSpotlightCard,
} from "@/components/creative";
import { useLanguage } from "@/components/i18n/language-provider";
import type { TranslationKey } from "@/i18n";
import { cn } from "@/lib/cn";
import { MOTION_EASE } from "@/lib/motion/tokens";

interface WorkflowStep {
  numEn: string;
  numBn: string;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  Icon: React.ElementType;
  cardTone: "lavender" | "powder" | "pearl";
  badgeClass: string;
}

const STEPS: readonly WorkflowStep[] = [
  {
    numEn: "01",
    numBn: "০১",
    titleKey: "landing.howStep1Title",
    descKey: "landing.howStep1Desc",
    Icon: Search,
    cardTone: "lavender",
    badgeClass:
      "bg-soft-purple text-brand border border-brand-border/80 dark:bg-brand-soft dark:text-brand",
  },
  {
    numEn: "02",
    numBn: "০২",
    titleKey: "landing.howStep2Title",
    descKey: "landing.howStep2Desc",
    Icon: CalendarClock,
    cardTone: "powder",
    badgeClass:
      "bg-powder-blue text-brand-indigo border border-accent-sky-border/80 dark:bg-powder-blue dark:text-brand-periwinkle",
  },
  {
    numEn: "03",
    numBn: "০৩",
    titleKey: "landing.howStep3Title",
    descKey: "landing.howStep3Desc",
    Icon: CheckCircle2,
    cardTone: "lavender",
    badgeClass:
      "bg-lavender text-brand-indigo border border-brand-border/80 dark:bg-lavender dark:text-brand",
  },
];

/**
 * Phase 02 Editorial 3-Step "How It Works" Section.
 * Replaces legacy green/warm circles with cohesive Lavender, Powder Blue, and
 * Deep Indigo spotlight cards over a soft Powder Blue editorial backdrop.
 */
export function HowItWorks() {
  const { mode, t } = useLanguage();
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative scroll-mt-20 overflow-hidden bg-surface py-12 sm:py-15 lg:py-18"
    >
      <SoftBlueGradientBackground className="opacity-70" />

      <div className="nf-container relative z-10">
        <div className="max-w-xl">
          <h2
            id="how-it-works-heading"
            lang={mode}
            className={cn(
              "nf-h2 text-fg-primary",
              mode === "bn" && "leading-[1.3]",
            )}
          >
            {t("landing.howTitle")}
          </h2>
          <p
            lang={mode}
            className={cn(
              "mt-2 text-[15px] leading-relaxed text-fg-secondary",
              mode === "bn" && "font-bangla",
            )}
          >
            {t("landing.howSubtitle")}
          </p>
        </div>

        <ol className="mt-8 grid grid-cols-1 gap-4 sm:gap-5 md:mt-10 md:grid-cols-3 md:gap-6">
          {STEPS.map(
            (
              { numEn, numBn, titleKey, descKey, Icon, cardTone, badgeClass },
              idx,
            ) => (
              <motion.li
                key={numEn}
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.38,
                  delay: prefersReduced ? 0 : idx * 0.08,
                  ease: MOTION_EASE.out,
                }}
              >
                <SubtleSpotlightCard
                  tone={cardTone}
                  className="h-full p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={cn(
                        "inline-flex h-12 w-12 items-center justify-center rounded-[12px] shadow-[var(--shadow-xs)]",
                        badgeClass,
                      )}
                    >
                      <Icon
                        className="h-5 w-5"
                        strokeWidth={1.9}
                        aria-hidden="true"
                      />
                    </span>
                    <span
                      lang={mode}
                      className={cn(
                        "rounded-full bg-surface/90 px-2.5 py-0.5 text-xs font-bold tracking-[0.06em] text-brand-indigo shadow-[var(--shadow-xs)] dark:text-brand-periwinkle",
                        mode === "bn" ? "font-bangla text-sm" : "font-mono",
                      )}
                    >
                      {mode === "bn" ? numBn : numEn}
                    </span>
                  </div>

                  <h3
                    lang={mode}
                    className={cn(
                      "mt-4 text-[17.5px] font-semibold text-fg-primary sm:text-[18.5px]",
                      mode === "bn" && "font-bangla leading-[1.35]",
                    )}
                  >
                    {t(titleKey)}
                  </h3>
                  <p
                    lang={mode}
                    className={cn(
                      "mt-1.5 text-[14px] leading-relaxed text-fg-secondary",
                      mode === "bn" && "font-bangla",
                    )}
                  >
                    {t(descKey)}
                  </p>
                </SubtleSpotlightCard>
              </motion.li>
            ),
          )}
        </ol>
      </div>
    </section>
  );
}
