"use client";

import * as React from "react";
import { ArrowRight } from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { HowItWorksStepIllustration } from "@/components/illustrations/nearfix-illustrations";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { LinkButton } from "@/components/ui";
import { HOW_IT_WORKS_STEPS } from "@/data/mock-homepage";

export function HowItWorksSection() {
  const { locale, pick } = useLanguage();

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="scroll-mt-20 border-b border-[var(--band-dark-border)] bg-[var(--band-dark-bg)] text-[var(--band-dark-fg)]"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-22 lg:px-8 lg:py-28">
        <ScrollReveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--band-dark-muted)]">
              {pick("05 — Booking Journey", "০৫ — বুকিং প্রক্রিয়া")}
            </p>
            <h2
              id="how-it-works-heading"
              className="mt-2.5 font-display text-3xl font-medium leading-[1.1] text-[var(--band-dark-fg)] sm:text-[2.65rem]"
            >
              {pick("How Nearfix works", "Nearfix কীভাবে কাজ করে")}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--band-dark-muted)] sm:text-base">
              {pick(
                "Four clear, coordinated steps from choosing a service to completing the visit at your Sylhet home.",
                "সার্ভিস নির্বাচন থেকে শুরু করে সিলেটের বাসায় কাজ সম্পন্ন হওয়া পর্যন্ত চারটি স্পষ্ট ধাপ।",
              )}
            </p>
          </div>

          <LinkButton
            href="/book"
            variant="outline"
            size="lg"
            className="self-start border-[var(--band-dark-border)] bg-[var(--band-dark-fg)] text-[#1c355e] hover:bg-[#f3ede3] md:self-auto"
            rightIcon={<ArrowRight size={15} aria-hidden={true} />}
          >
            {pick("Start a booking request", "বুকিং রিকোয়েস্ট শুরু করুন")}
          </LinkButton>
        </ScrollReveal>

        <ol className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS_STEPS.map((step, idx) => (
            <ScrollReveal
              key={step.number}
              as="li"
              delayMs={idx * 75}
              className="flex flex-col border-t border-[var(--band-dark-border)] pt-7"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="font-display text-4xl font-light leading-none text-[var(--band-dark-muted)]">
                  {step.number}
                </span>
                <div className="rounded-[var(--radius-md)] bg-surface p-1 shadow-[var(--shadow-sm)]">
                  <HowItWorksStepIllustration step={step.stepIndex} className="h-12" />
                </div>
              </div>

              <h3 className="mt-6 font-display text-2xl font-medium leading-snug text-[var(--band-dark-fg)]">
                {step.title[locale]}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--band-dark-muted)]">
                {step.description[locale]}
              </p>
            </ScrollReveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
