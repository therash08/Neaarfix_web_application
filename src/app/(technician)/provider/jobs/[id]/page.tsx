"use client";

import * as React from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Camera,
  Check,
  Clock,
  Image as ImageIcon,
  MapPin,
  Phone,
  Plus,
  ShieldCheck,
  Trash,
  WarningCircle,
  XCircle,
} from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/components/i18n/language-provider";
import { DeclineRequestDialog } from "@/components/technician/decline-request-dialog";
import { JobStatusBadge } from "@/components/technician/job-status-badge";
import { useTechnicianPortal } from "@/components/technician/technician-portal-context";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Checkbox,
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
  LinkButton,
  Select,
  Textarea,
  useToast,
} from "@/components/ui";
import {
  JOB_STATUS_LABELS,
  JOB_STATUS_LABELS_BN,
  JOB_WORKFLOW_ORDER,
  NEXT_STATUS_CTA,
  NEXT_STATUS_CTA_BN,
} from "@/data/mock-technician";
import { formatBDT, formatBDTRange } from "@/lib/format";

export default function ProviderJobDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { pick } = useLanguage();
  const {
    jobs,
    advanceJobStatus,
    addQuoteItem,
    removeQuoteItem,
    toggleChecklistItem,
    addJobPhoto,
    removeJobPhoto,
    reportJobIssue,
  } = useTechnicianPortal();
  const { toast } = useToast();

  const job = jobs.find((item) => item.id === params.id);

  // Additional Cost Quote state
  const [quoteLabel, setQuoteLabel] = React.useState("");
  const [quoteQty, setQuoteQty] = React.useState("1");
  const [quotePrice, setQuotePrice] = React.useState("");
  const [quoteReason, setQuoteReason] = React.useState("");
  const [quoteError, setQuoteError] = React.useState<string>();

  // Decline & Issue dialogs
  const [declineOpen, setDeclineOpen] = React.useState(false);
  const [issueOpen, setIssueOpen] = React.useState(false);
  const [issueCategory, setIssueCategory] = React.useState("Customer unreachable");
  const [issueNote, setIssueNote] = React.useState("");
  const [issueError, setIssueError] = React.useState<string>();

  const beforeInputRef = React.useRef<HTMLInputElement>(null);
  const afterInputRef = React.useRef<HTMLInputElement>(null);

  if (!job) {
    return (
      <EmptyState
        icon={<WarningCircle size={22} aria-hidden={true} />}
        title={pick("Job record not found", "কাজের রেকর্ড পাওয়া যায়নি")}
        description={pick(
          "This job may have been returned to Sylhet dispatch or removed from this prototype session.",
          "এই কাজটি সম্ভবত সিলেট ডেস্কে ফেরত পাঠানো হয়েছে অথবা প্রোটোটাইপ তালিকা থেকে সরানো হয়েছে।",
        )}
        action={
          <LinkButton href="/provider/dashboard" size="sm">
            {pick("Back to Overview", "ওভারভিউতে ফিরুন")}
          </LinkButton>
        }
      />
    );
  }

  const currentIdx = JOB_WORKFLOW_ORDER.indexOf(job.status);
  const hasNextCta = NEXT_STATUS_CTA[job.status] !== null;
  const nextCtaLabel = pick(
    NEXT_STATUS_CTA[job.status] ?? "",
    NEXT_STATUS_CTA_BN[job.status] ?? "",
  );
  const isCompleted = job.status === "completed";
  const isAddressRevealed = job.status !== "assigned" && !isCompleted;

  const beforePhotos = job.photos.filter((p) => p.stage === "before");
  const afterPhotos = job.photos.filter((p) => p.stage === "after");
  const checkedCount = job.checklist.filter((c) => c.checked).length;
  const additionalTotalBDT = job.additionalQuotes.reduce(
    (sum, item) => sum + item.unitPriceBDT * item.quantity,
    0,
  );

  const handleAdvanceStatus = () => {
    const next = advanceJobStatus(job.id);
    if (next) {
      toast({
        title: `${pick("Status updated:", "অবস্থা আপডেট:")} ${pick(JOB_STATUS_LABELS[next], JOB_STATUS_LABELS_BN[next])}`,
        description:
          next === "completed"
            ? pick(
                `${job.bookingRef} moved to Completed Jobs and demo Earnings.`,
                `${job.bookingRef} সম্পন্ন কাজ ও ডেমো আয়ের তালিকায় যুক্ত হয়েছে।`,
              )
            : pick(
                `Simulated provider transition logged for ${job.bookingRef}.`,
                `${job.bookingRef}-এর সিমুলেটেড ধাপ সংরক্ষণ করা হয়েছে।`,
              ),
        variant: "success",
      });
    }
  };

  const handleAddQuote = (event: React.FormEvent) => {
    event.preventDefault();
    const qty = Number(quoteQty);
    const unitPrice = Number(quotePrice);
    if (quoteLabel.trim().length < 3) {
      setQuoteError(
        pick(
          "Enter the spare part or additional scope description.",
          "পার্টস বা অতিরিক্ত কাজের বিবরণ লিখুন।",
        ),
      );
      return;
    }
    if (!Number.isFinite(qty) || qty < 1 || qty > 10) {
      setQuoteError(pick("Enter a valid quantity (1–10).", "সঠিক পরিমাণ লিখুন (১–১০)।"));
      return;
    }
    if (!Number.isFinite(unitPrice) || unitPrice < 50) {
      setQuoteError(
        pick(
          "Enter a valid unit price in BDT (minimum ৳50).",
          "সঠিক একক মূল্য দিন (সর্বনিম্ন ৳৫০)।",
        ),
      );
      return;
    }
    if (quoteReason.trim().length < 5) {
      setQuoteError(
        pick(
          "Add a brief technical reason for the homeowner.",
          "গ্রাহকের বোঝার জন্য সংক্ষিপ্ত কারিগরি কারণ লিখুন।",
        ),
      );
      return;
    }

    addQuoteItem(job.id, {
      label: quoteLabel.trim(),
      quantity: Math.round(qty),
      unitPriceBDT: Math.round(unitPrice),
      reason: quoteReason.trim(),
    });
    setQuoteLabel("");
    setQuoteQty("1");
    setQuotePrice("");
    setQuoteReason("");
    setQuoteError(undefined);
    toast({
      title: pick(
        "Additional quotation logged (Demo)",
        "অতিরিক্ত খরচের কোট যুক্ত হয়েছে (ডেমো)",
      ),
      description: pick(
        "Always confirm on site with the homeowner before fitting parts.",
        "যেকোনো অংশ পরিবর্তনের আগে গ্রাহকের সরাসরি সম্মতি নিন।",
      ),
      variant: "info",
    });
  };

  const handlePhotoUpload = (
    event: React.ChangeEvent<HTMLInputElement>,
    stage: "before" | "after",
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast({
        title: pick("Invalid file type", "অবৈধ ফাইল ফরম্যাট"),
        description: pick(
          "Select a JPG, PNG, or WebP image for local preview.",
          "লোকাল প্রিভিউর জন্য JPG, PNG বা WebP ছবি নির্বাচন করুন।",
        ),
        variant: "error",
      });
      event.target.value = "";
      return;
    }
    addJobPhoto(job.id, {
      stage,
      name: file.name,
      previewUrl: URL.createObjectURL(file),
      isObjectUrl: true,
    });
    event.target.value = "";
    toast({
      title:
        stage === "before"
          ? pick(
              "Before photo added (local preview)",
              "কাজের আগের ছবি যুক্ত হয়েছে (লোকাল প্রিভিউ)",
            )
          : pick(
              "After photo added (local preview)",
              "কাজের পরের ছবি যুক্ত হয়েছে (লোকাল প্রিভিউ)",
            ),
      variant: "success",
    });
  };

  const handleAddSamplePhoto = (stage: "before" | "after") => {
    addJobPhoto(job.id, {
      stage,
      name: `${stage}-sample-${Date.now().toString().slice(-3)}.jpg`,
      previewUrl:
        stage === "before"
          ? "/images/home/service-ac-repair.jpg"
          : "/images/home/hero-technician.jpg",
      isObjectUrl: false,
    });
  };

  const handleReportSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (issueNote.trim().length < 8) {
      setIssueError(
        pick(
          "Describe the issue briefly (at least 8 characters).",
          "সমস্যাটি সংক্ষেপে লিখুন (কমপক্ষে ৮ অক্ষর)।",
        ),
      );
      return;
    }
    reportJobIssue(job.id, issueCategory, issueNote.trim());
    setIssueNote("");
    setIssueError(undefined);
    setIssueOpen(false);
    toast({
      title: pick(
        "Issue logged with Sylhet coordination desk (Demo)",
        "সিলেট সমন্বয় ডেস্কে নোট পাঠানো হয়েছে (ডেমো)",
      ),
      variant: "warning",
    });
  };

  const backHref =
    job.status === "assigned"
      ? "/provider/requests"
      : job.status === "accepted"
        ? "/provider/assigned"
        : isCompleted
          ? "/provider/completed"
          : "/provider/active";

  const backLabel =
    job.status === "assigned"
      ? pick("Back to Job Requests", "কাজের অনুরোধে ফিরুন")
      : job.status === "accepted"
        ? pick("Back to Assigned Jobs", "নির্ধারিত কাজে ফিরুন")
        : isCompleted
          ? pick("Back to Completed Jobs", "সম্পন্ন কাজে ফিরুন")
          : pick("Back to Active Jobs", "চলমান কাজে ফিরুন");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-fg-secondary hover:text-fg-primary"
        >
          <ArrowLeft size={14} aria-hidden={true} />
          <span>{backLabel}</span>
        </Link>
        <span className="font-mono text-xs font-medium text-fg-muted">
          {job.bookingRef}
        </span>
      </div>

      {/* Prominent Outdoor-Contrast Workflow Command Card */}
      <Card className="border-border-default p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <JobStatusBadge status={job.status} />
            <h1 className="mt-2.5 font-display text-2xl font-medium leading-tight text-fg-primary sm:text-3xl">
              {pick(job.serviceTitle, job.serviceTitleBn)}
            </h1>
            <p className="mt-0.5 text-xs text-fg-muted">
              {job.packageName}
              {job.quantity > 1 ? ` · ×${job.quantity}` : ""}
            </p>
          </div>

          <div className="sm:text-right">
            <span className="block text-xs text-fg-muted">
              {pick("Appointment", "সময়সূচি")}
            </span>
            <p className="text-sm font-semibold text-fg-primary">
              {job.dateLabel}
            </p>
            <p className="font-mono text-xs text-fg-secondary">
              {job.timeWindow}
            </p>
          </div>
        </div>

        {/* 6-Stage Job Workflow Rail */}
        <ol
          aria-label={pick("Job workflow stages", "কাজের ধাপসমূহ")}
          className="mt-5 grid grid-cols-2 gap-2 border-y border-border-subtle py-4 sm:grid-cols-3 lg:grid-cols-6"
        >
          {JOB_WORKFLOW_ORDER.map((stage, idx) => {
            const done = idx < currentIdx || isCompleted;
            const current = idx === currentIdx && !isCompleted;
            return (
              <li
                key={stage}
                aria-current={current ? "step" : undefined}
                className={cn(
                  "flex items-center gap-2 rounded-[var(--radius-sm)] border px-2.5 py-2 text-xs font-medium",
                  current
                    ? "border-brand bg-brand-subtle text-brand-ink"
                    : done
                      ? "border-success-border bg-success-bg/70 text-success-fg"
                      : "border-border-subtle bg-subtle/40 text-fg-muted",
                )}
              >
                <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full font-mono text-[10px]">
                  {done ? (
                    <Check size={12} weight="bold" aria-hidden={true} />
                  ) : (
                    idx + 1
                  )}
                </span>
                <span className="truncate">
                  {pick(JOB_STATUS_LABELS[stage], JOB_STATUS_LABELS_BN[stage])}
                </span>
              </li>
            );
          })}
        </ol>

        {/* Large Touch-Friendly Controls */}
        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          {hasNextCta ? (
            <div className="flex flex-1 flex-col gap-2.5 sm:flex-row">
              <Button
                size="lg"
                className="h-12 flex-1 text-base sm:max-w-sm"
                onClick={handleAdvanceStatus}
              >
                {nextCtaLabel}
              </Button>
              {job.status === "assigned" ? (
                <Button
                  variant="outline"
                  size="lg"
                  className="h-12"
                  leftIcon={<XCircle size={17} aria-hidden={true} />}
                  onClick={() => setDeclineOpen(true)}
                >
                  {pick("Decline request", "অনুরোধ বাতিল")}
                </Button>
              ) : null}
            </div>
          ) : (
            <div className="flex items-center gap-2 text-sm font-medium text-success-fg">
              <Check size={18} weight="bold" aria-hidden={true} />
              <span>
                {pick(
                  "Customer confirmed & job recorded in demo earnings ledger.",
                  "গ্রাহক নিশ্চিত করেছেন এবং কাজটি ডেমো আয়ের হিসাবে যুক্ত হয়েছে।",
                )}
              </span>
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="lg"
              className="h-11 flex-1 sm:flex-none"
              leftIcon={<Phone size={16} aria-hidden={true} />}
              onClick={() =>
                toast({
                  title: pick(
                    "Simulated Sylhet coordination call",
                    "সিলেট সমন্বয় ডেস্কে সিমুলেটেড কল",
                  ),
                  description: pick(
                    `Contacting Nearfix Sylhet desk for ${job.bookingRef} (customer phone stays masked).`,
                    `${job.bookingRef}-এর জন্য সিলেট ডেস্কে যোগাযোগ প্রিভিউ (গ্রাহকের নম্বর গোপন থাকে)।`,
                  ),
                  variant: "info",
                })
              }
            >
              {pick("Call Sylhet desk", "সিলেট ডেস্কে কল")}
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="h-11 flex-1 sm:flex-none"
              leftIcon={<WarningCircle size={16} aria-hidden={true} />}
              onClick={() => {
                setIssueError(undefined);
                setIssueOpen(true);
              }}
            >
              {pick("Report issue", "সমস্যা জানান")}
            </Button>
          </div>
        </div>
      </Card>

      {/* Main Content Split */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left Column */}
        <div className="space-y-6 lg:col-span-7">
          {/* Privacy-Protected Customer & Site Info */}
          <Card>
            <CardHeader className="border-b border-border-subtle pb-3.5">
              <div className="flex items-center justify-between gap-2">
                <CardTitle>
                  {pick(
                    "Customer & Sylhet location",
                    "গ্রাহক ও সিলেটের অবস্থান",
                  )}
                </CardTitle>
                <Badge variant="neutral">
                  {pick("Privacy Protected", "গোপনীয়তা সুরক্ষিত")}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 pt-4 text-sm">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-fg-muted">
                    {pick("Customer", "গ্রাহক")}
                  </p>
                  <p className="mt-0.5 font-semibold text-fg-primary">
                    {job.customerShortName}
                  </p>
                  <p className="font-mono text-xs text-fg-secondary">
                    {job.maskedPhone} ({pick("masked", "গোপনীয়")})
                  </p>
                </div>
                <div>
                  <p className="text-xs text-fg-muted">
                    {pick("Sylhet area", "সিলেট এলাকা")}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 font-semibold text-fg-primary">
                    <MapPin size={14} className="text-brand" aria-hidden={true} />
                    {job.areaName}, Sylhet {job.postalCode}
                  </p>
                  <p className="text-xs text-fg-secondary">
                    {isAddressRevealed
                      ? job.streetAndFlat
                      : isCompleted
                        ? pick(
                            "Full address hidden after completion for privacy.",
                            "কাজ শেষের পর পূর্ণ ঠিকানা গোপন রাখা হয়েছে।",
                          )
                        : pick(
                            "Full apartment address reveals after accepting job.",
                            "কাজ গ্রহণ করার পর ফ্ল্যাট ও বাড়ির নম্বর দেখা যাবে।",
                          )}
                  </p>
                </div>
              </div>

              {isAddressRevealed && job.gateNote ? (
                <div className="rounded-[var(--radius-md)] border border-border-subtle bg-subtle/60 p-3 text-xs text-fg-secondary">
                  <strong className="font-semibold text-fg-primary">
                    {pick("Gate / arrival note:", "গেট বা পৌঁছানোর নোট:")}
                  </strong>{" "}
                  {job.gateNote}
                </div>
              ) : null}

              <div className="border-t border-border-subtle pt-4">
                <p className="text-xs font-medium text-fg-muted">
                  {pick(
                    "Reported problem description",
                    "গ্রাহকের বর্ণিত সমস্যা",
                  )}
                </p>
                <p className="mt-1 leading-relaxed text-fg-primary">
                  {job.problemDescription}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Job Completion Checklist */}
          <Card>
            <CardHeader className="flex-row items-center justify-between border-b border-border-subtle pb-3.5">
              <CardTitle>
                {pick("Work completion checklist", "কাজ সম্পন্ন চেকলিস্ট")}
              </CardTitle>
              <Badge
                variant={
                  checkedCount === job.checklist.length ? "success" : "neutral"
                }
              >
                {checkedCount}/{job.checklist.length} {pick("done", "সম্পন্ন")}
              </Badge>
            </CardHeader>
            <CardContent className="space-y-3.5 pt-4">
              {job.checklist.map((item) => (
                <Checkbox
                  key={item.id}
                  label={item.label}
                  checked={item.checked}
                  disabled={isCompleted || job.status === "assigned"}
                  onCheckedChange={() => toggleChecklistItem(job.id, item.id)}
                />
              ))}
            </CardContent>
          </Card>

          {/* Before-and-After Photo Preview UI (Local Preview Only) */}
          <Card>
            <CardHeader className="flex-row items-center justify-between border-b border-border-subtle pb-3.5">
              <div className="flex items-center gap-2">
                <Camera size={17} className="text-brand" aria-hidden={true} />
                <CardTitle>
                  {pick("Before & after photos", "কাজের আগে ও পরের ছবি")}
                </CardTitle>
              </div>
              <Badge variant="neutral">
                {pick("Local Preview Only", "শুধু লোকাল প্রিভিউ")}
              </Badge>
            </CardHeader>
            <CardContent className="space-y-5 pt-4">
              <p className="text-xs text-fg-muted">
                {pick(
                  "Attach before and after condition previews. Prototype notice: files remain in browser memory only (no server upload).",
                  "কাজের আগে ও পরের অবস্থা প্রিভিউ যোগ করুন। প্রোটোটাইপ নোট: ছবি কোনো সার্ভারে আপলোড হয় না।",
                )}
              </p>

              <input
                ref={beforeInputRef}
                type="file"
                accept="image/*"
                className="sr-only"
                aria-label="Choose before-work photo"
                onChange={(e) => handlePhotoUpload(e, "before")}
              />
              <input
                ref={afterInputRef}
                type="file"
                accept="image/*"
                className="sr-only"
                aria-label="Choose after-work photo"
                onChange={(e) => handlePhotoUpload(e, "after")}
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Before Column */}
                <div className="space-y-3 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/40 p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-fg-primary">
                      {pick("Before work", "কাজের আগে")} ({beforePhotos.length})
                    </span>
                    {!isCompleted ? (
                      <div className="flex gap-1.5">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => beforeInputRef.current?.click()}
                        >
                          {pick("Add", "যোগ")}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleAddSamplePhoto("before")}
                          aria-label="Add sample before photo"
                        >
                          <ImageIcon size={15} aria-hidden={true} />
                        </Button>
                      </div>
                    ) : null}
                  </div>

                  {beforePhotos.length === 0 ? (
                    <p className="py-4 text-center text-xs text-fg-muted">
                      {pick("No before photo added yet.", "এখনো ছবি যোগ করা হয়নি।")}
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {beforePhotos.map((photo) => (
                        <div
                          key={photo.id}
                          className="overflow-hidden rounded-[var(--radius-sm)] border border-border-subtle bg-surface"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={photo.previewUrl}
                            alt={`Before work: ${photo.name}`}
                            className="aspect-[4/3] w-full object-cover"
                          />
                          <div className="flex items-center justify-between px-2.5 py-1.5 text-[11px]">
                            <span className="truncate text-fg-secondary">
                              {photo.name}
                            </span>
                            {!isCompleted ? (
                              <button
                                type="button"
                                aria-label={`Remove ${photo.name}`}
                                onClick={() => removeJobPhoto(job.id, photo.id)}
                                className="cursor-pointer text-fg-muted hover:text-danger-fg"
                              >
                                <Trash size={13} aria-hidden={true} />
                              </button>
                            ) : null}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* After Column */}
                <div className="space-y-3 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/40 p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-fg-primary">
                      {pick("After work", "কাজের পরে")} ({afterPhotos.length})
                    </span>
                    {!isCompleted ? (
                      <div className="flex gap-1.5">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => afterInputRef.current?.click()}
                        >
                          {pick("Add", "যোগ")}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleAddSamplePhoto("after")}
                          aria-label="Add sample after photo"
                        >
                          <ImageIcon size={15} aria-hidden={true} />
                        </Button>
                      </div>
                    ) : null}
                  </div>

                  {afterPhotos.length === 0 ? (
                    <p className="py-4 text-center text-xs text-fg-muted">
                      {pick("No after photo added yet.", "এখনো ছবি যোগ করা হয়নি।")}
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {afterPhotos.map((photo) => (
                        <div
                          key={photo.id}
                          className="overflow-hidden rounded-[var(--radius-sm)] border border-border-subtle bg-surface"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={photo.previewUrl}
                            alt={`After work: ${photo.name}`}
                            className="aspect-[4/3] w-full object-cover"
                          />
                          <div className="flex items-center justify-between px-2.5 py-1.5 text-[11px]">
                            <span className="truncate text-fg-secondary">
                              {photo.name}
                            </span>
                            {!isCompleted ? (
                              <button
                                type="button"
                                aria-label={`Remove ${photo.name}`}
                                onClick={() => removeJobPhoto(job.id, photo.id)}
                                className="cursor-pointer text-fg-muted hover:text-danger-fg"
                              >
                                <Trash size={13} aria-hidden={true} />
                              </button>
                            ) : null}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Additional Cost Quotation + Issue Log */}
        <div className="space-y-6 lg:col-span-5">
          <Card>
            <CardHeader className="border-b border-border-subtle pb-3.5">
              <CardTitle>
                {pick(
                  "Estimate & additional quotation",
                  "আনুমানিক খরচ ও অতিরিক্ত কোটেশন",
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
              <dl className="space-y-2 text-xs">
                <div className="flex justify-between gap-3">
                  <dt className="text-fg-muted">
                    {pick("Base labor estimate", "মূল শ্রমমূল্য")}
                  </dt>
                  <dd className="font-mono font-medium tabular-nums text-fg-primary">
                    {job.settledLaborBDT !== undefined
                      ? formatBDT(job.settledLaborBDT)
                      : formatBDTRange(
                          job.baseEstimateMinBDT,
                          job.baseEstimateMaxBDT,
                        )}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-fg-muted">
                    {pick("Added parts / extra scope", "অতিরিক্ত পার্টস বা কাজ")}
                  </dt>
                  <dd className="font-mono font-medium tabular-nums text-fg-primary">
                    {formatBDT(additionalTotalBDT)}
                  </dd>
                </div>
              </dl>

              {job.additionalQuotes.length > 0 ? (
                <ul className="divide-y divide-border-subtle rounded-[var(--radius-md)] border border-border-subtle bg-subtle/40">
                  {job.additionalQuotes.map((q) => (
                    <li
                      key={q.id}
                      className="flex items-start justify-between gap-3 p-3 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-fg-primary">
                          {q.label} ×{q.quantity}
                        </p>
                        <p className="mt-0.5 text-fg-muted">{q.reason}</p>
                        <span className="mt-1 inline-block text-[11px] font-medium text-brand-ink">
                          {q.approvalStatus === "approved-on-site"
                            ? pick("Approved on site", "অন-সাইট অনুমোদিত")
                            : pick(
                                "Pending customer approval",
                                "গ্রাহকের সম্মতি বাকি",
                              )}
                        </span>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="font-mono font-semibold tabular-nums text-fg-primary">
                          {formatBDT(q.unitPriceBDT * q.quantity)}
                        </span>
                        {!isCompleted ? (
                          <button
                            type="button"
                            aria-label={`Remove ${q.label}`}
                            onClick={() => removeQuoteItem(job.id, q.id)}
                            className="cursor-pointer text-fg-muted hover:text-danger-fg"
                          >
                            <Trash size={14} aria-hidden={true} />
                          </button>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ul>
              ) : null}

              {!isCompleted ? (
                <form
                  onSubmit={handleAddQuote}
                  noValidate
                  className="space-y-3 border-t border-border-subtle pt-4"
                >
                  <p className="text-xs font-semibold text-fg-primary">
                    {pick(
                      "Submit additional cost quotation",
                      "অতিরিক্ত খরচের কোটেশন যোগ করুন",
                    )}
                  </p>
                  <Input
                    label={pick("Part / extra work item", "পার্টস বা অতিরিক্ত কাজ")}
                    placeholder={pick(
                      "e.g., 45µF outdoor run capacitor",
                      "যেমন: ৪৫µF আউটডোর ক্যাপাসিটর",
                    )}
                    value={quoteLabel}
                    onChange={(e) => {
                      setQuoteLabel(e.target.value);
                      if (quoteError) setQuoteError(undefined);
                    }}
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <Input
                      label={pick("Qty", "সংখ্যা")}
                      type="number"
                      min={1}
                      max={10}
                      value={quoteQty}
                      onChange={(e) => setQuoteQty(e.target.value)}
                    />
                    <Input
                      label={pick("Unit price (BDT)", "একক মূল্য (৳)")}
                      type="number"
                      min={50}
                      placeholder="650"
                      value={quotePrice}
                      onChange={(e) => setQuotePrice(e.target.value)}
                    />
                  </div>
                  <Input
                    label={pick(
                      "Reason for homeowner",
                      "গ্রাহকের জন্য সংক্ষিপ্ত কারণ",
                    )}
                    placeholder={pick(
                      "e.g., Tested weak on clamp meter",
                      "যেমন: মিটারে দুর্বল রিডিং পাওয়া গেছে",
                    )}
                    value={quoteReason}
                    onChange={(e) => setQuoteReason(e.target.value)}
                  />
                  {quoteError ? (
                    <p role="alert" className="text-xs text-danger-fg">
                      {quoteError}
                    </p>
                  ) : null}
                  <Button
                    type="submit"
                    variant="outline"
                    size="lg"
                    className="h-11 w-full"
                    leftIcon={<Plus size={15} aria-hidden={true} />}
                  >
                    {pick("Add quotation item", "কোটেশন যোগ করুন")}
                  </Button>
                </form>
              ) : null}

              <div className="flex items-start gap-2 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/60 p-3 text-[11px] leading-relaxed text-fg-secondary">
                <ShieldCheck
                  size={15}
                  className="mt-0.5 shrink-0 text-brand"
                  aria-hidden={true}
                />
                <span>
                  {pick(
                    "Always explain extra parts or labor to the homeowner and confirm before fitting replacement parts.",
                    "যেকোনো অতিরিক্ত পার্টস বা কাজের খরচ আগে গ্রাহককে স্পষ্টভাবে জানিয়ে সম্মতি নিন।",
                  )}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Logged Field Issues */}
          {job.issueReports.length > 0 ? (
            <Card variant="subtle" className="space-y-2.5 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-fg-primary">
                <Clock
                  size={14}
                  className="text-warning-fg"
                  aria-hidden={true}
                />
                <span>
                  {pick("Reported issues", "রিপোর্টকৃত সমস্যা")} (
                  {job.issueReports.length})
                </span>
              </div>
              {job.issueReports.map((rep) => (
                <div
                  key={rep.id}
                  className="rounded-[var(--radius-sm)] border border-border-subtle bg-surface p-3 text-xs"
                >
                  <p className="font-medium text-fg-primary">{rep.category}</p>
                  <p className="mt-0.5 text-fg-secondary">{rep.note}</p>
                  <p className="mt-1 text-[11px] text-fg-muted">
                    {rep.timestamp}
                  </p>
                </div>
              ))}
            </Card>
          ) : null}
        </div>
      </div>

      {/* Decline Dialog (for assigned jobs) */}
      <DeclineRequestDialog
        job={declineOpen ? job : null}
        onOpenChange={setDeclineOpen}
        onDeclined={() => router.push("/provider/requests")}
      />

      {/* Issue Reporting Dialog */}
      <Dialog open={issueOpen} onOpenChange={setIssueOpen}>
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>
              {pick(
                "Report field issue to Sylhet desk",
                "সিলেট ডেস্কে সমস্যা জানান",
              )}
            </DialogTitle>
            <DialogDescription>
              {pick(
                `Log an access delay, missing part, or safety issue for ${job.bookingRef}.`,
                `${job.bookingRef}-এর জন্য বিলম্ব, পার্টস বা নিরাপত্তা সংক্রান্ত তথ্য লিখুন।`,
              )}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleReportSubmit} noValidate>
            <DialogBody className="space-y-4">
              <Select
                label={pick("Issue category", "সমস্যার ধরন")}
                value={issueCategory}
                onValueChange={setIssueCategory}
                options={[
                  {
                    value: "Customer unreachable",
                    label: pick(
                      "Customer not responding at gate",
                      "গেটে গ্রাহকের সাড়া পাওয়া যাচ্ছে না",
                    ),
                  },
                  {
                    value: "Additional scope / spare part",
                    label: pick(
                      "Scope larger than initial description",
                      "প্রাথমিক বিবরণের চেয়ে কাজ বেশি",
                    ),
                  },
                  {
                    value: "Traffic / weather delay",
                    label: pick(
                      "Sylhet traffic or rain arrival delay",
                      "যানজট বা বৃষ্টির কারণে বিলম্ব",
                    ),
                  },
                  {
                    value: "Site safety concern",
                    label: pick(
                      "Site safety or electrical hazard",
                      "নিরাপত্তা বা বৈদ্যুতিক ঝুঁকি",
                    ),
                  },
                ]}
              />
              <Textarea
                label={pick("Details for coordination", "বিস্তারিত বিবরণ")}
                rows={3}
                required
                placeholder={pick(
                  "Describe what Sylhet coordination needs to know...",
                  "সিলেট সমন্বয় ডেস্ককে কী জানাতে চান তা লিখুন...",
                )}
                value={issueNote}
                error={issueError}
                onChange={(e) => {
                  setIssueNote(e.target.value);
                  if (issueError) setIssueError(undefined);
                }}
              />
            </DialogBody>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">{pick("Cancel", "বাতিল")}</Button>
              </DialogClose>
              <Button type="submit">
                {pick("Send report (demo)", "রিপোর্ট পাঠান (ডেমো)")}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
