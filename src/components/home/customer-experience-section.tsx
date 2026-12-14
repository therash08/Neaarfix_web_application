"use client";

import * as React from "react";
import { ChatText, Checks, Clock, FileText } from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { Badge } from "@/components/ui";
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
      className="border-y border-border-subtle bg-subtle/50"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2
              id="customer-experience-heading"
              className="font-display text-3xl font-medium leading-tight text-fg-primary sm:text-4xl"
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

          <Badge variant={hasVerifiedReviews ? "success" : "neutral"}>
            {hasVerifiedReviews
              ? pick(
                  `${reviews.length} completed visit reviews`,
                  `${reviews.length}টি গ্রাহক মতামত`,
                )
              : pick("Pre-launch feedback layout", "প্রি-লঞ্চ ফিডব্যাক কাঠামো")}
          </Badge>
        </div>

        {hasVerifiedReviews ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {reviews.map((review) => (
              <figure
                key={review.id}
                className="flex flex-col justify-between rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-6"
              >
                <blockquote className="text-sm leading-relaxed text-fg-primary">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-border-subtle pt-4 text-xs">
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
          <div className="mt-10 space-y-6">
            <div className="flex flex-col items-start justify-between gap-4 rounded-[var(--radius-lg)] border border-dashed border-border-default bg-surface p-6 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-border-subtle bg-subtle text-brand-ink">
                  <ChatText size={20} aria-hidden={true} />
                </span>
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
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {CUSTOMER_FEEDBACK_STANDARDS.map((standard, idx) => {
                const Icon = STANDARD_ICONS[idx % STANDARD_ICONS.length];
                return (
                  <div
                    key={standard.title.en}
                    className="rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-6"
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] border border-border-subtle bg-subtle text-fg-primary">
                      <Icon size={18} aria-hidden={true} />
                    </span>
                    <h3 className="mt-4 text-base font-semibold text-fg-primary">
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
