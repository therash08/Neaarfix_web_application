"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { CalendarClock, CheckCircle2, Search } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import type { TranslationKey } from "@/i18n";
import { cn } from "@/lib/cn";

interface WorkflowStep {
  numEn: string;
  numBn: string;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  Icon: React.ElementType;
  circleClass: string;
}

const STEPS: readonly WorkflowStep[] = [
  {
    numEn: "01",
    numBn: "০১",
    titleKey: "landing.howStep1Title",
    descKey: "landing.howStep1Desc",
    Icon: Search,
    circleClass:
      "bg-[#E1EEFF] text-[#2458AC] dark:bg-[#1A2D4A] dark:text-[#93C5FD]",
  },
  {
    numEn: "02",
    numBn: "০২",
    titleKey: "landing.howStep2Title",
    descKey: "landing.howStep2Desc",
    Icon: CalendarClock,
    circleClass:
      "bg-[#FFF0CC] text-[#B45309] dark:bg-[#342912] dark:text-[#FCD34D]",
  },
  {
    numEn: "03",
    numBn: "০৩",
    titleKey: "landing.howStep3Title",
    descKey: "landing.howStep3Desc",
    Icon: CheckCircle2,
    circleClass:
      "bg-[#DDF4E8] text-[#0F766E] dark:bg-[#15312C] dark:text-[#6EE7B7]",
  },
];

/**
 * Clean 3-step How It Works section with distinct pastel icon circles,
 * subtle desktop connecting lines, and scroll-triggered entrance animations.
 */
export function HowItWorks() {
  const { mode, t } = useLanguage();
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="scroll-mt-20 bg-surface py-11 sm:py-14 lg:py-16"
    >
      <div className="nf-container">
        <div className="max-w-xl">
          <h2
            id="how-it-works-heading"
            lang={mode}
            className={cn(
              "font-display text-[26px] font-semibold leading-tight text-fg-primary sm:text-[32px]",
              mode === "bn" && "leading-[1.3]",
            )}
          >
            {t("landing.howTitle")}
          </h2>
          <p
            lang={mode}
            className={cn(
              "mt-1.5 text-[15px] text-fg-secondary",
              mode === "bn" && "font-bangla",
            )}
          >
            {t("landing.howSubtitle")}
          </p>
        </div>

        <ol className="relative mt-8 grid grid-cols-1 gap-6 md:mt-10 md:grid-cols-3 md:gap-8">
          {/* Subtle connecting dashed line on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[16%] right-[16%] top-7 hidden border-t-2 border-dashed border-border-default md:block"
          />

          {STEPS.map(({ numEn, numBn, titleKey, descKey, Icon, circleClass }, idx) => (
            <motion.li
              key={numEn}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.35,
                delay: prefersReduced ? 0 : idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative flex items-start gap-4 md:flex-col md:items-center md:text-center"
            >
              <div className="relative z-10 flex shrink-0 flex-col items-center">
                <span
                  className={cn(
                    "inline-flex h-14 w-14 items-center justify-center rounded-full border-4 border-surface shadow-[var(--shadow-xs)]",
                    circleClass,
                  )}
                >
                  <Icon className="h-6 w-6" strokeWidth={1.9} aria-hidden="true" />
                </span>
              </div>

              <div className="min-w-0 pt-0.5 md:pt-1">
                <span
                  lang={mode}
                  className={cn(
                    "text-xs font-bold tracking-[0.06em] text-fg-muted",
                    mode === "bn" ? "font-bangla text-sm" : "font-mono",
                  )}
                >
                  {mode === "bn" ? numBn : numEn}
                </span>
                <h3
                  lang={mode}
                  className={cn(
                    "mt-1 text-[17px] font-semibold text-fg-primary sm:text-[18px]",
                    mode === "bn" && "font-bangla leading-[1.35]",
                  )}
                >
                  {t(titleKey)}
                </h3>
                <p
                  lang={mode}
                  className={cn(
                    "mt-1 max-w-[32ch] text-[14px] leading-relaxed text-fg-secondary md:mx-auto",
                    mode === "bn" && "font-bangla",
                  )}
                >
                  {t(descKey)}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
