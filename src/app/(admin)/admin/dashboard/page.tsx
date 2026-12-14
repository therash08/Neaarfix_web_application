"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  CalendarCheck,
  Info,
  Percent,
  UserCheck,
  WarningOctagon,
  Wrench,
} from "@phosphor-icons/react";
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  LinkButton,
} from "@/components/ui";
import { useAdminPortal } from "@/components/admin/admin-portal-context";
import {
  CategoryDemandChart,
  WeeklyBookingsChart,
} from "@/components/admin/admin-charts";
import { formatBDT } from "@/lib/format";

export default function AdminDashboardPage() {
  const {
    bookings,
    technicians,
    payments,
    commissionRules,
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

  const unassignedBookings = React.useMemo(
    () =>
      bookings.filter((b) => b.status === "requested" && !b.assignedTechnicianId),
    [bookings],
  );

  const avgCommissionPct = React.useMemo(() => {
    const active = commissionRules.filter((r) => r.active);
    if (active.length === 0) return 20;
    return Math.round(
      active.reduce((sum, r) => sum + r.platformCommissionPct, 0) /
        active.length,
    );
  }, [commissionRules]);

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-3xl font-medium text-fg-primary">
              Operations overview
            </h1>
            <Badge variant="neutral">Demonstration Analytics</Badge>
          </div>
          <p className="mt-1 text-sm text-fg-secondary">
            Sylhet service dispatch, verification queues, complaints,
            commissions, and sample BDT billing activity.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <LinkButton
            href="/admin/dispatch"
            size="sm"
            leftIcon={<UserCheck size={15} aria-hidden={true} />}
          >
            Dispatch queue ({unassignedCount})
          </LinkButton>
          <LinkButton href="/admin/bookings" variant="outline" size="sm">
            All bookings
          </LinkButton>
        </div>
      </header>

      {/* Clear Demo Analytics Notice */}
      <div className="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/70 px-4 py-3 text-xs text-fg-secondary">
        <Info
          size={16}
          className="mt-0.5 shrink-0 text-brand"
          aria-hidden={true}
        />
        <span>
          <strong className="font-medium text-fg-primary">
            Fictional demonstration dataset:
          </strong>{" "}
          Metrics, charts, Sylhet queues, and commission previews reflect local
          frontend mock state only. Actions update session state and record to
          the Audit Log without modifying any production database.
        </span>
      </div>

      {/* 4 High-Signal Operational KPIs */}
      <section
        aria-label="Key operational indicators"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {[
          {
            label: "Unassigned bookings",
            value: String(unassignedCount),
            sub: `${bookings.length} total demo records`,
            href: "/admin/dispatch",
            Icon: CalendarCheck,
          },
          {
            label: "Verified on-duty providers",
            value: `${onDutyVerifiedCount} / ${technicians.length}`,
            sub: `${pendingVerificationCount} pending verification`,
            href: "/admin/technicians",
            Icon: Wrench,
          },
          {
            label: "Open complaints & tickets",
            value: String(openComplaintCount + openDisputeCount),
            sub: `${openComplaintCount} complaints · ${openDisputeCount} tickets`,
            href: "/admin/complaints",
            Icon: WarningOctagon,
          },
          {
            label: "Settled demo volume",
            value: formatBDT(settledDemoVolume),
            sub: `~${avgCommissionPct}% avg demo commission`,
            href: "/admin/commissions",
            Icon: Percent,
          },
        ].map(({ label, value, sub, href, Icon }) => (
          <Link key={label} href={href} className="block">
            <Card variant="interactive" className="h-full p-5">
              <div className="flex items-center justify-between text-xs text-fg-muted">
                <span>{label}</span>
                <Icon size={16} className="text-brand" aria-hidden={true} />
              </div>
              <p className="mt-2 font-display text-2xl font-medium tabular-nums text-fg-primary">
                {value}
              </p>
              <p className="mt-0.5 text-xs text-fg-muted">{sub}</p>
            </Card>
          </Link>
        ))}
      </section>

      {/* Two Purposeful, Accessible Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader className="border-b border-border-subtle pb-3.5">
            <CardTitle>Weekly booking throughput</CardTitle>
            <CardDescription>
              Completed vs. scheduled Sylhet visits across the past 7 days
              (demo).
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-5">
            <WeeklyBookingsChart />
          </CardContent>
        </Card>

        <Card className="lg:col-span-5">
          <CardHeader className="border-b border-border-subtle pb-3.5">
            <CardTitle>Trade demand mix</CardTitle>
            <CardDescription>
              Share of sample Sylhet requests across Nearfix service categories.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-5">
            <CategoryDemandChart />
          </CardContent>
        </Card>
      </div>

      {/* Quick Operational Queues & Audit Feed */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-6">
          <CardHeader className="flex-row items-center justify-between border-b border-border-subtle pb-3.5">
            <div>
              <CardTitle>Awaiting provider assignment</CardTitle>
              <CardDescription>
                New requests requiring Sylhet provider matching.
              </CardDescription>
            </div>
            <Link
              href="/admin/dispatch"
              className="inline-flex items-center gap-1 text-xs font-medium text-brand-ink hover:underline"
            >
              <span>Assign</span>
              <ArrowRight size={13} aria-hidden={true} />
            </Link>
          </CardHeader>
          <CardContent className="divide-y divide-border-subtle pt-1">
            {unassignedBookings.length === 0 ? (
              <p className="py-6 text-center text-xs text-fg-muted">
                All requested bookings currently have an assigned provider.
              </p>
            ) : (
              unassignedBookings.slice(0, 4).map((b) => (
                <div
                  key={b.reference}
                  className="flex items-center justify-between gap-3 py-3 text-xs"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-fg-primary">
                      {b.serviceTitle}
                    </p>
                    <p className="text-fg-muted">
                      <span className="font-mono">{b.reference}</span> ·{" "}
                      {b.areaName}, Sylhet · {b.scheduledDate} ({b.timeWindow})
                    </p>
                  </div>
                  <LinkButton href="/admin/dispatch" variant="outline" size="sm">
                    Dispatch
                  </LinkButton>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-6">
          <CardHeader className="flex-row items-center justify-between border-b border-border-subtle pb-3.5">
            <div>
              <CardTitle>Recent administrative audit log</CardTitle>
              <CardDescription>
                Every demo action updates this local operational trace.
              </CardDescription>
            </div>
            <Link
              href="/admin/audit-log"
              className="inline-flex items-center gap-1 text-xs font-medium text-brand-ink hover:underline"
            >
              <span>Full log</span>
              <ArrowRight size={13} aria-hidden={true} />
            </Link>
          </CardHeader>
          <CardContent className="divide-y divide-border-subtle pt-1">
            {auditLogs.slice(0, 4).map((entry) => (
              <div key={entry.id} className="py-3 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-fg-primary">
                    {entry.action} ·{" "}
                    <span className="font-mono font-normal text-brand-ink">
                      {entry.target}
                    </span>
                  </span>
                  <span className="text-fg-muted">{entry.timestamp}</span>
                </div>
                <p className="mt-0.5 text-fg-secondary">{entry.summary}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick Module Shortcuts (Governance, Notifications & Commissions) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card variant="subtle" className="flex items-center justify-between gap-3 p-4">
          <div className="flex items-center gap-3">
            <Percent size={18} className="shrink-0 text-brand" aria-hidden={true} />
            <div>
              <p className="text-xs font-semibold text-fg-primary">
                Commission Rules
              </p>
              <p className="text-[11px] text-fg-muted">
                8 category splits &amp; BDT calculator
              </p>
            </div>
          </div>
          <LinkButton href="/admin/commissions" variant="outline" size="sm">
            Open
          </LinkButton>
        </Card>

        <Card variant="subtle" className="flex items-center justify-between gap-3 p-4">
          <div className="flex items-center gap-3">
            <WarningOctagon
              size={18}
              className="shrink-0 text-warning-fg"
              aria-hidden={true}
            />
            <div>
              <p className="text-xs font-semibold text-fg-primary">
                Customer Complaints ({openComplaintCount})
              </p>
              <p className="text-[11px] text-fg-muted">
                Escalated service &amp; billing cases
              </p>
            </div>
          </div>
          <LinkButton href="/admin/complaints" variant="outline" size="sm">
            Review
          </LinkButton>
        </Card>

        <Card variant="subtle" className="flex items-center justify-between gap-3 p-4">
          <div className="flex items-center gap-3">
            <Bell size={18} className="shrink-0 text-brand" aria-hidden={true} />
            <div>
              <p className="text-xs font-semibold text-fg-primary">
                Notifications ({unreadAdminNotificationCount} unread)
              </p>
              <p className="text-[11px] text-fg-muted">
                Ops alerts &amp; demo broadcasts
              </p>
            </div>
          </div>
          <LinkButton href="/admin/notifications" variant="outline" size="sm">
            Inbox
          </LinkButton>
        </Card>
      </div>
    </div>
  );
}
