"use client";

import * as React from "react";
import {
  CheckCircle2,
  Clock,
  DollarSign,
  Inbox,
  MapPin,
  Play,
  Star,
  XCircle,
} from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { useDemoMarketplace } from "@/components/demo/demo-marketplace-provider";
import { useLanguage } from "@/components/i18n/language-provider";
import {
  Button,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Textarea,
  useToast,
} from "@/components/ui";
import { cn } from "@/lib/cn";
import {
  formatScheduledDateLabel,
  getStatusLabel,
} from "@/lib/demo-bookings";
import {
  DEMO_PROVIDER_PRIMARY_ID,
  isBookingMatchingProvider,
  type DemoMarketplaceBooking,
  type DemoProviderAvailability,
} from "@/lib/demo-marketplace";
import { formatBDT, formatLocalizedNumber } from "@/lib/format";

export function DemoProviderLivePanel() {
  const { user } = useAuth();
  const { mode, locale, pick } = useLanguage();
  const { toast } = useToast();
  const {
    state,
    hydrated,
    providerAcceptJob,
    providerDeclineJob,
    providerSubmitQuote,
    providerStartJob,
    providerCompleteJob,
    setProviderAvailability,
  } = useDemoMarketplace();

  const activeProviderId =
    state.providers.find((p) => p.id === user?.id)?.id ??
    DEMO_PROVIDER_PRIMARY_ID;
  const provider =
    state.providers.find((p) => p.id === activeProviderId) ??
    state.providers[0];

  const [quoteTarget, setQuoteTarget] =
    React.useState<DemoMarketplaceBooking | null>(null);
  const [quoteAmount, setQuoteAmount] = React.useState("1500");
  const [quoteNote, setQuoteNote] = React.useState("");

  const matchingRequests = React.useMemo(
    () =>
      provider
        ? state.bookings.filter(
            (b) =>
              (b.status === "Requested" || b.status === "Quote Requested") &&
              !b.providerId &&
              isBookingMatchingProvider(b, provider),
          )
        : [],
    [state.bookings, provider],
  );

  const myJobs = React.useMemo(
    () =>
      provider
        ? state.bookings.filter((b) => b.providerId === provider.id)
        : [],
    [state.bookings, provider],
  );

  const myEarnings = React.useMemo(
    () =>
      provider
        ? state.earnings.filter((e) => e.providerId === provider.id)
        : [],
    [state.earnings, provider],
  );

  const myReviews = React.useMemo(
    () =>
      provider
        ? state.reviews.filter((r) => r.providerId === provider.id)
        : [],
    [state.reviews, provider],
  );

  const totalNetEarnings = myEarnings.reduce((sum, e) => sum + e.netBDT, 0);
  const totalGrossEarnings = myEarnings.reduce((sum, e) => sum + e.grossBDT, 0);
  const avgRating =
    myReviews.length > 0
      ? (
          myReviews.reduce((sum, r) => sum + r.rating, 0) / myReviews.length
        ).toFixed(1)
      : "—";

  const activeJobs = myJobs.filter(
    (b) => b.status === "Confirmed" || b.status === "In Progress",
  );
  const completedJobs = myJobs.filter((b) => b.status === "Completed");

  const runToastAction = (
    res: { ok: boolean; error?: string },
    okTitle: string,
  ) => {
    toast({
      title: res.ok ? okTitle : (res.error ?? "Action blocked"),
      variant: res.ok ? "success" : "error",
    });
  };

  const handleSendQuote = () => {
    if (!quoteTarget || !provider) return;
    const res = providerSubmitQuote(
      quoteTarget.id,
      provider.id,
      Number(quoteAmount),
      quoteNote,
    );
    runToastAction(res, pick("Demo quote sent to customer", "গ্রাহকের কাছে ডেমো কোটেশন পাঠানো হয়েছে"));
    if (res.ok) {
      setQuoteTarget(null);
      setQuoteNote("");
    }
  };

  if (!hydrated || !provider) return null;

  return (
    <section
      aria-label={pick("Live provider job workflow", "লাইভ সেবাদাতা কাজের তালিকা")}
      className="space-y-5 rounded-[16px] border border-emerald-200 bg-surface p-5 shadow-[var(--shadow-xs)] dark:border-emerald-800/50"
    >
      {/* Header + Availability Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            {pick("Live Shared Job Queue", "লাইভ শেয়ার্ড কাজের তালিকা")} ·{" "}
            {provider.approvalStatus.toUpperCase()}
          </p>
          <h2 className="mt-0.5 text-lg font-semibold text-fg-primary">
            {provider.fullName} — {mode === "bn" ? provider.professionBn : provider.profession}
          </h2>
        </div>

        <div className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-canvas p-1">
          {(["available", "busy", "offline"] as DemoProviderAvailability[]).map(
            (st) => {
              const active = provider.availability === st;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => setProviderAvailability(provider.id, st)}
                  className={cn(
                    "cursor-pointer rounded-full px-3 py-1 text-xs font-semibold capitalize transition-colors",
                    active
                      ? st === "available"
                        ? "bg-emerald-700 text-white"
                        : st === "busy"
                          ? "bg-amber-600 text-white"
                          : "bg-slate-600 text-white"
                      : "text-fg-secondary hover:bg-subtle",
                  )}
                >
                  {mode === "bn"
                    ? st === "available"
                      ? "উপলব্ধ"
                      : st === "busy"
                        ? "ব্যস্ত"
                        : "অফলাইন"
                    : st}
                </button>
              );
            },
          )}
        </div>
      </div>

      {/* Dynamic Overview Metrics */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {[
          { label: pick("New Requests", "নতুন অনুরোধ"), value: formatLocalizedNumber(matchingRequests.length, locale), icon: Inbox },
          { label: pick("Active Jobs", "চলমান কাজ"), value: formatLocalizedNumber(activeJobs.length, locale), icon: Clock },
          { label: pick("Completed", "সম্পন্ন কাজ"), value: formatLocalizedNumber(completedJobs.length, locale), icon: CheckCircle2 },
          { label: pick(`Net Earnings (${state.commissionPct}% sample fee)`, `নিট আয় (${formatLocalizedNumber(state.commissionPct, "bn")}% নমুনা ফি)`), value: formatBDT(totalNetEarnings, locale), icon: DollarSign },
          { label: pick("Demo Rating", "ডেমো রেটিং"), value: `${avgRating} (${formatLocalizedNumber(myReviews.length, locale)})`, icon: Star },
        ].map((m) => {
          const Icon = m.icon;
          return (
            <div key={m.label} className="rounded-[12px] border border-border-subtle bg-canvas p-3">
              <div className="flex items-center justify-between gap-1 text-[11px] font-medium text-fg-muted">
                <span className="truncate">{m.label}</span>
                <Icon className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              </div>
              <p className="mt-1 font-mono text-lg font-bold text-fg-primary sm:text-xl">
                {m.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* New Matching Requests */}
      <div className="space-y-2.5">
        <h3 className="text-sm font-semibold text-fg-primary">
          {pick("Matching Job Requests", "নতুন মিল থাকা কাজের অনুরোধ")} ({matchingRequests.length})
        </h3>
        {matchingRequests.length === 0 ? (
          <p className="rounded-[11px] border border-dashed border-border-default bg-canvas px-4 py-5 text-center text-xs text-fg-muted">
            {pick(
              "No open matching requests right now. Create a booking for AC or Electrical in Zindabazar/Ambarkhana to test live sync!",
              "এই মুহূর্তে নতুন কোনো মিল থাকা অনুরোধ নেই।",
            )}
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {matchingRequests.map((b) => (
              <div key={b.id} className="rounded-[12px] border border-border-subtle bg-canvas p-4 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">{b.id}</span>
                    <h4 className="text-sm font-semibold text-fg-primary">
                      {mode === "bn" ? b.serviceTitleBn : b.serviceTitleEn}
                    </h4>
                  </div>
                  <span className="text-xs font-semibold text-fg-primary">
                    {b.isQuoteOnly || b.estimatedMinBDT === null
                      ? pick("Quote Job", "কোটেশন কাজ")
                      : formatBDT(b.estimatedMinBDT, locale)}
                  </span>
                </div>
                <p className="flex flex-wrap items-center gap-x-2 text-xs text-fg-secondary">
                  <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" /> {mode === "bn" ? b.areaNameBn : b.areaNameEn}</span>
                  <span>·</span>
                  <span>{formatScheduledDateLabel(b.scheduledDate, locale)}</span>
                  <span>·</span>
                  <span>{mode === "bn" ? b.slotLabelBn : b.slotLabelEn}</span>
                </p>
                {b.notes ? <p className="text-xs text-fg-muted line-clamp-2">{b.notes}</p> : null}
                <div className="flex flex-wrap gap-2 pt-1">
                  {b.isQuoteOnly ? (
                    <Button size="sm" onClick={() => { setQuoteTarget(b); setQuoteAmount("1500"); }}>
                      {pick("Submit Demo Quote", "কোটেশন পাঠান")}
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      className="bg-emerald-700 hover:bg-emerald-800 text-white"
                      onClick={() =>
                        runToastAction(
                          providerAcceptJob(b.id, provider.id),
                          pick("Job accepted — customer notified!", "কাজ গৃহীত হয়েছে!"),
                        )
                      }
                    >
                      {pick("Accept Job", "কাজ গ্রহণ")}
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      runToastAction(
                        providerDeclineJob(b.id, provider.id),
                        pick("Declined (kept open for other providers)", "প্রত্যাখ্যাত (অন্যদের জন্য খোলা থাকবে)"),
                      )
                    }
                    leftIcon={<XCircle className="h-3.5 w-3.5" />}
                  >
                    {pick("Decline", "প্রত্যাখ্যান")}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Active Assigned Jobs Lifecycle */}
      <div className="space-y-2.5">
        <h3 className="text-sm font-semibold text-fg-primary">
          {pick("My Active Jobs", "আমার চলমান কাজ")} ({activeJobs.length})
        </h3>
        <div className="divide-y divide-border-subtle rounded-[12px] border border-border-subtle bg-canvas">
          {activeJobs.length === 0 ? (
            <p className="px-4 py-5 text-center text-xs text-fg-muted">
              {pick("No active jobs assigned.", "কোনো চলমান কাজ নেই।")}
            </p>
          ) : (
            activeJobs.map((b) => (
              <div key={b.id} className="flex flex-wrap items-center justify-between gap-3 p-3.5 text-xs">
                <div>
                  <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">{b.id}</span>{" "}
                  <span className="rounded-full bg-pastel-blue/60 px-2 py-0.5 text-[10.5px] font-semibold text-brand-button">
                    {getStatusLabel(b.status, locale)}
                  </span>
                  <p className="mt-1 text-sm font-semibold text-fg-primary">
                    {mode === "bn" ? b.serviceTitleBn : b.serviceTitleEn}
                  </p>
                  <p className="text-fg-muted">
                    {b.customerName} · {mode === "bn" ? b.areaNameBn : b.areaNameEn} ·{" "}
                    {formatScheduledDateLabel(b.scheduledDate, locale)} ({mode === "bn" ? b.slotLabelBn : b.slotLabelEn})
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {b.status === "Confirmed" ? (
                    <Button
                      size="sm"
                      leftIcon={<Play className="h-3.5 w-3.5" />}
                      onClick={() =>
                        runToastAction(
                          providerStartJob(b.id, provider.id),
                          pick("Job started — customer notified!", "কাজ শুরু হয়েছে!"),
                        )
                      }
                    >
                      {pick("Start Job", "কাজ শুরু")}
                    </Button>
                  ) : null}
                  {b.status === "In Progress" ? (
                    <Button
                      size="sm"
                      className="bg-emerald-700 hover:bg-emerald-800 text-white"
                      leftIcon={<CheckCircle2 className="h-3.5 w-3.5" />}
                      onClick={() =>
                        runToastAction(
                          providerCompleteJob(b.id, provider.id),
                          pick("Job completed — earning recorded once!", "কাজ সম্পন্ন — আয় যুক্ত হয়েছে!"),
                        )
                      }
                    >
                      {pick("Complete Job", "সম্পন্ন করুন")}
                    </Button>
                  ) : null}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Quote Submission Dialog */}
      <Dialog open={quoteTarget !== null} onOpenChange={(o) => !o && setQuoteTarget(null)}>
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>{pick("Submit Demo Quote", "ডেমো কোটেশন পাঠান")}</DialogTitle>
            <DialogDescription>
              {quoteTarget ? `${quoteTarget.id} · ${quoteTarget.serviceTitleEn}` : ""}
            </DialogDescription>
          </DialogHeader>
          <DialogBody className="space-y-3">
            <Input
              label={pick("Estimated labour quote (BDT)", "আনুমানিক মজুরি (টাকা)")}
              type="number"
              value={quoteAmount}
              onChange={(e) => setQuoteAmount(e.target.value)}
              min={100}
            />
            <Textarea
              label={pick("Scope note", "কাজের বিবরণ")}
              value={quoteNote}
              onChange={(e) => setQuoteNote(e.target.value)}
              rows={2}
              placeholder={pick("Materials excluded, confirmed before work...", "উপকরণ আলাদা...")}
            />
          </DialogBody>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">{pick("Cancel", "বাতিল")}</Button>
            </DialogClose>
            <Button onClick={handleSendQuote}>{pick("Send Quote", "কোটেশন পাঠান")}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <p className="text-[11px] text-fg-muted">
        {pick(
          `Gross completed value: ${formatBDT(totalGrossEarnings, locale)} · Non-financial demo earnings (idempotent — recorded once per completed job).`,
          `মোট সম্পন্ন কাজের মূল্য: ${formatBDT(totalGrossEarnings, "bn")} · ডেমো আয় (প্রতি সম্পন্ন কাজে একবার যুক্ত হয়)।`,
        )}
      </p>
    </section>
  );
}
