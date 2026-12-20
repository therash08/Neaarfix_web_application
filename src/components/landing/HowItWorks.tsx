"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CalendarCheck2, ClipboardList, Search } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import type { TranslationKey } from "@/i18n";
import { cn } from "@/lib/cn";

interface WorkflowStep {
  numEn: string;
  numBn: string;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  Icon: React.ElementType;
  cardClass: string;
  iconBgClass: string;
  numBadgeClass: string;
}

const STEPS: readonly WorkflowStep[] = [
  {
    numEn: "01",
    numBn: "০১",
    titleKey: "landing.howStep1Title",
    descKey: "landing.howStep1Desc",
    Icon: Search,
    cardClass:
      "border-accent-sky-border bg-accent-sky-bg/85 dark:border-[#1E4B69] dark:bg-[#112A3E]/85",
    iconBgClass:
      "bg-gradient-to-br from-[#123B67] to-[#2D6CDF] text-white shadow-[0_6px_16px_rgba(45,108,223,0.28)]",
    numBadgeClass:
      "bg-surface/90 text-accent-sky-fg border border-accent-sky-border",
  },
  {
    numEn: "02",
    numBn: "০২",
    titleKey: "landing.howStep2Title",
    descKey: "landing.howStep2Desc",
    Icon: ClipboardList,
    cardClass:
      "border-accent-amber-border bg-accent-amber-bg/85 dark:border-[#59431D] dark:bg-[#2F2512]/85",
    iconBgClass:
      "bg-gradient-to-br from-[#D97706] to-[#F59E0B] text-white shadow-[0_6px_16px_rgba(245,158,11,0.28)]",
    numBadgeClass:
      "bg-surface/90 text-accent-amber-fg border border-accent-amber-border",
  },
  {
    numEn: "03",
    numBn: "০৩",
    titleKey: "landing.howStep3Title",
    descKey: "landing.howStep3Desc",
    Icon: CalendarCheck2,
    cardClass:
      "border-accent-emerald-border bg-accent-emerald-bg/85 dark:border-[#1E5242] dark:bg-[#112D24]/85",
    iconBgClass:
      "bg-gradient-to-br from-[#047857] to-[#10B981] text-white shadow-[0_6px_16px_rgba(16,185,129,0.28)]",
    numBadgeClass:
      "bg-surface/90 text-accent-emerald-fg border border-accent-emerald-border",
  },
];

/**
 * Animated 3-step How It Works workflow using GSAP ScrollTrigger.
 * Desktop: horizontal connecting progress rail (blue -> amber -> emerald).
 * Mobile: compact vertical timeline rail.
 */
export function HowItWorks() {
  const { mode, t } = useLanguage();
  const sectionRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".nf-hiw-progress-h",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          ease: "power2.out",
          transformOrigin: "left center",
          scrollTrigger: {
            trigger: el,
            start: "top 78%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        ".nf-hiw-progress-v",
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 0.9,
          ease: "power2.out",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        ".nf-hiw-step",
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.14,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 78%",
            once: true,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="scroll-mt-20 border-b border-border-subtle bg-surface py-12 sm:py-16 lg:py-20"
    >
      <div className="nf-container">
        <div className="max-w-xl">
          <h2
            id="how-it-works-heading"
            lang={mode}
            className="nf-h2 text-fg-primary"
          >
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

        <div className="relative mt-9 sm:mt-11">
          {/* Desktop horizontal connecting progress rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[16%] right-[16%] top-[-14px] hidden h-[4px] overflow-hidden rounded-full bg-border-subtle md:block"
          >
            <div
              className="nf-hiw-progress-h h-full w-full origin-left rounded-full"
              style={{
                background:
                  "linear-gradient(90deg, #2D6CDF 0%, #F59E0B 50%, #10B981 100%)",
              }}
            />
          </div>

          {/* Mobile vertical connecting timeline rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-[27px] top-6 w-[3px] overflow-hidden rounded-full bg-border-subtle md:hidden"
          >
            <div
              className="nf-hiw-progress-v h-full w-full origin-top rounded-full"
              style={{
                background:
                  "linear-gradient(180deg, #2D6CDF 0%, #F59E0B 50%, #10B981 100%)",
              }}
            />
          </div>

          <ol className="relative z-10 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
            {STEPS.map(
              ({
                numEn,
                numBn,
                titleKey,
                descKey,
                Icon,
                cardClass,
                iconBgClass,
                numBadgeClass,
              }) => (
                <li
                  key={numEn}
                  className={cn(
                    "nf-hiw-step group relative flex gap-4 rounded-[16px] border p-5 shadow-[var(--shadow-xs)] transition-[transform,box-shadow] duration-250 hover:-translate-y-1 hover:shadow-[var(--shadow-md)] md:flex-col md:gap-0 md:p-6",
                    cardClass,
                  )}
                >
                  <div className="flex shrink-0 items-center justify-between gap-3 md:w-full">
                    <span
                      className={cn(
                        "relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full transition-transform duration-250 ease-[var(--ease-tactile)] group-hover:scale-110 group-hover:-rotate-3",
                        iconBgClass,
                      )}
                    >
                      <Icon
                        className="h-[22px] w-[22px]"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </span>

                    <span
                      lang={mode}
                      className={cn(
                        "hidden rounded-full px-2.5 py-0.5 font-mono text-xs font-bold md:inline-flex",
                        numBadgeClass,
                        mode === "bn" && "font-bangla text-sm",
                      )}
                    >
                      {mode === "bn" ? numBn : numEn}
                    </span>
                  </div>

                  <div className="min-w-0 md:mt-5">
                    <span
                      lang={mode}
                      className={cn(
                        "mb-1 inline-flex rounded-full px-2 py-0.5 font-mono text-[11px] font-bold md:hidden",
                        numBadgeClass,
                        mode === "bn" && "font-bangla text-xs",
                      )}
                    >
                      {mode === "bn" ? numBn : numEn}
                    </span>
                    <h3
                      lang={mode}
                      className={cn(
                        "font-display text-lg font-semibold text-fg-primary sm:text-[19px]",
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
                  </div>
                </li>
              ),
            )}
          </ol>
        </div>
      </div>
    </section>
  );
}
