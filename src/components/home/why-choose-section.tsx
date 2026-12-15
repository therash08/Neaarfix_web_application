"use client";

import * as React from "react";
import Image from "next/image";
import { useLanguage } from "@/components/i18n/language-provider";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { WHY_CHOOSE_BENEFITS } from "@/data/mock-homepage";

export function WhyChooseSection() {
  const { locale, pick } = useLanguage();

  return (
    <section
      id="why-nearfix"
      aria-labelledby="why-nearfix-heading"
      className="scroll-mt-20 border-b border-border-default bg-subtle"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Craft Photography */}
          <ScrollReveal as="figure" className="lg:col-span-5">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[var(--radius-lg)] bg-muted">
              <Image
                src="/images/home/why-nearfix-craft.jpg"
                alt={pick(
                  "Technician inspecting an electrical panel with a multimeter while the homeowner reviews the scope checklist",
                  "কাজ শুরুর আগে বাড়ির মালিকের সাথে ইলেকট্রিক্যাল প্যানেল পরীক্ষা করছেন টেকনিশিয়ান",
                )}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-500 ease-[var(--ease-quiet)] hover:scale-[1.025]"
              />
            </div>
            <figcaption className="mt-3.5 border-t border-border-default pt-3 text-xs leading-relaxed text-fg-secondary">
              {pick(
                "On-site walk-through and clear scope discussion before repair work starts.",
                "কাজ শুরুর আগে ঘটনাস্থলেই কাজের পরিধি ও প্রয়োজনীয়তা বুঝিয়ে নেওয়া হয়।",
              )}
            </figcaption>
          </ScrollReveal>

          {/* Editorial Content & Hairline-Divided Benefits */}
          <ScrollReveal delayMs={90} className="lg:col-span-7 lg:pt-2">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-ink">
              {pick("07 — Why Nearfix", "০৭ — কেন Nearfix")}
            </p>
            <h2
              id="why-nearfix-heading"
              className="mt-2.5 font-display text-3xl font-medium leading-[1.12] text-fg-primary sm:text-[2.6rem]"
            >
              {pick(
                "Why households choose Nearfix over guesswork.",
                "অনুমানের বদলে কেন Nearfix বেছে নেবেন।",
              )}
            </h2>

            <p className="mt-4 max-w-[60ch] text-base leading-[1.72] text-fg-secondary">
              {pick(
                "Arranging a reliable repair in Sylhet shouldn't require calling five unverified contacts or wondering what the final bill will look like. Nearfix brings discovery, scheduling, and follow-up into one calm, accountable experience.",
                "সিলেটে বাসার একটি ছোট মেরামতের জন্য অচেনা বহু নম্বরে ফোন করা বা খরচের অনিশ্চয়তায় থাকার দরকার নেই। Nearfix সার্ভিস খোঁজা, সময় নির্ধারণ ও ফলো-আপকে একটি সুশৃঙ্খল ব্যবস্থায় নিয়ে আসে।",
              )}
            </p>

            <dl className="mt-10 divide-y divide-border-default border-y border-border-default">
              {WHY_CHOOSE_BENEFITS.map((benefit) => (
                <div
                  key={benefit.title.en}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <dt className="font-display text-lg font-medium text-fg-primary sm:col-span-5">
                    {benefit.title[locale]}
                  </dt>
                  <dd className="text-sm leading-relaxed text-fg-secondary sm:col-span-7">
                    {benefit.description[locale]}
                  </dd>
                </div>
              ))}
            </dl>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
