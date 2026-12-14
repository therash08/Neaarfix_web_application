"use client";

import * as React from "react";
import { useLanguage } from "@/components/i18n/language-provider";
import { Accordion, type AccordionItemData } from "@/components/ui";
import { HOMEPAGE_FAQ_ITEMS } from "@/data/mock-homepage";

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
      className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
          <h2
            id="faq-heading"
            className="font-display text-3xl font-medium leading-tight text-fg-primary sm:text-4xl"
          >
            {pick("Common questions", "সাধারণ প্রশ্নোত্তর")}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-fg-secondary sm:text-base">
            {pick(
              "Straightforward answers about Sylhet sample areas, how booking works, and illustrative BDT estimates.",
              "সিলেটের নমুনা এলাকা, বুকিং পদ্ধতি এবং আনুমানিক খরচ সম্পর্কে সহজ উত্তর।",
            )}
          </p>
          <p className="mt-6 text-xs leading-relaxed text-fg-muted">
            {pick(
              "Need additional details? Contact our Sylhet desk Sat – Thu, 8:00 AM – 9:00 PM at ",
              "আরও জানতে চাইলে শনি – বৃহস্পতি সকাল ৮টা থেকে রাত ৯টার মধ্যে যোগাযোগ করুন: ",
            )}
            <span className="font-medium text-fg-primary">
              support@nearfix.local
            </span>
          </p>
        </div>

        <div className="lg:col-span-8">
          <Accordion items={items} defaultOpenId="sylhet-areas" />
        </div>
      </div>
    </section>
  );
}
