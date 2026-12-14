"use client";

import * as React from "react";
import { useLanguage } from "@/components/i18n/language-provider";
import { HowItWorksStepIllustration } from "@/components/illustrations/nearfix-illustrations";
import { HOW_IT_WORKS_STEPS } from "@/data/mock-homepage";

export function HowItWorksSection() {
  const { locale, pick } = useLanguage();

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="border-y border-border-subtle bg-subtle/60"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <h2
            id="how-it-works-heading"
            className="font-display text-3xl font-medium leading-tight text-fg-primary sm:text-4xl"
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

        <ol className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <li
              key={step.number}
              className="flex flex-col border-t border-border-default pt-5"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs font-semibold text-brand-ink">
                  {step.number}
                </span>
                <HowItWorksStepIllustration step={step.stepIndex} />
              </div>

              <h3 className="mt-5 text-base font-semibold text-fg-primary">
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
