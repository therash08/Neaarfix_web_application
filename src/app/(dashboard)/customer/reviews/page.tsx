"use client";

import * as React from "react";
import Link from "next/link";
import { Star } from "@phosphor-icons/react";
import { useCustomerPortal } from "@/components/dashboard/customer-portal-context";
import { useLanguage } from "@/components/i18n/language-provider";
import {
  Badge,
  Button,
  Card,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  EmptyState,
  Textarea,
  useToast,
} from "@/components/ui";
import type { CustomerBookingRecord } from "@/types/dashboard";

function StarSelector({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (next: number) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm text-fg-primary">{label}</span>
      <div
        role="radiogroup"
        aria-label={label}
        className="flex items-center gap-1"
      >
        {[1, 2, 3, 4, 5].map((score) => (
          <button
            key={score}
            type="button"
            role="radio"
            aria-checked={value === score}
            aria-label={`${score} out of 5`}
            onClick={() => onChange(score)}
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] transition-colors duration-100 hover:bg-subtle"
          >
            <Star
              size={17}
              weight={score <= value ? "fill" : "regular"}
              className={
                score <= value ? "text-warning-solid" : "text-fg-muted"
              }
              aria-hidden={true}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function CustomerReviewsPage() {
  const { pick } = useLanguage();
  const { bookings, reviews, submitReview } = useCustomerPortal();
  const { toast } = useToast();

  const [activeBooking, setActiveBooking] =
    React.useState<CustomerBookingRecord | null>(null);
  const [punctuality, setPunctuality] = React.useState(5);
  const [workmanship, setWorkmanship] = React.useState(5);
  const [clarity, setClarity] = React.useState(5);
  const [comment, setComment] = React.useState("");
  const [commentError, setCommentError] = React.useState<string | undefined>();

  const pendingBookings = React.useMemo(
    () => bookings.filter((b) => b.status === "completed" && !b.hasReview),
    [bookings],
  );

  const openComposer = (booking: CustomerBookingRecord) => {
    setActiveBooking(booking);
    setPunctuality(5);
    setWorkmanship(5);
    setClarity(5);
    setComment("");
    setCommentError(undefined);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!activeBooking) return;
    if (comment.trim().length < 8) {
      setCommentError(
        pick(
          "Add a brief comment (at least 8 characters) about your visit.",
          "আপনার অভিজ্ঞতা সম্পর্কে সংক্ষিপ্ত মন্তব্য লিখুন (কমপক্ষে ৮ অক্ষর)।",
        ),
      );
      return;
    }

    const avg = Math.round((punctuality + workmanship + clarity) / 3);
    submitReview({
      bookingRef: activeBooking.reference,
      serviceTitle: activeBooking.serviceTitle,
      technicianName: activeBooking.technician?.name ?? "Assigned Technician",
      overallRating: avg,
      punctualityRating: punctuality,
      workmanshipRating: workmanship,
      clarityRating: clarity,
      comment: comment.trim(),
    });

    toast({
      title: pick("Review submitted (Demo)", "রিভিউ জমা হয়েছে (ডেমো)"),
      description: pick(
        `Thank you for rating ${activeBooking.serviceTitle}.`,
        `${activeBooking.serviceTitle} সম্পর্কে মতামত দেওয়ার জন্য ধন্যবাদ।`,
      ),
      variant: "success",
    });
    setActiveBooking(null);
  };

  return (
    <div className="space-y-8">
      <header className="border-b border-border-subtle pb-5">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="font-display text-3xl font-medium text-fg-primary">
            {pick("Ratings & reviews", "রেটিং ও রিভিউ")}
          </h1>
          <Badge variant="neutral">
            {pick("Portal Demo Records", "ডেমো রেকর্ড")}
          </Badge>
        </div>
        <p className="mt-1 text-sm text-fg-secondary">
          {pick(
            "Rate completed Sylhet visits on arrival punctuality, workmanship, and estimate clarity.",
            "সম্পন্ন হওয়া সিলেটের ভিজিটগুলোতে সময়ানুবর্তিতা, কাজের মান ও খরচের স্বচ্ছতা মূল্যায়ন করুন।",
          )}
        </p>
      </header>

      {/* Pending Feedback Section */}
      <section aria-labelledby="pending-reviews-heading" className="space-y-3">
        <h2
          id="pending-reviews-heading"
          className="text-sm font-semibold text-fg-primary"
        >
          {pick(
            `Awaiting your feedback (${pendingBookings.length})`,
            `মতামতের অপেক্ষায় (${pendingBookings.length})`,
          )}
        </h2>

        {pendingBookings.length === 0 ? (
          <Card variant="subtle" className="p-5 text-sm text-fg-secondary">
            {pick(
              "You have reviewed all completed visits. Future completed bookings will appear here.",
              "আপনার সম্পন্ন হওয়া সব ভিজিটের রিভিউ দেওয়া হয়েছে।",
            )}
          </Card>
        ) : (
          <div className="space-y-3">
            {pendingBookings.map((booking) => (
              <Card
                key={booking.reference}
                className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <span className="font-mono text-xs text-fg-muted">
                    {booking.reference} · {booking.scheduledDateLabel}
                  </span>
                  <h3 className="mt-1 text-base font-semibold text-fg-primary">
                    {booking.serviceTitle}
                  </h3>
                  <p className="mt-0.5 text-xs text-fg-secondary">
                    {pick("Technician:", "টেকনিশিয়ান:")}{" "}
                    {booking.technician?.name ?? "Nearfix Specialist"} ·{" "}
                    {booking.areaName}, Sylhet
                  </p>
                </div>

                <Button
                  size="sm"
                  leftIcon={<Star size={14} aria-hidden={true} />}
                  onClick={() => openComposer(booking)}
                >
                  {pick("Write review", "রিভিউ লিখুন")}
                </Button>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Submitted Reviews Section */}
      <section aria-labelledby="submitted-reviews-heading" className="space-y-3">
        <h2
          id="submitted-reviews-heading"
          className="text-sm font-semibold text-fg-primary"
        >
          {pick(
            `Your submitted reviews (${reviews.length})`,
            `আপনার জমা দেওয়া রিভিউ (${reviews.length})`,
          )}
        </h2>

        {reviews.length === 0 ? (
          <EmptyState
            icon={<Star size={22} aria-hidden={true} />}
            title={pick("No reviews submitted yet", "এখনো কোনো রিভিউ জমা হয়নি")}
            description={pick(
              "After a completed visit, your personal review records appear here.",
              "কাজ শেষ হওয়ার পর আপনার দেওয়া মতামত এখানে দেখা যাবে।",
            )}
          />
        ) : (
          <div className="space-y-4">
            {reviews.map((review) => (
              <Card key={review.id} className="space-y-3 p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <Link
                      href={`/customer/bookings/${review.bookingRef}`}
                      className="font-mono text-xs text-brand-ink hover:underline"
                    >
                      {review.bookingRef}
                    </Link>
                    <h3 className="mt-0.5 text-base font-semibold text-fg-primary">
                      {review.serviceTitle}
                    </h3>
                    <p className="text-xs text-fg-muted">
                      {review.technicianName} · {pick("Submitted", "জমা:")}{" "}
                      {review.dateLabel}
                    </p>
                  </div>

                  <div
                    className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-border-subtle bg-subtle px-2.5 py-1 text-xs font-medium text-fg-primary"
                    aria-label={`Rated ${review.overallRating} out of 5`}
                  >
                    <Star
                      size={14}
                      weight="fill"
                      className="text-warning-solid"
                      aria-hidden={true}
                    />
                    <span className="font-mono">{review.overallRating}.0</span>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-fg-secondary">
                  &ldquo;{review.comment}&rdquo;
                </p>

                <div className="flex flex-wrap gap-4 border-t border-border-subtle pt-3 text-xs text-fg-muted">
                  <span>
                    {pick("Punctuality:", "সময়ানুবর্তিতা:")}{" "}
                    <strong className="font-mono text-fg-primary">
                      {review.punctualityRating}/5
                    </strong>
                  </span>
                  <span>
                    {pick("Workmanship:", "কাজের মান:")}{" "}
                    <strong className="font-mono text-fg-primary">
                      {review.workmanshipRating}/5
                    </strong>
                  </span>
                  <span>
                    {pick("Estimate clarity:", "খরচের স্বচ্ছতা:")}{" "}
                    <strong className="font-mono text-fg-primary">
                      {review.clarityRating}/5
                    </strong>
                  </span>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Write Review Dialog */}
      <Dialog
        open={activeBooking !== null}
        onOpenChange={(open) => {
          if (!open) setActiveBooking(null);
        }}
      >
        <DialogContent size="sm">
          {activeBooking ? (
            <>
              <DialogHeader>
                <DialogTitle>
                  {pick("Review", "রিভিউ")} {activeBooking.serviceTitle}
                </DialogTitle>
                <DialogDescription>
                  {activeBooking.reference} ·{" "}
                  {activeBooking.technician?.name ?? "Assigned Technician"}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} noValidate>
                <DialogBody className="space-y-4">
                  <div className="space-y-3 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/50 p-3.5">
                    <StarSelector
                      label={pick("Arrival & punctuality", "সময়ানুবর্তিতা")}
                      value={punctuality}
                      onChange={setPunctuality}
                    />
                    <StarSelector
                      label={pick("Workmanship & clean-up", "কাজের মান ও পরিচ্ছন্নতা")}
                      value={workmanship}
                      onChange={setWorkmanship}
                    />
                    <StarSelector
                      label={pick("Estimate clarity", "খরচের স্বচ্ছতা")}
                      value={clarity}
                      onChange={setClarity}
                    />
                  </div>

                  <Textarea
                    id="review-comment"
                    label={pick("Your feedback", "আপনার মতামত")}
                    rows={3}
                    required
                    placeholder={pick(
                      "Share how the visit went, including arrival timing and finish quality...",
                      "সময়ের ঠিকঠাক উপস্থিতি ও কাজের মান সম্পর্কে লিখুন...",
                    )}
                    value={comment}
                    onChange={(e) => {
                      setComment(e.target.value);
                      if (commentError) setCommentError(undefined);
                    }}
                    error={commentError}
                  />
                </DialogBody>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="outline">{pick("Cancel", "বাতিল")}</Button>
                  </DialogClose>
                  <Button type="submit">
                    {pick("Submit review", "রিভিউ জমা দিন")}
                  </Button>
                </DialogFooter>
              </form>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
