"use client";

import * as React from "react";
import Link from "next/link";
import { Printer, Receipt } from "@phosphor-icons/react";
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
  SearchField,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/components/ui";
import { formatBDT } from "@/lib/format";
import type {
  PaymentHistoryRecord,
  PaymentRecordStatus,
} from "@/types/dashboard";

const PAYMENT_BADGE: Record<
  PaymentRecordStatus,
  { en: string; bn: string; variant: BadgeVariant }
> = {
  paid: { en: "Paid (Demo)", bn: "পরিশোধিত (ডেমো)", variant: "success" },
  pending: { en: "Due after visit", bn: "কাজ শেষে পরিশোধ", variant: "warning" },
  void: { en: "Void / Cancelled", bn: "বাতিল", variant: "neutral" },
};

export default function CustomerPaymentsPage() {
  const { pick } = useLanguage();
  const { payments } = useCustomerPortal();
  const [statusFilter, setStatusFilter] = React.useState<
    "all" | PaymentRecordStatus
  >("all");
  const [search, setSearch] = React.useState("");
  const [selectedReceipt, setSelectedReceipt] =
    React.useState<PaymentHistoryRecord | null>(null);

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return payments.filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (q) {
        const hay =
          `${item.invoiceId} ${item.bookingRef} ${item.serviceTitle} ${item.methodLabel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [payments, statusFilter, search]);

  return (
    <div className="space-y-6">
      <header className="border-b border-border-subtle pb-5">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="font-display text-3xl font-medium text-fg-primary">
            {pick("Payment history", "পেমেন্ট ইতিহাস")}
          </h1>
          <Badge variant="neutral">
            {pick("Sample BDT Records", "নমুনা রসিদ")}
          </Badge>
        </div>
        <p className="mt-1 text-sm text-fg-secondary">
          {pick(
            "Review itemized demo labor and spare-parts receipts for your Sylhet visits. No real payment processing occurs here.",
            "সিলেটের ভিজিটগুলোর নমুনা শ্রমমূল্য ও যন্ত্রাংশের রসিদ দেখুন। এখানে কোনো প্রকৃত পেমেন্ট প্রক্রিয়াকরণ হয় না।",
          )}
        </p>
      </header>

      <div className="space-y-4">
        <Tabs
          value={statusFilter}
          onValueChange={(v) =>
            setStatusFilter(v as "all" | PaymentRecordStatus)
          }
        >
          <TabsList variant="underline">
            <TabsTrigger value="all" variant="underline">
              {pick(`All (${payments.length})`, `সব (${payments.length})`)}
            </TabsTrigger>
            <TabsTrigger value="paid" variant="underline">
              {pick(
                `Paid (${payments.filter((p) => p.status === "paid").length})`,
                `পরিশোধিত (${payments.filter((p) => p.status === "paid").length})`,
              )}
            </TabsTrigger>
            <TabsTrigger value="pending" variant="underline">
              {pick(
                `Due after visit (${payments.filter((p) => p.status === "pending").length})`,
                `বাকি (${payments.filter((p) => p.status === "pending").length})`,
              )}
            </TabsTrigger>
            <TabsTrigger value="void" variant="underline">
              {pick(
                `Void (${payments.filter((p) => p.status === "void").length})`,
                `বাতিল (${payments.filter((p) => p.status === "void").length})`,
              )}
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="max-w-md">
          <SearchField
            aria-label={pick("Search payment receipts", "রসিদ খুঁজুন")}
            placeholder={pick(
              "Search by invoice ID, booking reference, or service...",
              "ইনভয়েস আইডি, বুকিং রেফারেন্স বা সার্ভিস দিয়ে খুঁজুন...",
            )}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onClear={() => setSearch("")}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Receipt size={22} aria-hidden={true} />}
          title={pick("No payment records match this filter", "কোনো পেমেন্ট তথ্য মেলেনি")}
          description={pick(
            "Try clearing your search term or switching status tabs.",
            "সার্চ মুছুন অথবা অন্য স্ট্যাটাস ট্যাব দেখুন।",
          )}
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setStatusFilter("all");
                setSearch("");
              }}
            >
              {pick("Reset filters", "ফিল্টার মুছুন")}
            </Button>
          }
        />
      ) : (
        <>
          <Card className="hidden overflow-hidden md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border-subtle bg-subtle/60 text-xs font-medium text-fg-muted">
                  <th className="px-5 py-3">
                    {pick("Invoice / Booking", "ইনভয়েস / বুকিং")}
                  </th>
                  <th className="px-5 py-3">{pick("Service", "সার্ভিস")}</th>
                  <th className="px-5 py-3">{pick("Method", "মাধ্যম")}</th>
                  <th className="px-5 py-3">{pick("Status", "অবস্থা")}</th>
                  <th className="px-5 py-3 text-right">
                    {pick("Amount (BDT)", "পরিমাণ (৳)")}
                  </th>
                  <th className="px-5 py-3 text-right">
                    {pick("Receipt", "রসিদ")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {filtered.map((record) => {
                  const badge = PAYMENT_BADGE[record.status];
                  return (
                    <tr
                      key={record.invoiceId}
                      className="transition-colors duration-100 hover:bg-subtle/40"
                    >
                      <td className="px-5 py-4 align-top">
                        <p className="font-mono text-xs font-medium text-fg-primary">
                          {record.invoiceId}
                        </p>
                        <Link
                          href={`/customer/bookings/${record.bookingRef}`}
                          className="font-mono text-[11px] text-brand-ink hover:underline"
                        >
                          {record.bookingRef}
                        </Link>
                      </td>
                      <td className="px-5 py-4 align-top">
                        <p className="font-medium text-fg-primary">
                          {record.serviceTitle}
                        </p>
                        <p className="mt-0.5 text-xs text-fg-muted">
                          {record.dateLabel}
                        </p>
                      </td>
                      <td className="px-5 py-4 align-top text-xs text-fg-secondary">
                        {record.methodLabel}
                      </td>
                      <td className="px-5 py-4 align-top">
                        <Badge variant={badge.variant} dot>
                          {pick(badge.en, badge.bn)}
                        </Badge>
                      </td>
                      <td className="px-5 py-4 text-right align-top font-mono font-medium tabular-nums text-fg-primary">
                        {formatBDT(record.totalBDT)}
                      </td>
                      <td className="px-5 py-4 text-right align-top">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedReceipt(record)}
                        >
                          {pick("View", "দেখুন")}
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </Card>

          <div className="space-y-3 md:hidden">
            {filtered.map((record) => {
              const badge = PAYMENT_BADGE[record.status];
              return (
                <Card key={record.invoiceId} className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-mono text-xs font-medium text-fg-primary">
                        {record.invoiceId}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-fg-primary">
                        {record.serviceTitle}
                      </p>
                    </div>
                    <Badge variant={badge.variant} dot>
                      {pick(badge.en, badge.bn)}
                    </Badge>
                  </div>

                  <p className="text-xs text-fg-muted">
                    {record.dateLabel} · {record.methodLabel}
                  </p>

                  <div className="flex items-center justify-between border-t border-border-subtle pt-3">
                    <span className="font-mono text-base font-semibold tabular-nums text-fg-primary">
                      {formatBDT(record.totalBDT)}
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedReceipt(record)}
                    >
                      {pick("View receipt", "রসিদ দেখুন")}
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </>
      )}

      {/* Itemized Demo Receipt Dialog */}
      <Dialog
        open={selectedReceipt !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedReceipt(null);
        }}
      >
        <DialogContent size="sm">
          {selectedReceipt ? (
            <>
              <DialogHeader>
                <DialogTitle>
                  {pick("Receipt", "রসিদ")} {selectedReceipt.invoiceId}
                </DialogTitle>
                <DialogDescription>
                  {pick("Demo receipt for booking", "বুকিংয়ের নমুনা রসিদ:")}{" "}
                  {selectedReceipt.bookingRef} · {selectedReceipt.dateLabel}
                </DialogDescription>
              </DialogHeader>
              <DialogBody className="space-y-4">
                <div className="rounded-[var(--radius-md)] border border-border-subtle bg-subtle/60 p-4 text-sm">
                  <p className="font-semibold text-fg-primary">
                    {selectedReceipt.serviceTitle}
                  </p>
                  <p className="mt-0.5 text-xs text-fg-secondary">
                    {selectedReceipt.methodLabel}
                  </p>

                  <dl className="mt-4 space-y-2 border-t border-border-subtle pt-3 text-xs">
                    <div className="flex justify-between">
                      <dt className="text-fg-muted">
                        {pick("Service labor", "সার্ভিস চার্জ")}
                      </dt>
                      <dd className="font-mono font-medium tabular-nums text-fg-primary">
                        {formatBDT(selectedReceipt.laborBDT)}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-fg-muted">
                        {pick("Approved spare parts", "অনুমোদিত যন্ত্রাংশ")}
                      </dt>
                      <dd className="font-mono font-medium tabular-nums text-fg-primary">
                        {formatBDT(selectedReceipt.partsBDT)}
                      </dd>
                    </div>
                    <div className="flex justify-between border-t border-border-subtle pt-2 text-sm font-semibold">
                      <dt className="text-fg-primary">
                        {pick("Total (BDT)", "মোট (৳)")}
                      </dt>
                      <dd className="font-mono tabular-nums text-fg-primary">
                        {formatBDT(selectedReceipt.totalBDT)}
                      </dd>
                    </div>
                  </dl>
                </div>

                <p className="text-xs leading-relaxed text-fg-muted">
                  {selectedReceipt.note}
                </p>
              </DialogBody>
              <DialogFooter>
                <Button
                  variant="outline"
                  size="sm"
                  leftIcon={<Printer size={14} aria-hidden={true} />}
                  onClick={() => window.print()}
                >
                  {pick("Print", "প্রিন্ট")}
                </Button>
                <DialogClose asChild>
                  <Button size="sm">{pick("Close", "বন্ধ করুন")}</Button>
                </DialogClose>
              </DialogFooter>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
