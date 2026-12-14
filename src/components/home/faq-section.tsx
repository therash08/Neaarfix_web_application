"use client";

import * as React from "react";
import Link from "next/link";
import { useLanguage } from "@/components/i18n/language-provider";
import { Accordion, type AccordionItemData } from "@/components/ui";
import { HOMEPAGE_FAQ_ITEMS } from "@/data/mock-homepage";
import { NEARFIX_SUPPORT_CONTACT } from "@/data/support-contact";

export function FaqSection() {
  const { locale, pick } = useLanguage();

  const items = React.useMemo<AccordionItemData[]>(
    () =>
      HOMEPAGE_FAQ_ITEMS.map((item) => ({
        id: item.id,
        question: item.question[locale],
        answer: item.answer[locale],
      })),
    [locale],
  );

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 border-b border-border-subtle bg-canvas"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-brand-ink">
              {pick("Frequently Asked", "প্রশ্নোত্তর")}
            </p>
            <h2
              id="faq-heading"
              className="mt-2 font-display text-3xl font-medium leading-tight text-fg-primary sm:text-4xl"
            >
              {pick("Common questions", "সাধারণ প্রশ্নোত্তর")}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-fg-secondary sm:text-base">
              {pick(
                "Straightforward answers about Sylhet sample areas, how booking works, and illustrative BDT estimates.",
                "সিলেটের নমুনা এলাকা, বুকিং পদ্ধতি এবং আনুমানিক খরচ সম্পর্কে সহজ উত্তর।",
              )}
            </p>
            <div className="mt-6 space-y-1.5 border-t border-border-subtle pt-5 text-xs leading-relaxed text-fg-muted">
              <p className="font-semibold text-fg-primary">
                {locale === "bn"
                  ? NEARFIX_SUPPORT_CONTACT.contactPersonBn
                  : NEARFIX_SUPPORT_CONTACT.contactPerson}
              </p>
              <p>
                {locale === "bn"
                  ? NEARFIX_SUPPORT_CONTACT.locationBn
                  : NEARFIX_SUPPORT_CONTACT.location}
              </p>
              <p>
                <a
                  href={NEARFIX_SUPPORT_CONTACT.phoneHref}
                  className="font-mono font-medium text-fg-primary hover:text-brand-ink hover:underline"
                >
                  {NEARFIX_SUPPORT_CONTACT.phone}
                </a>
                {" · "}
                <a
                  href={NEARFIX_SUPPORT_CONTACT.emailHref}
                  className="font-medium text-fg-primary hover:text-brand-ink hover:underline"
                >
                  {NEARFIX_SUPPORT_CONTACT.email}
                </a>
              </p>
              <p className="flex flex-wrap gap-x-3 pt-1">
                <Link
                  href="/support"
                  className="font-medium text-brand-ink hover:underline underline-offset-4"
                >
                  {pick("Visit Help Center", "হেল্প সেন্টার")}
                </Link>
                <Link
                  href="/contact"
                  className="font-medium text-brand-ink hover:underline underline-offset-4"
                >
                  {pick("Contact page", "যোগাযোগ পেজ")}
                </Link>
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <Accordion items={items} defaultOpenId="sylhet-areas" />
          </div>
        </div>
      </div>
    </section>
  );
}
