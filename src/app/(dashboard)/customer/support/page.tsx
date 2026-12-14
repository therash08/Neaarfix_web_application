"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Check,
  Copy,
  EnvelopeSimple,
  Lifebuoy,
  MapPin,
  Phone,
  Plus,
  UserCircle,
} from "@phosphor-icons/react";
import { useCustomerPortal } from "@/components/dashboard/customer-portal-context";
import { useLanguage } from "@/components/i18n/language-provider";
import {
  Badge,
  type BadgeVariant,
  Button,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  EmptyState,
  Input,
  Select,
  SkeletonCard,
  Textarea,
  useToast,
} from "@/components/ui";
import {
  getFormattedSupportContactText,
  NEARFIX_SUPPORT_CONTACT,
} from "@/data/support-contact";
import type {
  SupportTicketRecord,
  SupportTicketStatus,
} from "@/types/dashboard";

const TICKET_BADGE: Record<
  SupportTicketStatus,
  { en: string; bn: string; variant: BadgeVariant }
> = {
  open: { en: "Open", bn: "খোলা", variant: "warning" },
  "in-review": { en: "In Review", bn: "পর্যালোচনাধীন", variant: "brand" },
  resolved: { en: "Resolved", bn: "সমাধান হয়েছে", variant: "success" },
};

function SupportContent() {
  const searchParams = useSearchParams();
  const initialBooking = searchParams.get("booking") ?? "";
  const { locale, pick } = useLanguage();
  const { bookings, tickets, createSupportTicket } = useCustomerPortal();
  const { toast } = useToast();

  const [dialogOpen, setDialogOpen] = React.useState(Boolean(initialBooking));
  const [copiedContact, setCopiedContact] = React.useState(false);
  const [bookingRef, setBookingRef] = React.useState(initialBooking || "none");
  const [category, setCategory] =
    React.useState<SupportTicketRecord["category"]>("Arrival");
  const [subject, setSubject] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [errors, setErrors] = React.useState<{
    subject?: string;
    message?: string;
  }>({});

  const ticketCategories: Array<{
    value: SupportTicketRecord["category"];
    label: string;
  }> = React.useMemo(
    () => [
      { value: "Rescheduling", label: pick("Rescheduling & timing", "সময় পরিবর্তন") },
      { value: "Arrival", label: pick("Arrival & access instructions", "আগমন ও নির্দেশনা") },
      { value: "Workmanship", label: pick("Workmanship follow-up", "কাজের মান সংক্রান্ত") },
      { value: "Billing", label: pick("Billing & receipt question", "বিল ও রসিদ") },
      { value: "General", label: pick("General support", "সাধারণ সহায়তা") },
    ],
    [pick],
  );

  const bookingOptions = React.useMemo(
    () => [
      {
        value: "none",
        label: pick(
          "Not linked to a specific booking",
          "নির্দিষ্ট বুকিংয়ের সাথে যুক্ত নয়",
        ),
      },
      ...bookings.map((b) => ({
        value: b.reference,
        label: `${b.reference} — ${b.serviceTitle}`,
      })),
    ],
    [bookings, pick],
  );

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: { subject?: string; message?: string } = {};
    if (subject.trim().length < 4) {
      next.subject = pick(
        "Enter a short summary of your request or concern.",
        "আপনার অনুরোধ বা সমস্যার সংক্ষিপ্ত শিরোনাম লিখুন।",
      );
    }
    if (message.trim().length < 10) {
      next.message = pick(
        "Provide a few details (at least 10 characters).",
        "কমপক্ষে ১০ অক্ষরে বিস্তারিত লিখুন।",
      );
    }
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    const created = createSupportTicket({
      bookingRef: bookingRef === "none" ? undefined : bookingRef,
      category,
      subject: subject.trim(),
      message: message.trim(),
    });

    toast({
      title: pick(
        `Ticket ${created.id} submitted (Demo)`,
        `টিকেট ${created.id} জমা হয়েছে (ডেমো)`,
      ),
      description: pick(
        "Logged in your local customer portal list.",
        "আপনার লোকাল কাস্টমার পোর্টাল তালিকায় যুক্ত হয়েছে।",
      ),
      variant: "success",
    });

    setDialogOpen(false);
    setSubject("");
    setMessage("");
    setErrors({});
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-medium text-fg-primary">
            {pick("Customer support", "কাস্টমার সাপোর্ট")}
          </h1>
          <p className="mt-1 text-sm text-fg-secondary">
            {pick(
              "Reach Nearfix Sylhet coordination for schedule adjustments, receipt questions, or workmanship follow-ups.",
              "সময় পরিবর্তন, রসিদ বা কাজের মান সংক্রান্ত যেকোনো প্রশ্নে Nearfix সিলেট কোঅর্ডিনেশন ডেস্কে যোগাযোগ করুন।",
            )}
          </p>
        </div>

        <Button
          size="md"
          leftIcon={<Plus size={15} aria-hidden={true} />}
          onClick={() => {
            setErrors({});
            setDialogOpen(true);
          }}
        >
          {pick("New support request", "নতুন সাপোর্ট অনুরোধ")}
        </Button>
      </header>

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {tickets.length === 0 ? (
            <EmptyState
              icon={<Lifebuoy size={22} aria-hidden={true} />}
              title={pick("No support requests", "কোনো সাপোর্ট অনুরোধ নেই")}
              description={pick(
                "If you ever need help with an arrival window, receipt, or completed repair, open a request here.",
                "ভিজিটের সময়, রসিদ বা কাজের মান নিয়ে সহায়তার জন্য এখানে অনুরোধ খুলুন।",
              )}
              action={
                <Button size="sm" onClick={() => setDialogOpen(true)}>
                  {pick("Open a support request", "সাপোর্ট অনুরোধ খুলুন")}
                </Button>
              }
            />
          ) : (
            <div className="divide-y divide-border-subtle border-b border-border-subtle">
              {tickets.map((ticket) => {
                const badge = TICKET_BADGE[ticket.status];
                return (
                  <article key={ticket.id} className="space-y-3.5 py-6 first:pt-2">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-fg-muted">
                          <span className="font-mono font-medium text-fg-secondary">
                            {ticket.id}
                          </span>
                          <span aria-hidden={true}>·</span>
                          <span>{ticket.category}</span>
                          {ticket.bookingRef ? (
                            <>
                              <span aria-hidden={true}>·</span>
                              <Link
                                href={`/customer/bookings/${ticket.bookingRef}`}
                                className="font-mono font-medium text-brand-ink hover:underline"
                              >
                                {ticket.bookingRef}
                              </Link>
                            </>
                          ) : null}
                        </div>
                        <h2 className="mt-1.5 font-display text-xl font-medium text-fg-primary">
                          {ticket.subject}
                        </h2>
                      </div>

                      <Badge variant={badge.variant} dot>
                        {pick(badge.en, badge.bn)}
                      </Badge>
                    </div>

                    <p className="max-w-[64ch] text-sm leading-relaxed text-fg-secondary">
                      {ticket.message}
                    </p>

                    {ticket.coordinatorReply ? (
                      <blockquote className="border-l-2 border-brand bg-subtle/55 py-2.5 pr-4 pl-4 text-xs leading-relaxed text-fg-secondary">
                        <span className="font-semibold text-fg-primary">
                          {pick("Nearfix Sylhet Desk:", "Nearfix সিলেট ডেস্ক:")}
                        </span>{" "}
                        {ticket.coordinatorReply}
                      </blockquote>
                    ) : null}

                    <p className="text-xs text-fg-muted">
                      {pick("Opened", "খোলা:")} {ticket.createdAt} ·{" "}
                      {pick("Last update", "সর্বশেষ আপডেট:")} {ticket.lastUpdate}
                    </p>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* Direct Sylhet Contact Sidebar (Centralized Config — Open Editorial Style) */}
        <aside className="space-y-4 border-t-2 border-brand bg-surface p-5 sm:p-6 lg:sticky lg:top-24 lg:col-span-4">
          <div>
            <h2 className="text-sm font-semibold text-fg-primary">
              {pick("Direct Support Contact", "সরাসরি সাপোর্ট যোগাযোগ")}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-fg-secondary">
              {pick(
                "Direct assistance for scheduling adjustments, service clarity, or visit follow-ups in Sylhet, Bangladesh.",
                "সিলেট, বাংলাদেশে ভিজিটের সময় পরিবর্তন, কাজের বিবরণ বা ফলো-আপের জন্য সরাসরি সহায়তা।",
              )}
            </p>
          </div>
          <ul className="space-y-3 border-t border-border-subtle pt-4 text-xs text-fg-secondary">
            <li className="flex items-start gap-2.5">
              <UserCircle
                size={15}
                className="mt-0.5 shrink-0 text-brand-ink"
                aria-hidden={true}
              />
              <span className="font-medium text-fg-primary">
                {locale === "bn"
                  ? NEARFIX_SUPPORT_CONTACT.contactPersonBn
                  : NEARFIX_SUPPORT_CONTACT.contactPerson}
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone
                size={15}
                className="mt-0.5 shrink-0 text-brand-ink"
                aria-hidden={true}
              />
              <a
                href={NEARFIX_SUPPORT_CONTACT.phoneHref}
                className="font-mono font-medium text-fg-primary hover:text-brand-ink hover:underline"
              >
                {NEARFIX_SUPPORT_CONTACT.phone}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <EnvelopeSimple
                size={15}
                className="mt-0.5 shrink-0 text-brand-ink"
                aria-hidden={true}
              />
              <a
                href={NEARFIX_SUPPORT_CONTACT.emailHref}
                className="break-all font-medium text-fg-primary hover:text-brand-ink hover:underline"
              >
                {NEARFIX_SUPPORT_CONTACT.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin
                size={15}
                className="mt-0.5 shrink-0 text-brand-ink"
                aria-hidden={true}
              />
              <span>
                {locale === "bn"
                  ? NEARFIX_SUPPORT_CONTACT.locationBn
                  : NEARFIX_SUPPORT_CONTACT.location}
              </span>
            </li>
          </ul>
          <div className="flex flex-wrap items-center gap-2 border-t border-border-subtle pt-4">
            <Button
              type="button"
              variant="outline"
              size="sm"
              leftIcon={
                copiedContact ? (
                  <Check size={13} aria-hidden={true} />
                ) : (
                  <Copy size={13} aria-hidden={true} />
                )
              }
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(
                    getFormattedSupportContactText(locale),
                  );
                  setCopiedContact(true);
                  toast({
                    title: pick(
                      "Contact details copied",
                      "যোগাযোগের তথ্য কপি হয়েছে",
                    ),
                    variant: "success",
                  });
                  window.setTimeout(() => setCopiedContact(false), 2500);
                } catch {
                  toast({
                    title: pick("Could not copy automatically", "কপি করা যায়নি"),
                    variant: "warning",
                  });
                }
              }}
            >
              {copiedContact
                ? pick("Copied", "কপি হয়েছে")
                : pick("Copy details", "তথ্য কপি করুন")}
            </Button>
            <Link
              href="/support"
              className="text-xs font-medium text-brand-ink underline-offset-4 hover:underline"
            >
              {pick("Help Center", "হেল্প সেন্টার")}
            </Link>
            <Link
              href="/contact"
              className="text-xs font-medium text-brand-ink underline-offset-4 hover:underline"
            >
              {pick("Contact page", "যোগাযোগ পেজ")}
            </Link>
          </div>
        </aside>
      </div>

      {/* New Support Request Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>
              {pick("New support request", "নতুন সাপোর্ট অনুরোধ")}
            </DialogTitle>
            <DialogDescription>
              {pick(
                "Logged in local frontend demo state — no live helpdesk ticket is sent.",
                "কেবল লোকাল প্রোটোটাইপ স্টেটে সংরক্ষিত হয়।",
              )}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} noValidate>
            <DialogBody className="space-y-4">
              <Select
                label={pick("Related booking", "সম্পর্কিত বুকিং")}
                value={bookingRef}
                onValueChange={setBookingRef}
                options={bookingOptions}
              />

              <Select
                label={pick("Topic", "বিষয়")}
                value={category}
                onValueChange={(v) =>
                  setCategory(v as SupportTicketRecord["category"])
                }
                options={ticketCategories}
              />

              <Input
                label={pick("Subject", "শিরোনাম")}
                placeholder={pick(
                  "e.g., Need to adjust arrival window or clarify scope",
                  "যেমন: ভিজিটের সময় পরিবর্তন করা প্রয়োজন",
                )}
                required
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (errors.subject)
                    setErrors((p) => ({ ...p, subject: undefined }));
                }}
                error={errors.subject}
              />

              <Textarea
                id="support-message"
                label={pick("Details", "বিস্তারিত")}
                rows={4}
                required
                placeholder={pick(
                  "Describe what happened or how our Sylhet team can assist...",
                  "বিস্তারিত লিখুন কীভাবে সহায়তা করতে পারি...",
                )}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message)
                    setErrors((p) => ({ ...p, message: undefined }));
                }}
                error={errors.message}
              />
            </DialogBody>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">{pick("Cancel", "বাতিল")}</Button>
              </DialogClose>
              <Button type="submit">
                {pick("Submit request", "অনুরোধ জমা দিন")}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function CustomerSupportPage() {
  return (
    <React.Suspense fallback={<SkeletonCard />}>
      <SupportContent />
    </React.Suspense>
  );
}
