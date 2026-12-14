"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { BenefitSpotIllustration } from "@/components/illustrations/nearfix-illustrations";
import { NEARFIX_BENEFITS } from "@/data/mock-homepage";
import { NEARFIX_SUPPORT_CONTACT } from "@/data/support-contact";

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
          {/* Left Sticky Editorial Introduction */}
          <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-brand-ink">
              {pick("Built For Real Homes", "বাস্তব প্রয়োজনের জন্য")}
            </p>
            <h2
              id="benefits-heading"
              className="mt-2.5 font-display text-3xl font-medium leading-[1.13] text-fg-primary sm:text-4xl"
            >
              {pick(
                "Designed around how households actually arrange repairs.",
                "বাসাবাড়ির বাস্তব প্রয়োজনের কথা ভেবে সাজানো।",
              )}
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-fg-secondary sm:text-base">
              {pick(
                "Clear service scope, simple scheduling, and local Sylhet coordination—without overpromising or confusing menus.",
                "স্পষ্ট কাজের বিবরণ, সহজ সময় নির্ধারণ এবং সিলেটের স্থানীয় সমন্বয়—অপ্রয়োজনীয় জটিলতা ছাড়াই।",
              )}
            </p>

            {/* Quiet Direct Support Note */}
            <div className="mt-8 border-t border-border-subtle pt-5">
              <p className="text-xs font-semibold text-fg-primary">
                {pick("Sylhet Assistance", "সিলেট সহায়তা")}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-fg-secondary">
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
                href="/services"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-ink transition-colors duration-150 hover:text-fg-primary hover:underline"
              >
                <span>{pick("Explore all services", "সব সার্ভিস দেখুন")}</span>
                <ArrowRight size={13} aria-hidden={true} />
              </Link>
            </div>
          </div>

          {/* Right 2-Column Hairline-Divided Vector Editorial Grid */}
          <div className="lg:col-span-8">
            <ul className="grid grid-cols-1 gap-x-10 gap-y-8 border-t border-border-subtle pt-7 sm:grid-cols-2 lg:border-t-0 lg:pt-0">
              {NEARFIX_BENEFITS.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start gap-4 border-b border-border-subtle pb-7 last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0 sm:[&:nth-last-child(-n+2)]:pb-0"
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
