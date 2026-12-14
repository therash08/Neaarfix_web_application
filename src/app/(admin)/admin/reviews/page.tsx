"use client";

import * as React from "react";
import { Star } from "@phosphor-icons/react";
import {
  Badge,
  type BadgeVariant,
  Button,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  Select,
  useToast,
} from "@/components/ui";
import {
  AdminDataTable,
  type AdminColumn,
} from "@/components/admin/admin-data-table";
import { useAdminPortal } from "@/components/admin/admin-portal-context";
import type { AdminReviewItem } from "@/types/admin";

const REV_BADGE: Record<
  AdminReviewItem["status"],
  { label: string; variant: BadgeVariant }
> = {
  published: { label: "Published", variant: "success" },
  "under-review": { label: "Under Review", variant: "warning" },
  hidden: { label: "Hidden", variant: "neutral" },
};

export default function AdminReviewsPage() {
  const { reviews, moderateReview } = useAdminPortal();
  const { toast } = useToast();

  const [statusFilter, setStatusFilter] = React.useState("all");
  const [selectedId, setSelectedId] = React.useState<string | null>(null);

  const selected = reviews.find((r) => r.id === selectedId) ?? null;

  const filtered = React.useMemo(
    () =>
      statusFilter === "all"
        ? reviews
        : reviews.filter((r) => r.status === statusFilter),
    [reviews, statusFilter],
  );

  const columns: AdminColumn<AdminReviewItem>[] = [
    {
      key: "booking",
      header: "Booking & Customer",
      sortable: true,
      sortValue: (r) => r.bookingRef,
      render: (r) => (
        <div>
          <p className="font-mono text-xs text-brand-ink">{r.bookingRef}</p>
          <p className="text-xs text-fg-muted">
            {r.customerFirstName} · {r.areaName}
          </p>
        </div>
      ),
    },
    {
      key: "service",
      header: "Service & Technician",
      render: (r) => (
        <div>
          <p className="font-medium text-fg-primary">{r.serviceTitle}</p>
          <p className="text-xs text-fg-muted">{r.technicianName}</p>
        </div>
      ),
    },
    {
      key: "scores",
      header: "Quality Scores",
      render: (r) => (
        <span className="inline-flex items-center gap-1 font-mono text-xs text-fg-primary">
          <Star
            size={13}
            weight="fill"
            className="text-warning-solid"
            aria-hidden={true}
          />
          {((r.punctuality + r.workmanship + r.clarity) / 3).toFixed(1)}
        </span>
      ),
    },
    {
      key: "status",
      header: "Moderation",
      sortable: true,
      sortValue: (r) => r.status,
      render: (r) => (
        <Badge variant={REV_BADGE[r.status].variant} dot>
          {REV_BADGE[r.status].label}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-medium text-fg-primary">
            Reviews &amp; feedback moderation
          </h1>
          <p className="mt-1 text-sm text-fg-secondary">
            Review verified post-visit feedback before publishing or flagging
            for quality follow-up.
          </p>
        </div>
        <div className="w-full sm:w-44">
          <Select
            aria-label="Filter moderation status"
            value={statusFilter}
            onValueChange={setStatusFilter}
            options={[
              { value: "all", label: "All reviews" },
              { value: "published", label: "Published" },
              { value: "under-review", label: "Under Review" },
              { value: "hidden", label: "Hidden" },
            ]}
          />
        </div>
      </header>

      <AdminDataTable
        caption="Customer reviews moderation table"
        rows={filtered}
        rowKey={(r) => r.id}
        columns={columns}
        onRowClick={(r) => setSelectedId(r.id)}
      />

      <Drawer
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedId(null);
        }}
      >
        <DrawerContent side="right">
          {selected ? (
            <>
              <DrawerHeader>
                <div className="flex items-center gap-2">
                  <DrawerTitle>{selected.serviceTitle}</DrawerTitle>
                  <Badge variant={REV_BADGE[selected.status].variant} dot>
                    {REV_BADGE[selected.status].label}
                  </Badge>
                </div>
                <DrawerDescription>
                  {selected.bookingRef} · {selected.customerFirstName} (
                  {selected.areaName}) · {selected.dateLabel}
                </DrawerDescription>
              </DrawerHeader>
              <DrawerBody className="space-y-4 text-sm">
                <p className="rounded-[var(--radius-md)] border border-border-subtle bg-subtle/50 p-4 leading-relaxed text-fg-primary">
                  &ldquo;{selected.comment}&rdquo;
                </p>
                <dl className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="rounded-[var(--radius-md)] border border-border-subtle p-2.5">
                    <dt className="text-fg-muted">Punctuality</dt>
                    <dd className="mt-1 font-mono text-base font-semibold text-fg-primary">
                      {selected.punctuality}/5
                    </dd>
                  </div>
                  <div className="rounded-[var(--radius-md)] border border-border-subtle p-2.5">
                    <dt className="text-fg-muted">Workmanship</dt>
                    <dd className="mt-1 font-mono text-base font-semibold text-fg-primary">
                      {selected.workmanship}/5
                    </dd>
                  </div>
                  <div className="rounded-[var(--radius-md)] border border-border-subtle p-2.5">
                    <dt className="text-fg-muted">Clarity</dt>
                    <dd className="mt-1 font-mono text-base font-semibold text-fg-primary">
                      {selected.clarity}/5
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-col gap-2 pt-2">
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => {
                      moderateReview(selected.id, "published");
                      toast({ title: "Review marked published", variant: "success" });
                    }}
                  >
                    Approve &amp; publish
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      moderateReview(selected.id, "hidden");
                      toast({ title: "Review hidden from public listing", variant: "info" });
                    }}
                  >
                    Hide review
                  </Button>
                </div>
              </DrawerBody>
              <DrawerFooter>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedId(null)}
                >
                  Close
                </Button>
              </DrawerFooter>
            </>
          ) : null}
        </DrawerContent>
      </Drawer>
    </div>
  );
}
