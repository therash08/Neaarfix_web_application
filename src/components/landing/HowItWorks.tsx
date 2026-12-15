"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CalendarClock, CheckCircle2, Search, Wrench } from "lucide-react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServiceImage } from "@/components/shared/ServiceImage";
import type { MediaAssetKey } from "@/data/media-registry";
import type { TranslationKey } from "@/i18n";
import { cn } from "@/lib/cn";

gsap.registerPlugin(ScrollTrigger);

interface StepConfig {
  num: string;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  icon: React.ElementType;
  accentBg: string;
  accentText: string;
  mediaKey: MediaAssetKey;
}

const HOW_STEPS: readonly StepConfig[] = [
  {
    num: "01",
    titleKey: "landing.howStep1Title",
    descKey: "landing.howStep1Desc",
    icon: Search,
    accentBg: "bg-[#E0F2FE] dark:bg-sky-950/80",
    accentText: "text-[#0369A1] dark:text-sky-300",
    mediaKey: "serviceAc",
  },
  {
    num: "02",
    titleKey: "landing.howStep2Title",
    descKey: "landing.howStep2Desc",
    icon: CalendarClock,
    accentBg: "bg-[#FEF3C7] dark:bg-amber-950/80",
    accentText: "text-[#B45309] dark:text-amber-300",
    mediaKey: "serviceElectricalOutlet",
  },
  {
    num: "03",
    titleKey: "landing.howStep3Title",
    descKey: "landing.howStep3Desc",
    icon: CheckCircle2,
    accentBg: "bg-[#D1FAE5] dark:bg-emerald-950/80",
    accentText: "text-[#047857] dark:text-emerald-300",
    mediaKey: "heroTools",
  },
  {
    num: "04",
    titleKey: "landing.howStep4Title",
    descKey: "landing.howStep4Desc",
    icon: Wrench,
    accentBg: "bg-[#EDE9FE] dark:bg-violet-950/80",
    accentText: "text-[#6D28D9] dark:text-violet-300",
    mediaKey: "serviceHomeCleaning",
  },
];

/**
 * Step 10 — Storytelling How It Works timeline powered by GSAP ScrollTrigger.
 * Animates the connecting desktop progress bar on scroll without hijacking scrolling,
 * respects prefers-reduced-motion, and cleans up GSAP context cleanly on unmount.
 */
export function HowItWorks() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const progressBarRef = React.useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = React.useState(0);

  React.useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleX: 0.15 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
              end: "bottom 65%",
              scrub: 0.4,
            },
          },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentStep = HOW_STEPS[activeStep] ?? HOW_STEPS[0];

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="scroll-mt-20 border-b border-border-subtle bg-canvas py-16 sm:py-20"
    >
      <div className="nf-container">
        <SectionHeading
          eyebrowKey="landing.howEyebrow"
          titleKey="landing.howTitle"
          subtitleKey="landing.howSubtitle"
        />

        {/* Desktop Connecting Progress Bar */}
        <div
          aria-hidden="true"
          className="relative mt-10 hidden h-1.5 w-full overflow-hidden rounded-full bg-border-subtle lg:block"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#123B67] via-[#2D6CDF] to-[#0EA5E9]"
          />
        </div>

        {/* Interactive 4-Step Cards (Vertical timeline on mobile, 4-col grid on desktop) */}
        <div className="mt-8 grid grid-cols-1 gap-4 lg:mt-6 lg:grid-cols-4 lg:gap-5">
          {HOW_STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isActive = idx === activeStep;

            return (
              <button
                key={step.num}
                type="button"
                onClick={() => setActiveStep(idx)}
                aria-pressed={isActive}
                className={cn(
                  "group relative flex cursor-pointer flex-col rounded-[var(--radius-xl)] border p-5 text-left transition-all duration-250",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas",
                  isActive
                    ? "border-brand bg-surface shadow-[var(--shadow-md)]"
                    : "border-border-subtle bg-surface/80 hover:border-brand-border hover:bg-surface",
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={cn(
                      "inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] transition-transform duration-200 group-hover:-translate-y-0.5",
                      step.accentBg,
                      step.accentText,
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-2xl font-bold tracking-tight text-border-strong/70 group-hover:text-brand">
                    {step.num}
                  </span>
                </div>

                <BilingualText
                  as="h3"
                  tKey={step.titleKey}
                  bothLayout="stacked"
                  className="mt-4 text-base font-bold text-fg-primary"
                  bnClassName="mt-0.5 text-sm font-semibold text-fg-secondary"
                />

                <BilingualText
                  as="p"
                  tKey={step.descKey}
                  bothLayout="stacked"
                  className="mt-2 text-sm leading-relaxed text-fg-secondary"
                  bnClassName="mt-1 text-xs leading-relaxed text-fg-muted"
                />
              </button>
            );
          })}
        </div>

        {/* Real Photography Preview Strip synced to selected step */}
        <div className="mt-6 grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[var(--radius-xl)] border border-border-subtle bg-surface p-4 shadow-[var(--shadow-sm)] sm:p-5 lg:grid-cols-12">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-lg)] bg-subtle lg:col-span-5 lg:aspect-[16/10]">
            <ServiceImage
              assetKey={currentStep.mediaKey}
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
          <div className="lg:col-span-7 lg:px-3">
            <span className="inline-flex items-center rounded-[var(--radius-sm)] bg-brand-wash px-2.5 py-1 font-mono text-xs font-bold text-brand-ink">
              STEP {currentStep.num} / 04
            </span>
            <BilingualText
              as="h3"
              tKey={currentStep.titleKey}
              bothLayout="stacked"
              className="mt-3 text-xl font-bold text-fg-primary sm:text-2xl"
              bnClassName="mt-1 text-base font-semibold text-fg-secondary"
            />
            <BilingualText
              as="p"
              tKey={currentStep.descKey}
              bothLayout="stacked"
              className="mt-2.5 max-w-[58ch] text-base leading-relaxed text-fg-secondary"
              bnClassName="mt-1.5 text-sm leading-relaxed text-fg-muted"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
