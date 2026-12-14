"use client";

import * as React from "react";
import { Star } from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { useTechnicianPortal } from "@/components/technician/technician-portal-context";
import { Badge, Card, EmptyState } from "@/components/ui";

export default function ProviderReviewsPage() {
  const { pick } = useLanguage();
  const { feedback } = useTechnicianPortal();

  const count = feedback.length;
  const avgPunctuality =
    count > 0
      ? (
          feedback.reduce((acc, item) => acc + item.punctuality, 0) / count
        ).toFixed(1)
      : "—";
  const avgWorkmanship =
    count > 0
      ? (
          feedback.reduce((acc, item) => acc + item.workmanship, 0) / count
        ).toFixed(1)
      : "—";
  const avgClarity =
    count > 0
      ? (feedback.reduce((acc, item) => acc + item.clarity, 0) / count).toFixed(
          1,
        )
      : "—";

  return (
    <div className="space-y-6">
      <div className="border-b border-border-subtle pb-5">
        <Badge variant="neutral">
          {pick("Sample Prototype Feedback", "নমুনা প্রোটোটাইপ রিভিউ")}
        </Badge>
        <h1 className="mt-2 font-display text-3xl font-medium leading-tight text-fg-primary">
          {pick("Customer Reviews", "গ্রাহক রিভিউ ও মূল্যায়ন")}
        </h1>
        <p className="mt-1 text-sm text-fg-secondary">
          {pick(
            "Post-visit homeowner ratings across punctuality, workmanship, and quotation clarity (illustrative demo data).",
            "সময়ানুবর্তিতা, কাজের মান ও খরচের স্বচ্ছতা বিষয়ে গ্রাহকদের নমুনা মূল্যায়ন।",
          )}
        </p>
      </div>

      {/* Category Averages */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="p-4">
          <span className="text-xs text-fg-muted">
            {pick("On-time arrival", "সময়মতো উপস্থিতি")}
          </span>
          <p className="mt-1 font-display text-2xl font-medium tabular-nums text-fg-primary">
            {avgPunctuality} / 5
          </p>
        </Card>
        <Card className="p-4">
          <span className="text-xs text-fg-muted">
            {pick("Workmanship & cleanliness", "কাজের মান ও পরিচ্ছন্নতা")}
          </span>
          <p className="mt-1 font-display text-2xl font-medium tabular-nums text-fg-primary">
            {avgWorkmanship} / 5
          </p>
        </Card>
        <Card className="p-4">
          <span className="text-xs text-fg-muted">
            {pick("Quotation clarity", "খরচের স্বচ্ছতা")}
          </span>
          <p className="mt-1 font-display text-2xl font-medium tabular-nums text-fg-primary">
            {avgClarity} / 5
          </p>
        </Card>
      </div>

      {feedback.length > 0 ? (
        <div className="space-y-4">
          {feedback.map((item) => (
            <Card key={item.id} className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-fg-muted">
                      {item.bookingRef}
                    </span>
                    <span className="text-xs text-fg-muted">·</span>
                    <span className="text-xs font-medium text-fg-secondary">
                      {item.areaName}, Sylhet
                    </span>
                  </div>
                  <h2 className="mt-1 text-base font-semibold text-fg-primary">
                    {item.serviceTitle}
                  </h2>
                </div>

                <div className="flex items-center gap-1 text-warning-solid">
                  <Star size={16} weight="fill" aria-hidden={true} />
                  <span className="font-mono text-sm font-semibold text-fg-primary">
                    {(
                      (item.punctuality + item.workmanship + item.clarity) /
                      3
                    ).toFixed(1)}
                  </span>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-fg-secondary">
                &ldquo;{item.comment}&rdquo;
              </p>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-3 text-xs text-fg-muted">
                <span>
                  {pick("Customer:", "গ্রাহক:")} {item.customerFirstName} (
                  {pick("Sample", "নমুনা")})
                </span>
                <span>{item.dateLabel}</span>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<Star size={22} aria-hidden={true} />}
          title={pick("No reviews yet", "এখনো কোনো রিভিউ নেই")}
          description={pick(
            "Homeowner ratings appear after completed jobs.",
            "কাজ সম্পন্ন হওয়ার পর গ্রাহকদের রিভিউ এখানে দেখা যাবে।",
          )}
        />
      )}
    </div>
  );
}
