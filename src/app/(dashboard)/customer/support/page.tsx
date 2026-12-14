"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Clock,
  EnvelopeSimple,
  Lifebuoy,
  Phone,
  Plus,
} from "@phosphor-icons/react";
import { useCustomerPortal } from "@/components/dashboard/customer-portal-context";
import { useLanguage } from "@/components/i18n/language-provider";
import {
  Badge,
  type BadgeVariant,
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
  Input,
  Select,
  SkeletonCard,
  Textarea,
  useToast,
} from "@/components/ui";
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
  const { pick } = useLanguage();
  const { bookings, tickets, createSupportTicket } = useCustomerPortal();
  const { toast } = useToast();

  const [dialogOpen, setDialogOpen] = React.useState(Boolean(initialBooking));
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

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-8">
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
            tickets.map((ticket) => {
              const badge = TICKET_BADGE[ticket.status];
              return (
                <Card key={ticket.id} className="space-y-3 p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs text-fg-muted">
                          {ticket.id}
                        </span>
                        <Badge variant="neutral">{ticket.category}</Badge>
                        {ticket.bookingRef ? (
                          <Link
                            href={`/customer/bookings/${ticket.bookingRef}`}
                            className="font-mono text-xs text-brand-ink hover:underline"
                          >
                            {ticket.bookingRef}
                          </Link>
                        ) : null}
                      </div>
                      <h2 className="mt-1.5 text-base font-semibold text-fg-primary">
                        {ticket.subject}
                      </h2>
                    </div>

                    <Badge variant={badge.variant} dot>
                      {pick(badge.en, badge.bn)}
                    </Badge>
                  </div>

                  <p className="text-sm leading-relaxed text-fg-secondary">
                    {ticket.message}
                  </p>

                  {ticket.coordinatorReply ? (
                    <div className="rounded-[var(--radius-md)] border border-border-subtle bg-subtle/60 p-3.5 text-xs leading-relaxed text-fg-secondary">
                      <span className="font-semibold text-fg-primary">
                        {pick("Nearfix Sylhet Desk:", "Nearfix সিলেট ডেস্ক:")}
                      </span>{" "}
                      {ticket.coordinatorReply}
                    </div>
                  ) : null}

                  <p className="text-xs text-fg-muted">
                    {pick("Opened", "খোলা:")} {ticket.createdAt} ·{" "}
                    {pick("Last update", "সর্বশেষ আপডেট:")} {ticket.lastUpdate}
                  </p>
                </Card>
              );
            })
          )}
        </div>

        {/* Direct Sylhet Desk Sidebar */}
        <Card variant="subtle" className="space-y-4 p-5 lg:col-span-4">
          <h2 className="text-sm font-semibold text-fg-primary">
            {pick("Sylhet Coordination Desk", "সিলেট কোঅর্ডিনেশন ডেস্ক")}
          </h2>
          <p className="text-xs leading-relaxed text-fg-secondary">
            {pick(
              "Direct assistance for scheduling adjustments, service clarity, or visit follow-ups in Sylhet City.",
              "সিলেট সিটিতে ভিজিটের সময় পরিবর্তন, কাজের বিবরণ বা ফলো-আপের জন্য সরাসরি সহায়তা।",
            )}
          </p>
          <ul className="space-y-3 border-t border-border-subtle pt-4 text-xs text-fg-secondary">
            <li className="flex items-start gap-2.5">
              <Clock
                size={15}
                className="mt-0.5 shrink-0 text-brand"
                aria-hidden={true}
              />
              <span>
                {pick(
                  "Saturday – Thursday, 8:00 AM – 9:00 PM (Sylhet)",
                  "শনিবার – বৃহস্পতিবার, সকাল ৮টা – রাত ৯টা (সিলেট)",
                )}
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone
                size={15}
                className="mt-0.5 shrink-0 text-brand"
                aria-hidden={true}
              />
              <span className="font-mono">+880 9600-000000 (Sample)</span>
            </li>
            <li className="flex items-start gap-2.5">
              <EnvelopeSimple
                size={15}
                className="mt-0.5 shrink-0 text-brand"
                aria-hidden={true}
              />
              <span>support@nearfix.local</span>
            </li>
          </ul>
        </Card>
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
