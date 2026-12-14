"use client";

import * as React from "react";
import Image from "next/image";
import { useLanguage } from "@/components/i18n/language-provider";
import { BenefitSpotIllustration } from "@/components/illustrations/nearfix-illustrations";
import { NEARFIX_BENEFITS } from "@/data/mock-homepage";

export function BenefitsSection() {
  const { locale, pick } = useLanguage();

  return (
    <section
      id="benefits"
      aria-labelledby="benefits-heading"
      className="border-b border-border-subtle bg-canvas"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Summary + Lifestyle Photography */}
          <div className="lg:col-span-5">
            <h2
              id="benefits-heading"
              className="font-display text-3xl font-medium leading-[1.14] text-fg-primary sm:text-4xl"
            >
              {pick(
                "Designed around how households actually arrange repairs.",
                "বাসাবাড়ির বাস্তব প্রয়োজনের কথা ভেবে সাজানো।",
              )}
            </h2>

            <p className="mt-3.5 text-sm leading-relaxed text-fg-secondary sm:text-base">
              {pick(
                "Clear service scope, simple scheduling, and local Sylhet coordination—without overpromising or confusing menus.",
                "স্পষ্ট কাজের বিবরণ, সহজ সময় নির্ধারণ এবং সিলেটের স্থানীয় সমন্বয়—অপ্রয়োজনীয় জটিলতা ছাড়াই।",
              )}
            </p>

            <figure className="mt-7 overflow-hidden rounded-[var(--radius-lg)] border border-border-subtle bg-surface">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-subtle">
                <Image
                  src="/images/home/service-cleaning.jpg"
                  alt={pick(
                    "Bright contemporary kitchen counter organized with clean microfiber detailing tools",
                    "পরিচ্ছন্ন রান্নাঘরের কাউন্টার ও হোম ক্লিনিং সরঞ্জাম",
                  )}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="border-t border-border-subtle px-4 py-2.5 text-xs text-fg-muted">
                {pick(
                  "Practical home care — from routine maintenance to seasonal upkeep.",
                  "নিয়মিত মেরামত থেকে মৌসুমি রক্ষণাবেক্ষণ—সবকিছু এক জায়গায়।",
                )}
              </figcaption>
            </figure>
          </div>

          {/* Right 2-Column Editorial List (Hairline-Divided, Not Boxed Cards) */}
          <div className="lg:col-span-7">
            <ul className="grid grid-cols-1 gap-x-8 gap-y-8 border-t border-border-subtle pt-7 sm:grid-cols-2 lg:border-t-0 lg:pt-1">
              {NEARFIX_BENEFITS.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start gap-3.5 border-b border-border-subtle pb-7 last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0 sm:[&:nth-last-child(-n+2)]:pb-0"
                >
                  <BenefitSpotIllustration variant={item.id} />
                  <div>
                    <h3 className="text-base font-semibold leading-snug text-fg-primary">
                      {item.title[locale]}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
                      {item.description[locale]}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
