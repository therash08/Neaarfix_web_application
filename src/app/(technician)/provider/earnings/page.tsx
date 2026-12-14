"use client";

import * as React from "react";
import { CurrencyDollarSimple, Info } from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { useTechnicianPortal } from "@/components/technician/technician-portal-context";
import {
  Badge,
  Card,
  EmptyState,
  LinkButton,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/components/ui";
import { formatBDT } from "@/lib/format";

type PayoutFilter = "all" | "settled" | "processing";

export default function ProviderEarningsPage() {
  const { pick } = useLanguage();
  const { profile, earnings } = useTechnicianPortal();
  const [statusFilter, setStatusFilter] = React.useState<PayoutFilter>("all");

  const totalShare = earnings.reduce((acc, e) => acc + e.technicianShareBDT, 0);
  const totalParts = earnings.reduce((acc, e) => acc + e.partsReimbursedBDT, 0);
  const settledTotal = earnings
    .filter((e) => e.payoutStatus === "settled")
    .reduce((acc, e) => acc + e.technicianShareBDT + e.partsReimbursedBDT, 0);
  const processingTotal = earnings
    .filter((e) => e.payoutStatus === "processing")
    .reduce((acc, e) => acc + e.technicianShareBDT + e.partsReimbursedBDT, 0);

  const visibleRows = earnings.filter((e) =>
    statusFilter === "all" ? true : e.payoutStatus === statusFilter,
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <Badge variant="neutral">
            {pick("Demo Settlement Ledger · BDT (৳)", "ডেমো আয়ের হিসাব · টাকা (৳)")}
          </Badge>
          <h1 className="mt-2 font-display text-3xl font-medium leading-tight text-fg-primary">
            {pick("Earnings & Payouts", "আয় ও পেমেন্ট")}
          </h1>
          <p className="mt-1 text-sm text-fg-secondary">
            {pick(
              "Sample provider payout breakdown for completed Sylhet jobs. No real financial transfers are active.",
              "সিলেটে সম্পন্ন কাজগুলোর নমুনা আয়ের হিসাব। কোনো প্রকৃত পেমেন্ট লেনদেন সংযুক্ত নয়।",
            )}
          </p>
        </div>

        <LinkButton href="/provider/settings" variant="outline" size="lg" className="h-11">
          {pick("Payout method:", "পেমেন্ট মাধ্যম:")} {profile.preferredPayoutMethod}
        </LinkButton>
      </div>

      {/* Clear Earnings Summaries */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="p-4">
          <span className="text-xs text-fg-muted">
            {pick("Total Net Pay (Demo)", "মোট নিট আয় (ডেমো)")}
          </span>
          <p className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-fg-primary">
            {formatBDT(totalShare + totalParts)}
          </p>
          <p className="mt-0.5 text-[11px] text-fg-muted">
            {pick("Labor share + reimbursed parts", "শ্রম অংশ + পার্টস ফেরত")}
          </p>
        </Card>

        <Card className="p-4">
          <span className="text-xs text-fg-muted">
            {pick("Settled Payouts", "পরিশোধিত")}
          </span>
          <p className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-success-fg">
            {formatBDT(settledTotal)}
          </p>
          <p className="mt-0.5 text-[11px] text-fg-muted">
            {pick("Marked settled in demo ledger", "ডেমো হিসাবে পরিশোধিত")}
          </p>
        </Card>

        <Card className="p-4">
          <span className="text-xs text-fg-muted">
            {pick("Processing", "প্রক্রিয়াধীন")}
          </span>
          <p className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-warning-fg">
            {formatBDT(processingTotal)}
          </p>
          <p className="mt-0.5 text-[11px] text-fg-muted">
            {pick("Upcoming settlement cycle", "পরবর্তী সেটেলমেন্ট চক্র")}
          </p>
        </Card>

        <Card className="p-4">
          <span className="text-xs text-fg-muted">
            {pick("Parts Reimbursed", "পার্টস বাবদ ফেরত")}
          </span>
          <p className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-fg-primary">
            {formatBDT(totalParts)}
          </p>
          <p className="mt-0.5 text-[11px] text-fg-muted">
            {pick("100% pass-through on approved items", "অনুমোদিত পার্টসের সম্পূর্ণ মূল্য")}
          </p>
        </Card>
      </div>

      {/* Prototype Note */}
      <div className="flex items-start gap-3 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/60 p-4 text-xs text-fg-secondary">
        <Info size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden={true} />
        <p>
          {pick(
            "Sample frontend calculation: illustrative 80% provider labor share + 100% approved parts reimbursement. Actual commission and payouts depend on verified partner agreements.",
            "নমুনা হিসাব: শ্রমমূল্যের ৮০% প্রোভাইডার অংশ এবং অনুমোদিত পার্টসের ১০০% সমন্বয় দেখানো হয়েছে।",
          )}
        </p>
      </div>

      {/* Filter Tabs + Ledger */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <h2 className="font-display text-xl font-medium text-fg-primary">
          {pick("Job Settlement Ledger", "কাজভিত্তিক আয়ের তালিকা")}
        </h2>
        <Tabs
          value={statusFilter}
          onValueChange={(value) => setStatusFilter(value as PayoutFilter)}
        >
          <TabsList variant="segmented">
            <TabsTrigger value="all" variant="segmented">
              {pick("All", "সব")} ({earnings.length})
            </TabsTrigger>
            <TabsTrigger value="settled" variant="segmented">
              {pick("Settled", "পরিশোধিত")}
            </TabsTrigger>
            <TabsTrigger value="processing" variant="segmented">
              {pick("Processing", "প্রক্রিয়াধীন")}
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {visibleRows.length > 0 ? (
        <div className="space-y-3">
          {visibleRows.map((row) => {
            const net = row.technicianShareBDT + row.partsReimbursedBDT;
            return (
              <Card key={row.id} className="p-4 sm:p-5">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-fg-muted">
                        {row.bookingRef}
                      </span>
                      <Badge
                        variant={
                          row.payoutStatus === "settled" ? "success" : "warning"
                        }
                      >
                        {row.payoutStatus === "settled"
                          ? pick("Settled (Demo)", "পরিশোধিত (ডেমো)")
                          : pick("Processing", "প্রক্রিয়াধীন")}
                      </Badge>
                    </div>
                    <h3 className="text-sm font-semibold text-fg-primary">
                      {row.serviceTitle}
                    </h3>
                    <p className="text-xs text-fg-muted">
                      {row.areaName}, Sylhet · {row.dateLabel}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-5 text-xs sm:text-right">
                    <div>
                      <span className="block text-fg-muted">
                        {pick("Gross labor", "মোট শ্রম")}
                      </span>
                      <span className="font-mono tabular-nums text-fg-secondary">
                        {formatBDT(row.grossLaborBDT)}
                      </span>
                    </div>
                    <div>
                      <span className="block text-fg-muted">
                        {pick("Parts", "পার্টস")}
                      </span>
                      <span className="font-mono tabular-nums text-fg-secondary">
                        {formatBDT(row.partsReimbursedBDT)}
                      </span>
                    </div>
                    <div>
                      <span className="block text-fg-muted">
                        {pick("Your net (Demo)", "আপনার নিট (ডেমো)")}
                      </span>
                      <span className="font-mono text-base font-semibold tabular-nums text-fg-primary">
                        {formatBDT(net)}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={<CurrencyDollarSimple size={22} aria-hidden={true} />}
          title={pick(
            "No records in this payout filter",
            "এই ফিল্টারে কোনো আয়ের তথ্য নেই",
          )}
          description={pick(
            "Complete an active Sylhet job to generate a new demo settlement entry.",
            "নতুন ডেমো আয়ের তথ্য দেখতে চলমান কাজ সম্পন্ন করুন।",
          )}
        />
      )}
    </div>
  );
}
