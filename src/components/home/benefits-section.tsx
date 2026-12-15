"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { BenefitSpotIllustration } from "@/components/illustrations/nearfix-illustrations";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { NEARFIX_BENEFITS } from "@/data/mock-homepage";
import { NEARFIX_SUPPORT_CONTACT } from "@/data/support-contact";

export function BenefitsSection() {
  const { locale, pick } = useLanguage();

  return (
    <section
      id="benefits"
      aria-labelledby="benefits-heading"
      className="border-b border-border-default bg-canvas"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Introduction + Documentary Image */}
          <ScrollReveal className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-ink">
              {pick("04 — Built For Real Homes", "০৪ — বাস্তব প্রয়োজনের জন্য")}
            </p>
            <h2
              id="benefits-heading"
              className="mt-2.5 font-display text-3xl font-medium leading-[1.1] text-fg-primary sm:text-[2.5rem]"
            >
              {pick(
                "Designed around how households actually arrange repairs.",
                "বাসাবাড়ির বাস্তব প্রয়োজনের কথা ভেবে সাজানো।",
              )}
            </h2>

            <p className="mt-4 max-w-[44ch] text-sm leading-relaxed text-fg-secondary sm:text-base">
              {pick(
                "Clear service scope, simple scheduling, and local Sylhet coordination—without overpromising or confusing menus.",
                "স্পষ্ট কাজের বিবরণ, সহজ সময় নির্ধারণ এবং সিলেটের স্থানীয় সমন্বয়—অপ্রয়োজনীয় জটিলতা ছাড়াই।",
              )}
            </p>

            {/* Editorial Photography Accent */}
            <figure className="mt-7 overflow-hidden rounded-[var(--radius-lg)] bg-subtle">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/home/service-plumbing.jpg"
                  alt={pick(
                    "Plumber fitting a modern sink faucet carefully with tools in a bright home",
                    "আলো-বাতাসপূর্ণ বাসায় যত্নসহকারে সিঙ্কের কল মেরামত করছেন একজন প্লাম্বার",
                  )}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-300 ease-[var(--ease-quiet)] hover:scale-[1.03]"
                />
              </div>
            </figure>

            {/* Quiet Direct Support Note */}
            <div className="mt-6 border-t border-border-subtle pt-5 text-xs leading-relaxed text-fg-secondary">
              <p>
                {pick(
                  `Questions before booking? Reach ${NEARFIX_SUPPORT_CONTACT.contactPerson} at `,
                  `বুকিংয়ের আগে কোনো প্রশ্ন আছে? যোগাযোগ করুন ${NEARFIX_SUPPORT_CONTACT.contactPersonBn}-এর সাথে: `,
                )}
                <a
                  href={NEARFIX_SUPPORT_CONTACT.phoneHref}
                  className="font-mono font-medium text-fg-primary hover:text-brand-ink hover:underline"
                >
                  {NEARFIX_SUPPORT_CONTACT.phone}
                </a>
                .
              </p>
              <Link
                href="/support"
                className="mt-2.5 inline-flex items-center gap-1.5 font-semibold text-brand-ink transition-colors duration-150 hover:text-fg-primary hover:underline"
              >
                <span>{pick("Visit Help Center", "হেল্প সেন্টার দেখুন")}</span>
                <ArrowRight size={13} aria-hidden={true} />
              </Link>
            </div>
          </ScrollReveal>

          {/* Right Open Hairline-Divided Numbered Editorial List */}
          <div className="lg:col-span-7">
            <ol className="divide-y divide-border-subtle border-y border-border-subtle">
              {NEARFIX_BENEFITS.map((item, idx) => (
                <ScrollReveal
                  key={item.id}
                  as="li"
                  delayMs={idx * 45}
                  distance="sm"
                  className="flex items-start gap-5 py-7"
                >
                  <BenefitSpotIllustration variant={item.id} className="mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-xl font-medium leading-snug text-fg-primary sm:text-2xl">
                        {item.title[locale]}
                      </h3>
                      <span className="shrink-0 font-mono text-xs text-fg-muted">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-fg-secondary">
                      {item.description[locale]}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
