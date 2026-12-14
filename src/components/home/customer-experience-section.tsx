"use client";

import * as React from "react";
import { ChatText, Checks, Clock, FileText } from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import {
  CUSTOMER_FEEDBACK_STANDARDS,
  VERIFIED_CUSTOMER_REVIEWS,
} from "@/data/mock-homepage";
import type { CustomerReview } from "@/types/domain";

export interface CustomerExperienceSectionProps {
  reviews?: CustomerReview[];
}

const STANDARD_ICONS = [Clock, Checks, FileText];

/**
 * Reusable testimonial section.
 * Displays real post-launch reviews when supplied; prior to launch,
 * transparently shows Nearfix's feedback criteria rather than fabricating reviews.
 */
export function CustomerExperienceSection({
  reviews = VERIFIED_CUSTOMER_REVIEWS,
}: CustomerExperienceSectionProps) {
  const { locale, pick } = useLanguage();
  const hasVerifiedReviews = reviews.length > 0;

  return (
    <section
      id="customer-experience"
      aria-labelledby="customer-experience-heading"
      className="border-b border-border-subtle bg-subtle/70"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-brand-ink">
              {pick("Honest Feedback Policy", "স্বচ্ছ মতামত নীতি")}
            </p>
            <h2
              id="customer-experience-heading"
              className="mt-2 font-display text-3xl font-medium leading-tight text-fg-primary sm:text-4xl"
            >
              {pick(
                "Customer experience & honest feedback",
                "গ্রাহক অভিজ্ঞতা ও স্বচ্ছ মতামত",
              )}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-fg-secondary sm:text-base">
              {pick(
                "We only publish reviews from real completed Sylhet bookings—never fabricated star ratings or synthetic quotes.",
                "আমরা কেবল সম্পন্ন হওয়া প্রকৃত বুকিং থেকেই গ্রাহকদের মতামত প্রকাশ করবো—কোনো কাল্পনিক রিভিউ বা রেটিং নয়।",
              )}
            </p>
          </div>

          <p className="text-xs font-medium text-fg-muted">
            {hasVerifiedReviews
              ? pick(
                  `${reviews.length} completed visit reviews`,
                  `${reviews.length}টি গ্রাহক মতামত`,
                )
              : pick(
                  "Reviews open after first live bookings",
                  "লাইভ বুকিংয়ের পর রিভিউ যুক্ত হবে",
                )}
          </p>
        </div>

        {hasVerifiedReviews ? (
          <div className="mt-10 grid grid-cols-1 divide-y divide-border-subtle border-y border-border-subtle md:grid-cols-3 md:divide-x md:divide-y-0">
            {reviews.map((review, idx) => (
              <figure
                key={review.id}
                className={
                  idx === 0
                    ? "flex flex-col justify-between py-6 md:pr-8"
                    : idx === 1
                      ? "flex flex-col justify-between py-6 md:px-8"
                      : "flex flex-col justify-between py-6 md:pl-8"
                }
              >
                <blockquote className="text-sm leading-relaxed text-fg-primary">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 text-xs">
                  <p className="font-semibold text-fg-primary">
                    {review.customerName}
                  </p>
                  <p className="mt-0.5 text-fg-muted">
                    {review.serviceCategory} · {review.areaName}, Sylhet ·{" "}
                    {review.completedDate}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="mt-10 space-y-10">
            {/* Open Quiet Editorial Notice (No Dashed Box) */}
            <div className="flex items-start gap-3.5 border-l-2 border-brand bg-surface py-4 pr-5 pl-5">
              <ChatText
                size={20}
                className="mt-0.5 shrink-0 text-brand-ink"
                aria-hidden={true}
              />
              <div>
                <h3 className="text-sm font-semibold text-fg-primary">
                  {pick(
                    "Real Sylhet homeowner reviews will appear here after launch",
                    "লঞ্চের পর সিলেটের প্রকৃত গ্রাহকদের মতামত এখানে যুক্ত হবে",
                  )}
                </h3>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-fg-secondary">
                  {pick(
                    "Every completed visit invites structured feedback across three practical criteria so future customers can read genuine experiences.",
                    "প্রতিটি কাজ শেষ হওয়ার পর তিনটি বাস্তব মানদণ্ডে গ্রাহকদের মতামত নেওয়া হবে, যাতে পরবর্তী গ্রাহকরা প্রকৃত অভিজ্ঞতা জানতে পারেন।",
                  )}
                </p>
              </div>
            </div>

            {/* Hairline-Divided 3-Column Editorial Standards */}
            <div className="grid grid-cols-1 gap-8 border-t border-border-default pt-8 md:grid-cols-3">
              {CUSTOMER_FEEDBACK_STANDARDS.map((standard, idx) => {
                const Icon = STANDARD_ICONS[idx % STANDARD_ICONS.length];
                return (
                  <div key={standard.title.en} className="flex flex-col">
                    <Icon
                      size={20}
                      className="text-brand-ink"
                      aria-hidden={true}
                    />
                    <h3 className="mt-3.5 text-base font-semibold text-fg-primary">
                      {standard.title[locale]}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                      {standard.description[locale]}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
