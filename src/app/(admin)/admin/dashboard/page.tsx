"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Info,
  Lifebuoy,
  ShieldCheck,
  UserCheck,
  WarningOctagon,
} from "@phosphor-icons/react";
import { Badge, LinkButton } from "@/components/ui";
import { useAdminPortal } from "@/components/admin/admin-portal-context";
import { DemoAdminLivePanel } from "@/components/demo/demo-admin-live-panel";
import {
  CategoryDemandChart,
  WeeklyBookingsChart,
} from "@/components/admin/admin-charts";
import { formatBDT } from "@/lib/format";

export default function AdminDashboardPage() {
  const {
    bookings,
    customers,
    technicians,
    verifications,
    services,
    areas,
    payments,
    commissionRules,
    complaints,
    disputes,
    auditLogs,
    unassignedCount,
    pendingVerificationCount,
    openComplaintCount,
    openDisputeCount,
    unreadAdminNotificationCount,
  } = useAdminPortal();

  const settledDemoVolume = React.useMemo(
    () =>
      payments
        .filter((p) => p.status === "settled")
        .reduce((sum, p) => sum + p.amountBDT - p.refundedBDT, 0),
    [payments],
  );

  const onDutyVerifiedCount = React.useMemo(
    () =>
      technicians.filter(
        (t) => t.verificationStatus === "verified" && t.onDuty,
      ).length,
    [technicians],
  );

  const activeAreasCount = React.useMemo(
    () => areas.filter((a) => a.status === "active").length,
    [areas],
  );

  const activeServicesCount = React.useMemo(
    () => services.filter((s) => s.active).length,
    [services],
  );

  const unassignedBookings = React.useMemo(
    () =>
      bookings.filter((b) => b.status === "requested" && !b.assignedTechnicianId),
    [bookings],
  );

  const pendingVerifications = React.useMemo(
    () =>
      verifications.filter(
        (v) => v.status === "pending" || v.status === "clarification-requested",
      ),
    [verifications],
  );

  const openSupportItems = React.useMemo(() => {
    const compItems = complaints
      .filter((c) => c.status !== "resolved")
      .map((c) => ({
        id: c.id,
        kind: "Complaint" as const,
        subject: c.subject,
        meta: `${c.customerName} · ${c.areaName}`,
        href: "/admin/complaints",
      }));
    const dispItems = disputes
      .filter((d) => d.status !== "resolved")
      .map((d) => ({
        id: d.id,
        kind: "Support" as const,
        subject: d.subject,
        meta: `${d.reporterName} (${d.reporterType})`,
        href: "/admin/support",
      }));
    return [...compItems, ...dispItems].slice(0, 4);
  }, [complaints, disputes]);

  const avgCommissionPct = React.useMemo(() => {
    const active = commissionRules.filter((r) => r.active);
    if (active.length === 0) return 20;
    return Math.round(
      active.reduce((sum, r) => sum + r.platformCommissionPct, 0) /
        active.length,
    );
  }, [commissionRules]);

  return (
    <div className="space-y-8">
      {/* Operations Header */}
      <header className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.09em] text-role-admin-fg">
            Sylhet Operations Console · Demo Analytics
          </p>
          <h1 className="mt-1 font-display text-3xl font-medium leading-tight text-fg-primary sm:text-4xl">
            Platform operations overview
          </h1>
          <p className="mt-1.5 text-sm text-fg-secondary">
            Live queue view of bookings, technician dispatch, provider
            verification, service catalog, and customer support.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <LinkButton
            href="/admin/dispatch"
            size="sm"
            leftIcon={<UserCheck size={15} aria-hidden={true} />}
          >
            Assign technicians ({unassignedCount})
          </LinkButton>
          <LinkButton href="/admin/bookings" variant="outline" size="sm">
            All bookings
          </LinkButton>
        </div>
      </header>

      <DemoAdminLivePanel />

      {/* Honest Demo Dataset Banner (Quiet Left Accent Strip) */}
      <div className="flex items-start gap-2.5 border-l-2 border-brand bg-subtle/80 py-3 pr-4 pl-4 text-xs leading-relaxed text-fg-secondary">
        <Info
          size={15}
          className="mt-0.5 shrink-0 text-brand-ink"
          aria-hidden={true}
        />
        <p>
          <strong className="font-semibold text-fg-primary">
            Demonstration operational metrics:
          </strong>{" "}
          Counts, charts, Sylhet dispatch queues, and BDT billing summaries
          reflect local session fixtures only. Changes update local state and
          log to the Audit Log without affecting any production database.
        </p>
      </div>

      {/* 5-Column Colourful Operational Summary Bar */}
      <section
        aria-label="Key operational indicators"
        className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5"
      >
        {[
          {
            label: "Booking overview",
            value: String(bookings.length),
            sub: `${unassignedCount} awaiting assignment`,
            href: "/admin/bookings",
            barClass: "bg-brand",
            bgClass: "border-brand-border/80 bg-brand-wash/60",
            valueClass: "text-brand",
          },
          {
            label: "Customers & providers",
            value: `${customers.length} / ${technicians.length}`,
            sub: `${onDutyVerifiedCount} verified on duty`,
            href: "/admin/technicians",
            barClass: "bg-accent-sky",
            bgClass: "border-accent-sky-border/80 bg-accent-sky-bg/55",
            valueClass: "text-accent-sky-fg",
          },
          {
            label: "Pending verification",
            value: String(pendingVerificationCount),
            sub: "NID & trade doc queue",
            href: "/admin/verification",
            barClass: "bg-accent-amber",
            bgClass: "border-accent-amber-border/80 bg-accent-amber-bg/55",
            valueClass: "text-accent-amber-fg",
          },
          {
            label: "Support & complaints",
            value: String(openComplaintCount + openDisputeCount),
            sub: `${openComplaintCount} complaints · ${openDisputeCount} tickets`,
            href: "/admin/support",
            barClass: "bg-accent-coral",
            bgClass: "border-accent-coral-border/80 bg-accent-coral-bg/50",
            valueClass: "text-accent-coral-fg",
          },
          {
            label: "Demo settled volume",
            value: formatBDT(settledDemoVolume),
            sub: `~${avgCommissionPct}% demo commission`,
            href: "/admin/payments",
            barClass: "bg-accent-emerald",
            bgClass: "border-accent-emerald-border/80 bg-accent-emerald-bg/55",
            valueClass: "text-accent-emerald-fg",
          },
        ].map(({ label, value, sub, href, barClass, bgClass, valueClass }) => (
          <Link
            key={label}
            href={href}
            className={`group overflow-hidden rounded-[14px] border shadow-[var(--shadow-xs)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-sm)] ${bgClass}`}
          >
            <div className={`h-1 w-full ${barClass}`} aria-hidden="true" />
            <div className="p-4 sm:p-5">
              <span className="text-xs font-semibold text-fg-secondary">
                {label}
              </span>
              <p className={`mt-1.5 font-mono text-2xl font-bold tabular-nums ${valueClass}`}>
                {value}
              </p>
              <p className="mt-0.5 text-[11px] text-fg-muted">{sub}</p>
            </div>
          </Link>
        ))}
      </section>

      {/* Purposeful Operational Analytics (Clean Surface Panels) */}
      <section
        aria-label="Operational charts"
        className="grid grid-cols-1 gap-6 lg:grid-cols-12"
      >
        <div className="rounded-[var(--radius-lg)] bg-surface p-6 lg:col-span-7">
          <div className="border-b border-border-subtle pb-4">
            <h2 className="font-display text-xl font-medium text-fg-primary">
              Weekly booking throughput
            </h2>
            <p className="mt-0.5 text-xs text-fg-secondary">
              Completed vs. scheduled Sylhet visits over the past 7 days (demo).
            </p>
          </div>
          <div className="pt-5">
            <WeeklyBookingsChart />
          </div>
        </div>

        <div className="rounded-[var(--radius-lg)] bg-surface p-6 lg:col-span-5">
          <div className="border-b border-border-subtle pb-4">
            <h2 className="font-display text-xl font-medium text-fg-primary">
              Trade demand mix
            </h2>
            <p className="mt-0.5 text-xs text-fg-secondary">
              Distribution of sample Sylhet requests across service categories.
            </p>
          </div>
          <div className="pt-5">
            <CategoryDemandChart />
          </div>
        </div>
      </section>

      {/* Primary Actionable Queues: Technician Assignments + Verification & Support */}
      <div className="grid grid-cols-1 gap-8 border-t border-border-subtle pt-8 lg:grid-cols-12">
        {/* Technician Assignments Queue */}
        <section className="space-y-3.5 lg:col-span-6">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <h2 className="font-display text-xl font-medium text-fg-primary">
                Technician assignments ({unassignedBookings.length})
              </h2>
              <p className="text-xs text-fg-secondary">
                New Sylhet booking requests waiting for specialist matching.
              </p>
            </div>
            <Link
              href="/admin/dispatch"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-brand-ink hover:underline"
            >
              <span>Open dispatch</span>
              <ArrowRight size={13} aria-hidden={true} />
            </Link>
          </div>

          <div className="divide-y divide-border-subtle rounded-[var(--radius-lg)] bg-surface">
            {unassignedBookings.length === 0 ? (
              <p className="px-5 py-8 text-center text-xs text-fg-muted">
                All requested bookings currently have an assigned provider.
              </p>
            ) : (
              unassignedBookings.slice(0, 4).map((b) => (
                <div
                  key={b.reference}
                  className="flex items-center justify-between gap-3 px-5 py-4 text-xs"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-fg-primary">
                      {b.serviceTitle}
                    </p>
                    <p className="mt-0.5 text-fg-muted">
                      <span className="font-mono">{b.reference}</span> ·{" "}
                      {b.areaName}, Sylhet · {b.scheduledDate} ({b.timeWindow})
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="hidden font-mono font-semibold text-fg-primary sm:inline">
                      {formatBDT(b.estimatedBDT)}
                    </span>
                    <LinkButton
                      href="/admin/dispatch"
                      variant="outline"
                      size="sm"
                    >
                      Assign
                    </LinkButton>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Pending Verification + Support Requests */}
        <section className="space-y-6 lg:col-span-6">
          {/* Pending Provider Verifications */}
          <div className="space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-[0.07em] text-fg-primary">
                <ShieldCheck
                  size={15}
                  className="text-brand-ink"
                  aria-hidden={true}
                />
                Pending verification ({pendingVerifications.length})
              </h2>
              <Link
                href="/admin/verification"
                className="text-xs font-semibold text-brand-ink hover:underline"
              >
                Review queue
              </Link>
            </div>

            <div className="divide-y divide-border-subtle rounded-[var(--radius-lg)] bg-surface">
              {pendingVerifications.length === 0 ? (
                <p className="px-5 py-4 text-xs text-fg-muted">
                  No provider applications pending review.
                </p>
              ) : (
                pendingVerifications.slice(0, 3).map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 px-5 py-3.5 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-fg-primary">
                        {item.applicantName}{" "}
                        <span className="font-normal text-fg-muted">
                          · {item.tradeLabel}
                        </span>
                      </p>
                      <p className="mt-0.5 text-fg-secondary">
                        {item.experienceYears} yrs exp ·{" "}
                        {item.preferredZones.slice(0, 2).join(", ")}
                      </p>
                    </div>
                    <Badge
                      variant={
                        item.status === "clarification-requested"
                          ? "warning"
                          : "brand"
                      }
                    >
                      {item.status === "clarification-requested"
                        ? "Clarification"
                        : "Pending"}
                    </Badge>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Open Support & Complaints */}
          <div className="space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-[0.07em] text-fg-primary">
                <Lifebuoy
                  size={15}
                  className="text-warning-fg"
                  aria-hidden={true}
                />
                Support &amp; complaints ({openComplaintCount + openDisputeCount})
              </h2>
              <Link
                href="/admin/complaints"
                className="text-xs font-semibold text-brand-ink hover:underline"
              >
                Manage cases
              </Link>
            </div>

            <div className="divide-y divide-border-subtle rounded-[var(--radius-lg)] bg-surface">
              {openSupportItems.length === 0 ? (
                <p className="px-5 py-4 text-xs text-fg-muted">
                  No open complaints or support tickets.
                </p>
              ) : (
                openSupportItems.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    className="flex items-center justify-between gap-3 px-5 py-3.5 text-xs transition-colors hover:bg-subtle/50"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-fg-primary">
                        {item.subject}
                      </p>
                      <p className="mt-0.5 text-fg-muted">{item.meta}</p>
                    </div>
                    <Badge
                      variant={item.kind === "Complaint" ? "warning" : "neutral"}
                    >
                      {item.kind}
                    </Badge>
                  </Link>
                ))
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Service Operations Snapshot + Audit Trace */}
      <div className="grid grid-cols-1 gap-8 border-t border-border-subtle pt-8 lg:grid-cols-12">
        {/* Service Operations Summary */}
        <section className="space-y-3 lg:col-span-5">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-sm font-semibold uppercase tracking-[0.07em] text-fg-primary">
              Service operations
            </h2>
            <Link
              href="/admin/services"
              className="text-xs font-semibold text-brand-ink hover:underline"
            >
              Manage catalog
            </Link>
          </div>

          <dl className="divide-y divide-border-subtle rounded-[var(--radius-lg)] bg-surface px-5 py-1 text-xs">
            <div className="flex items-center justify-between py-3.5">
              <dt className="text-fg-secondary">Active catalog services</dt>
              <dd className="font-mono font-semibold text-fg-primary">
                {activeServicesCount} / {services.length}
              </dd>
            </div>
            <div className="flex items-center justify-between py-3.5">
              <dt className="text-fg-secondary">Active Sylhet sample areas</dt>
              <dd className="font-mono font-semibold text-fg-primary">
                {activeAreasCount} / {areas.length}
              </dd>
            </div>
            <div className="flex items-center justify-between py-3.5">
              <dt className="text-fg-secondary">Avg. demo commission split</dt>
              <dd className="font-mono font-semibold text-fg-primary">
                {avgCommissionPct}%
              </dd>
            </div>
            <div className="flex items-center justify-between py-3.5">
              <dt className="text-fg-secondary">Unread ops notifications</dt>
              <dd className="font-mono font-semibold text-fg-primary">
                {unreadAdminNotificationCount}
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap gap-2 pt-1">
            <LinkButton href="/admin/services" variant="outline" size="sm">
              Services &amp; Pricing
            </LinkButton>
            <LinkButton href="/admin/areas" variant="outline" size="sm">
              Sylhet Areas
            </LinkButton>
            <LinkButton href="/admin/commissions" variant="ghost" size="sm">
              Commissions
            </LinkButton>
            <LinkButton href="/admin/notifications" variant="ghost" size="sm">
              Alerts ({unreadAdminNotificationCount})
            </LinkButton>
          </div>
        </section>

        {/* Recent Audit Log */}
        <section className="space-y-3 lg:col-span-7">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-[0.07em] text-fg-primary">
              <WarningOctagon
                size={15}
                className="text-brand-ink"
                aria-hidden={true}
              />
              Recent audit log
            </h2>
            <Link
              href="/admin/audit-log"
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-ink hover:underline"
            >
              <span>Full log</span>
              <ArrowRight size={13} aria-hidden={true} />
            </Link>
          </div>

          <div className="divide-y divide-border-subtle rounded-[var(--radius-lg)] bg-surface">
            {auditLogs.slice(0, 4).map((entry) => (
              <div key={entry.id} className="px-5 py-3.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-fg-primary">
                    {entry.action} ·{" "}
                    <span className="font-mono font-normal text-brand-ink">
                      {entry.target}
                    </span>
                  </span>
                  <span className="shrink-0 text-fg-muted">
                    {entry.timestamp}
                  </span>
                </div>
                <p className="mt-0.5 text-fg-secondary">{entry.summary}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
