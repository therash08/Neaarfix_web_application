"use client";

import * as React from "react";
import {
  CheckCircle2,
  RefreshCw,
  ShieldCheck,
  UserCheck,
  XCircle,
} from "lucide-react";
import { useDemoMarketplace } from "@/components/demo/demo-marketplace-provider";
import { useLanguage } from "@/components/i18n/language-provider";
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  useToast,
} from "@/components/ui";
import { getStatusLabel } from "@/lib/demo-bookings";
import { formatBDT, formatLocalizedNumber } from "@/lib/format";

export function DemoAdminLivePanel() {
  const { mode, locale, pick } = useLanguage();
  const { toast } = useToast();
  const {
    state,
    hydrated,
    adminReviewProvider,
    adminAssignProvider,
    adminToggleCustomerStatus,
    setCommissionPct,
    resetDemoData,
  } = useDemoMarketplace();

  const [rejectReason, setRejectReason] = React.useState<Record<string, string>>({});
  const [showResetConfirm, setShowResetConfirm] = React.useState(false);

  const stats = React.useMemo(() => {
    const activeBookings = state.bookings.filter(
      (b) =>
        b.status === "Requested" ||
        b.status === "Quote Requested" ||
        b.status === "Confirmed" ||
        b.status === "In Progress",
    ).length;
    const completedBookings = state.bookings.filter((b) => b.status === "Completed").length;
    const cancelledBookings = state.bookings.filter((b) => b.status === "Cancelled").length;
    const pendingApps = state.providers.filter((p) => p.approvalStatus === "pending").length;
    const grossBookingValue = state.earnings.reduce((s, e) => s + e.grossBDT, 0);
    const sampleCommission = state.earnings.reduce((s, e) => s + e.commissionBDT, 0);
    const providerEarnings = state.earnings.reduce((s, e) => s + e.netBDT, 0);
    return {
      customers: state.customers.length,
      providers: state.providers.length,
      pendingApps,
      totalBookings: state.bookings.length,
      activeBookings,
      completedBookings,
      cancelledBookings,
      grossBookingValue,
      sampleCommission,
      providerEarnings,
    };
  }, [state]);

  const statusCounts = React.useMemo(() => {
    const map: Record<string, number> = {
      Requested: 0,
      "Quote Requested": 0,
      Confirmed: 0,
      "In Progress": 0,
      Completed: 0,
      Cancelled: 0,
    };
    for (const b of state.bookings) {
      map[b.status] = (map[b.status] ?? 0) + 1;
    }
    return Object.entries(map);
  }, [state.bookings]);

  const areaCounts = React.useMemo(() => {
    const map = new Map<string, { label: string; count: number }>();
    for (const b of state.bookings) {
      const label = mode === "bn" ? b.areaNameBn : b.areaNameEn;
      const prev = map.get(b.areaId);
      map.set(b.areaId, { label, count: (prev?.count ?? 0) + 1 });
    }
    return Array.from(map.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [state.bookings, mode]);

  const pendingProviders = state.providers.filter((p) => p.approvalStatus === "pending");
  const approvedProviders = state.providers.filter((p) => p.approvalStatus === "approved");
  const unassignedBookings = state.bookings.filter(
    (b) => !b.providerId && b.status === "Requested",
  );

  if (!hydrated) return null;

  const maxStatus = Math.max(...statusCounts.map(([, c]) => c), 1);
  const maxArea = Math.max(...areaCounts.map((a) => a.count), 1);

  return (
    <section
      aria-label={pick("Live shared admin operations", "লাইভ অ্যাডমিন অপারেশনস")}
      className="space-y-6 rounded-[16px] border border-indigo-200 bg-surface p-5 shadow-[var(--shadow-xs)] dark:border-indigo-800/50"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
        <div>
          <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
            <ShieldCheck className="h-3.5 w-3.5" />
            {pick("Live Shared Marketplace Data · Sample Analytics", "লাইভ শেয়ার্ড ডেটা · নমুনা অ্যানালিটিক্স")}
          </p>
          <h2 className="mt-0.5 text-lg font-semibold text-fg-primary">
            {pick("Operations Control Overview", "অপারেশনস কন্ট্রোল ওভারভিউ")}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-fg-muted">{pick("Sample fee %:", "নমুনা ফি %:")}</span>
            <Input
              type="number"
              min={0}
              max={40}
              value={String(state.commissionPct)}
              onChange={(e) => setCommissionPct(Number(e.target.value))}
              className="h-8 w-16 text-center text-xs"
              aria-label="Sample commission percentage"
            />
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setShowResetConfirm(true)}
            leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
          >
            {pick("Reset Demo Data", "ডেমো ডেটা রিসেট")}
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: pick("Demo Customers", "ডেমো গ্রাহক"), val: formatLocalizedNumber(stats.customers, locale) },
          { label: pick("Demo Providers", "ডেমো সেবাদাতা"), val: formatLocalizedNumber(stats.providers, locale) },
          { label: pick("Pending Applications", "অপেক্ষমাণ আবেদন"), val: formatLocalizedNumber(stats.pendingApps, locale) },
          { label: pick("Total Bookings", "মোট বুকিং"), val: formatLocalizedNumber(stats.totalBookings, locale) },
          { label: pick("Active / Completed / Cancelled", "চলমান / সম্পন্ন / বাতিল"), val: `${stats.activeBookings} / ${stats.completedBookings} / ${stats.cancelledBookings}` },
          { label: pick("Gross Booking Value", "মোট বুকিং মূল্য"), val: formatBDT(stats.grossBookingValue, locale) },
          { label: pick("Sample Commission", "নমুনা কমিশন"), val: formatBDT(stats.sampleCommission, locale) },
          { label: pick("Provider Earnings", "সেবাদাতার আয়"), val: formatBDT(stats.providerEarnings, locale) },
        ].map((m) => (
          <div key={m.label} className="rounded-[12px] border border-border-subtle bg-canvas p-3">
            <p className="text-[11px] font-medium text-fg-muted">{m.label}</p>
            <p className="mt-1 font-mono text-lg font-bold text-fg-primary sm:text-xl">
              {m.val}
            </p>
          </div>
        ))}
      </div>

      {/* Dynamic Charts Computed Straight From Shared Bookings */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-[12px] border border-border-subtle bg-canvas p-4">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-fg-muted">
            {pick("Booking Status Distribution", "বুকিং অবস্থার বিন্যাস")}
          </h3>
          <div className="mt-3 space-y-2">
            {statusCounts.map(([st, count]) => (
              <div key={st} className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-fg-primary">{getStatusLabel(st as Parameters<typeof getStatusLabel>[0], locale)}</span>
                  <span className="font-mono font-semibold text-fg-secondary">
                    {formatLocalizedNumber(count, locale)}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-subtle">
                  <div
                    className="h-full rounded-full bg-indigo-600 transition-all duration-300 dark:bg-indigo-400"
                    style={{ width: `${Math.round((count / maxStatus) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[12px] border border-border-subtle bg-canvas p-4">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-fg-muted">
            {pick("Top Sylhet Areas by Bookings", "সিলেটের শীর্ষ এলাকা")}
          </h3>
          <div className="mt-3 space-y-2">
            {areaCounts.map((a) => (
              <div key={a.label} className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-fg-primary">{a.label}</span>
                  <span className="font-mono font-semibold text-fg-secondary">
                    {formatLocalizedNumber(a.count, locale)}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-subtle">
                  <div
                    className="h-full rounded-full bg-brand-button transition-all duration-300 dark:bg-brand"
                    style={{ width: `${Math.round((a.count / maxArea) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pending Provider Application Review */}
      <div className="space-y-2.5">
        <h3 className="flex items-center gap-1.5 text-sm font-semibold text-fg-primary">
          <UserCheck className="h-4 w-4 text-indigo-600" />
          {pick("Pending Provider Applications", "অপেক্ষমাণ সেবাদাতার আবেদন")} ({pendingProviders.length})
        </h3>
        {pendingProviders.length === 0 ? (
          <p className="rounded-[11px] border border-dashed border-border-default bg-canvas px-4 py-4 text-center text-xs text-fg-muted">
            {pick("All provider applications have been reviewed.", "সব আবেদন পর্যালোচিত হয়েছে।")}
          </p>
        ) : (
          <div className="divide-y divide-border-subtle rounded-[12px] border border-border-subtle bg-canvas">
            {pendingProviders.map((p) => (
              <div key={p.id} className="flex flex-col gap-3 p-3.5 text-xs sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-fg-primary">{p.fullName}</p>
                  <p className="text-fg-secondary">
                    {mode === "bn" ? p.professionBn : p.profession} · {p.serviceCategories.join(", ")}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    placeholder={pick("Reject reason...", "প্রত্যাখ্যানের কারণ...")}
                    value={rejectReason[p.id] ?? ""}
                    onChange={(e) =>
                      setRejectReason((prev) => ({ ...prev, [p.id]: e.target.value }))
                    }
                    className="h-8 w-40 rounded-[7px] border border-border-default bg-surface px-2 text-xs"
                  />
                  <Button
                    size="sm"
                    className="bg-emerald-700 hover:bg-emerald-800 text-white"
                    leftIcon={<CheckCircle2 className="h-3.5 w-3.5" />}
                    onClick={() => {
                      const res = adminReviewProvider(p.id, "approved");
                      toast({
                        title: res.ok
                          ? pick(`${p.fullName} approved`, `${p.fullName} অনুমোদিত`)
                          : (res.error ?? "Error"),
                        variant: res.ok ? "success" : "error",
                      });
                    }}
                  >
                    {pick("Approve", "অনুমোদন")}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    leftIcon={<XCircle className="h-3.5 w-3.5" />}
                    onClick={() => {
                      const res = adminReviewProvider(
                        p.id,
                        "rejected",
                        rejectReason[p.id] || "Needs additional details",
                      );
                      toast({
                        title: res.ok
                          ? pick(`${p.fullName} rejected`, `${p.fullName} প্রত্যাখ্যাত`)
                          : (res.error ?? "Error"),
                        variant: res.ok ? "info" : "error",
                      });
                    }}
                  >
                    {pick("Reject", "প্রত্যাখ্যান")}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Unassigned Booking Quick Dispatch */}
      {unassignedBookings.length > 0 ? (
        <div className="space-y-2.5">
          <h3 className="text-sm font-semibold text-fg-primary">
            {pick("Assign Open Bookings", "খোলা বুকিং নির্ধারণ")} ({unassignedBookings.length})
          </h3>
          <div className="divide-y divide-border-subtle rounded-[12px] border border-border-subtle bg-canvas">
            {unassignedBookings.slice(0, 5).map((b) => (
              <div key={b.id} className="flex flex-wrap items-center justify-between gap-3 p-3 text-xs">
                <div>
                  <span className="font-mono font-bold text-indigo-700 dark:text-indigo-400">{b.id}</span>{" "}
                  <span className="font-semibold text-fg-primary">
                    {mode === "bn" ? b.serviceTitleBn : b.serviceTitleEn}
                  </span>
                  <p className="text-fg-muted">
                    {b.customerName} · {mode === "bn" ? b.areaNameBn : b.areaNameEn}
                  </p>
                </div>
                <select
                  aria-label={`Assign provider for ${b.id}`}
                  defaultValue=""
                  onChange={(e) => {
                    if (!e.target.value) return;
                    const res = adminAssignProvider(b.id, e.target.value);
                    toast({
                      title: res.ok
                        ? pick("Provider assigned", "সেবাদাতা নির্ধারিত")
                        : (res.error ?? "Conflict"),
                      variant: res.ok ? "success" : "error",
                    });
                    e.target.value = "";
                  }}
                  className="h-9 rounded-[8px] border border-border-default bg-surface px-2.5 text-xs text-fg-primary"
                >
                  <option value="">{pick("Assign provider...", "সেবাদাতা নির্বাচন...")}</option>
                  {approvedProviders.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.fullName} ({p.availability})
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {/* Compact Customer Status List */}
      <div className="space-y-2.5">
        <h3 className="text-sm font-semibold text-fg-primary">
          {pick("Recent Demo Customers", "ডেমো গ্রাহক তালিকা")} ({state.customers.length})
        </h3>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {state.customers.slice(0, 6).map((c) => (
            <div key={c.id} className="flex items-center justify-between gap-2 rounded-[10px] border border-border-subtle bg-canvas p-2.5 text-xs">
              <div className="min-w-0">
                <p className="truncate font-semibold text-fg-primary">{c.fullName}</p>
                <p className="truncate text-[11px] text-fg-muted">{c.email}</p>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  const res = adminToggleCustomerStatus(c.id);
                  if (res.ok) {
                    toast({
                      title: pick("Customer status updated", "অবস্থা আপডেট হয়েছে"),
                      variant: "info",
                    });
                  }
                }}
              >
                {c.status === "active"
                  ? pick("Suspend", "স্থগিত")
                  : pick("Activate", "সক্রিয়")}
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Reset Demo Data Confirmation Dialog */}
      <Dialog open={showResetConfirm} onOpenChange={setShowResetConfirm}>
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>{pick("Reset NearFix Demo Data?", "ডেমো ডেটা রিসেট করবেন?")}</DialogTitle>
            <DialogDescription>
              {pick(
                "This resets ONLY NearFix local demo keys (bookings, earnings, reviews, approvals, overrides) back to the clean 12-customer / 8-provider seed.",
                "এটি শুধুমাত্র NearFix-এর লোকাল ডেমো ডেটা পুনরায় প্রাথমিক অবস্থায় ফিরিয়ে আনবে।",
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">{pick("Cancel", "বাতিল")}</Button>
            </DialogClose>
            <Button
              variant="destructive"
              onClick={() => {
                resetDemoData();
                setShowResetConfirm(false);
                toast({
                  title: pick("Demo data reset cleanly", "ডেমো ডেটা রিসেট হয়েছে"),
                  variant: "success",
                });
              }}
            >
              {pick("Yes, Reset Demo Data", "হ্যাঁ, রিসেট করুন")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
