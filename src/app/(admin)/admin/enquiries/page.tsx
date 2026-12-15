"use client";

import * as React from "react";
import { ClipboardList, Loader2, RefreshCw } from "lucide-react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { useLanguage } from "@/components/i18n/language-provider";
import { Badge, Button, Card, EmptyState, useToast } from "@/components/ui";

interface AdminEnquiryRow {
  id: string;
  referenceCode: string;
  userFullName: string;
  userEmail: string;
  categorySlug: string | null;
  serviceSlug: string | null;
  areaId: string;
  problemDescription: string;
  preferredNote: string | null;
  status: "OPEN" | "REVIEWED" | "QUOTED" | "CLOSED";
  adminNotes: string | null;
  createdAt: string;
}

const STATUS_OPTIONS: AdminEnquiryRow["status"][] = [
  "OPEN",
  "REVIEWED",
  "QUOTED",
  "CLOSED",
];

export default function AdminEnquiriesPage() {
  const { pick } = useLanguage();
  const { toast } = useToast();
  const [rows, setRows] = React.useState<AdminEnquiryRow[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [updatingId, setUpdatingId] = React.useState<string | null>(null);

  const loadEnquiries = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/enquiries", { credentials: "include" });
      if (res.ok) {
        const data = (await res.json()) as { enquiries?: AdminEnquiryRow[] };
        setRows(data.enquiries ?? []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    void loadEnquiries();
  }, [loadEnquiries]);

  const handleStatusChange = async (
    id: string,
    status: AdminEnquiryRow["status"],
  ) => {
    setUpdatingId(id);
    try {
      const res = await fetch("/api/admin/enquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ id, status }),
      });
      if (res.ok) {
        setRows((prev) =>
          prev.map((r) => (r.id === id ? { ...r, status } : r)),
        );
        toast({
          title: pick("Enquiry status updated", "অনুরোধের অবস্থা হালনাগাদ হয়েছে"),
          description: status,
          variant: "success",
        });
      }
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-border-subtle pb-4">
        <div>
          <BilingualText
            as="h1"
            en="Custom Service Enquiries"
            bn="কাস্টম সেবার অনুরোধসমূহ"
            bothLayout="stacked"
            className="text-2xl font-extrabold text-fg-primary"
            bnClassName="mt-0.5 text-sm font-semibold text-fg-secondary"
          />
          <p className="mt-1 text-xs text-fg-secondary">
            {pick(
              "Incoming customer quote requests and custom household service enquiries submitted from the marketplace.",
              "মার্কেটপ্লেস থেকে গ্রাহকদের পাঠানো কোটেশন ও কাস্টম সেবার অনুরোধসমূহ।",
            )}
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={loadEnquiries}
          leftIcon={<RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />}
        >
          {pick("Refresh", "রিফ্রেশ")}
        </Button>
      </header>

      {loading ? (
        <div className="flex min-h-40 items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-brand" />
        </div>
      ) : rows.length === 0 ? (
        <EmptyState
          icon={<ClipboardList className="h-5 w-5" aria-hidden="true" />}
          title={pick("No custom service enquiries yet", "এখনো কোনো কাস্টম অনুরোধ আসেনি")}
          description={pick(
            "When logged-in customers submit a custom service or quote request on /services, it will appear here with its reference ID.",
            "গ্রাহকরা /services পেজ থেকে কাস্টম সেবার অনুরোধ পাঠালে তা রেফারেন্স আইডিসহ এখানে দেখা যাবে।",
          )}
        />
      ) : (
        <div className="space-y-3">
          {rows.map((row) => (
            <Card key={row.id} className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-brand-ink">
                      {row.referenceCode}
                    </span>
                    <Badge variant={row.status === "OPEN" ? "warning" : "brand"}>
                      {row.status}
                    </Badge>
                    {row.categorySlug ? (
                      <Badge variant="neutral">{row.categorySlug}</Badge>
                    ) : null}
                    <span className="text-xs text-fg-muted">
                      Area: {row.areaId}, Sylhet
                    </span>
                  </div>
                  <p className="text-sm font-medium text-fg-primary">
                    {row.problemDescription}
                  </p>
                  {row.preferredNote ? (
                    <p className="text-xs text-fg-secondary">
                      Note: {row.preferredNote}
                    </p>
                  ) : null}
                  <p className="text-xs text-fg-muted">
                    Customer: {row.userFullName} ({row.userEmail}) ·{" "}
                    {new Date(row.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <label htmlFor={`enq-st-${row.id}`} className="sr-only">
                    Status
                  </label>
                  <select
                    id={`enq-st-${row.id}`}
                    disabled={updatingId === row.id}
                    value={row.status}
                    onChange={(e) =>
                      handleStatusChange(
                        row.id,
                        e.target.value as AdminEnquiryRow["status"],
                      )
                    }
                    className="min-h-10 rounded-[var(--radius-md)] border border-border-default bg-canvas px-3 text-xs font-semibold text-fg-primary"
                  >
                    {STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
