"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, UserPlus } from "lucide-react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

/**
 * Step 17 — Final Call To Action band right before the official Phase 01 Navy Footer.
 */
export function FinalCTA() {
  return (
    <AnimatedSection className="bg-surface py-14 sm:py-16">
      <div className="nf-container">
        <div className="relative overflow-hidden rounded-[var(--radius-xl)] bg-[#123B67] px-6 py-12 text-white shadow-[var(--shadow-lg)] sm:px-10 sm:py-14 lg:px-14">
          {/* Subtle geometric architectural accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#2D6CDF]/30 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 left-10 h-56 w-56 rounded-full bg-[#5B9BFF]/20 blur-2xl"
          />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <BilingualText
                as="h2"
                tKey="landing.finalCtaTitle"
                bothLayout="stacked"
                className="text-2xl font-extrabold tracking-[-0.025em] text-white sm:text-3xl lg:text-4xl"
                bnClassName="mt-1.5 text-lg font-semibold text-[#D6E4FA] sm:text-xl"
              />
              <BilingualText
                as="p"
                tKey="landing.finalCtaSubtitle"
                bothLayout="stacked"
                className="mt-3 text-sm leading-relaxed text-[#D6E4FA] sm:text-base"
                bnClassName="mt-1 text-xs leading-relaxed text-[#B6CFF7] sm:text-sm"
              />
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <Link
                href="/services"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-md)] bg-white px-6 text-sm font-bold text-[#123B67] shadow-sm transition-all duration-200 hover:bg-[#EEF4FE] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#123B67]"
              >
                <BilingualText
                  tKey="landing.finalCtaPrimary"
                  bothLayout="inline"
                />
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/register"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-md)] border border-white/30 bg-white/10 px-6 text-sm font-semibold text-white transition-all duration-200 hover:bg-white/20 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#123B67]"
              >
                <UserPlus className="h-4 w-4" aria-hidden="true" />
                <BilingualText
                  tKey="landing.finalCtaSecondary"
                  bothLayout="inline"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
