"use client";

import * as React from "react";
import { ArrowRight } from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { HowItWorksStepIllustration } from "@/components/illustrations/nearfix-illustrations";
import { LinkButton } from "@/components/ui";
import { HOW_IT_WORKS_STEPS } from "@/data/mock-homepage";

export function HowItWorksSection() {
  const { locale, pick } = useLanguage();

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="scroll-mt-20 border-b border-border-subtle bg-subtle"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-brand-ink">
              {pick("Booking Journey", "বুকিং প্রক্রিয়া")}
            </p>
            <h2
              id="how-it-works-heading"
              className="mt-2 font-display text-3xl font-medium leading-tight text-fg-primary sm:text-4xl"
            >
              {pick("How Nearfix works", "Nearfix কীভাবে কাজ করে")}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-fg-secondary sm:text-base">
              {pick(
                "Four clear steps from choosing a service to completing the visit at your Sylhet home.",
                "সার্ভিস নির্বাচন থেকে শুরু করে সিলেটের বাসায় কাজ সম্পন্ন হওয়া পর্যন্ত চারটি স্পষ্ট ধাপ।",
              )}
            </p>
          </div>

          <LinkButton
            href="/book"
            variant="outline"
            size="md"
            className="self-start bg-surface md:self-auto"
            rightIcon={<ArrowRight size={15} aria-hidden={true} />}
          >
            {pick("Start a booking request", "বুকিং রিকোয়েস্ট শুরু করুন")}
          </LinkButton>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <li
              key={step.number}
              className="flex flex-col border-t-2 border-border-default pt-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-xs font-semibold text-brand-ink">
                    {pick(`Step ${step.number}`, `ধাপ ${step.number}`)}
                  </span>
                </div>
                <HowItWorksStepIllustration step={step.stepIndex} />
              </div>

              <h3 className="mt-5 font-display text-xl font-medium leading-snug text-fg-primary">
                {step.title[locale]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                {step.description[locale]}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
