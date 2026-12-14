"use client";

import * as React from "react";
import { ShieldCheck, Tag } from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { useTechnicianPortal } from "@/components/technician/technician-portal-context";
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  LinkButton,
  useToast,
} from "@/components/ui";
import { MOCK_SAMPLE_SERVICES } from "@/data/mock-services";
import {
  formatServicePrice,
  PRICING_MODEL_LABELS,
  STANDARD_INSPECTION_FEE_BDT,
} from "@/data/service-pricing";
import { formatBDT } from "@/lib/format";

export default function ProviderPricingPage() {
  const { pick } = useLanguage();
  const { profile, serviceRates, updateServiceRate } = useTechnicianPortal();
  const { toast } = useToast();

  const offeredServices = MOCK_SAMPLE_SERVICES.filter((svc) =>
    profile.offeredServiceIds.includes(svc.id),
  );

  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [minDraft, setMinDraft] = React.useState("");
  const [maxDraft, setMaxDraft] = React.useState("");
  const [feeDraft, setFeeDraft] = React.useState("");
  const [noteDraft, setNoteDraft] = React.useState("");

  const startEditing = (serviceId: string) => {
    const rate = serviceRates[serviceId];
    const svc = MOCK_SAMPLE_SERVICES.find((s) => s.id === serviceId);
    setEditingId(serviceId);
    setMinDraft(String(rate?.minBDT ?? svc?.estimatedMinBDT ?? 600));
    setMaxDraft(String(rate?.maxBDT ?? svc?.estimatedMaxBDT ?? 1200));
    setFeeDraft(String(rate?.inspectionFeeBDT ?? 300));
    setNoteDraft(rate?.note ?? "");
  };

  const handleSaveRate = (event: React.FormEvent, serviceId: string) => {
    event.preventDefault();
    const min = Number(minDraft);
    const max = Number(maxDraft);
    const fee = Number(feeDraft);
    if (!Number.isFinite(min) || min < 100 || !Number.isFinite(max) || max < min) {
      toast({
        title: pick("Check BDT range", "সঠিক টাকার সীমা দিন"),
        description: pick(
          "Maximum labor rate must be at least equal to the minimum (≥ ৳100).",
          "সর্বোচ্চ শ্রমমূল্য সর্বনিম্ন মূল্যের সমান বা বেশি হতে হবে (≥ ৳১০০)।",
        ),
        variant: "error",
      });
      return;
    }
    updateServiceRate(serviceId, {
      minBDT: Math.round(min),
      maxBDT: Math.round(max),
      inspectionFeeBDT: Math.max(0, Math.round(Number.isFinite(fee) ? fee : 300)),
      note: noteDraft.trim(),
    });
    setEditingId(null);
    toast({
      title: pick("Sample rate saved (Demo)", "নমুনা মূল্য সংরক্ষিত হয়েছে (ডেমো)"),
      variant: "success",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <Badge variant="neutral">
            {pick("Demo Rate Sheet · BDT (৳)", "ডেমো মূল্য তালিকা · টাকা (৳)")}
          </Badge>
          <h1 className="mt-2 font-display text-3xl font-medium leading-tight text-fg-primary">
            {pick("Pricing & Labor Rates", "মূল্য ও শ্রম তালিকা")}
          </h1>
          <p className="mt-1 text-sm text-fg-secondary">
            {pick(
              "Review and adjust your illustrative Sylhet labor estimates and diagnostic visit fees.",
              "সিলেটে আপনার সেবার নমুনা শ্রমমূল্য ও পরিদর্শন ফি দেখুন ও সমন্বয় করুন।",
            )}
          </p>
        </div>

        <LinkButton href="/provider/services" variant="outline" size="lg" className="h-11">
          {pick("Manage offered services", "সার্ভিস নির্বাচন করুন")}
        </LinkButton>
      </div>

      {/* Pricing Transparency Rule */}
      <div className="flex items-start gap-3 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/60 p-4 text-xs leading-relaxed text-fg-secondary">
        <ShieldCheck
          size={18}
          className="mt-0.5 shrink-0 text-role-provider-fg"
          aria-hidden={true}
        />
        <p>
          {pick(
            `Starter demo rates cover standard labor only. Standard inspection is ${formatBDT(STANDARD_INSPECTION_FEE_BDT)} and is never billed twice when included in an approved charge. Any materials, spare parts, or extra work require customer approval via Additional Cost Quotation inside Job Details.`,
            `এগুলো সাধারণ শ্রমের নমুনা মূল্য। সাধারণ পরিদর্শন ফি ${formatBDT(STANDARD_INSPECTION_FEE_BDT)}, যা অনুমোদিত চার্জে অন্তর্ভুক্ত থাকলে দুইবার নেওয়া হয় না। অতিরিক্ত পার্টস বা কাজের জন্য জব ডিটেইলস থেকে গ্রাহকের সম্মতি নিন।`,
          )}
        </p>
      </div>

      {offeredServices.length > 0 ? (
        <div className="space-y-4">
          {offeredServices.map((svc) => {
            const rate = serviceRates[svc.id];
            const minBDT = rate?.minBDT ?? svc.estimatedMinBDT;
            const maxBDT = rate?.maxBDT ?? svc.estimatedMaxBDT;
            const feeBDT = rate?.inspectionFeeBDT ?? 300;
            const isEditing = editingId === svc.id;

            return (
              <Card key={svc.id} className="p-5">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-base font-semibold text-fg-primary">
                        {pick(svc.title, svc.titleBn)}
                      </h2>
                      <Badge variant="neutral">
                        {rate?.updatedLabel ?? pick("Sample rate", "নমুনা হার")}
                      </Badge>
                    </div>
                    <p className="text-xs text-fg-secondary">
                      {rate?.note || svc.summary}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-4">
                    <div className="text-left sm:text-right">
                      <p className="text-[11px] text-fg-muted">
                        {pick(
                          PRICING_MODEL_LABELS[svc.pricingModel].en,
                          PRICING_MODEL_LABELS[svc.pricingModel].bn,
                        )}
                      </p>
                      <p className="font-mono text-base font-semibold tabular-nums text-fg-primary">
                        {formatServicePrice(minBDT, maxBDT, svc.pricingModel)}
                      </p>
                      <p className="font-mono text-[11px] text-fg-muted">
                        {pick("Std. inspection:", "পরিদর্শন ফি:")} {formatBDT(feeBDT)}
                      </p>
                    </div>

                    {!isEditing ? (
                      <Button
                        variant="outline"
                        size="md"
                        className="h-10"
                        onClick={() => startEditing(svc.id)}
                      >
                        {pick("Edit sample rate", "সংশোধন")}
                      </Button>
                    ) : null}
                  </div>
                </div>

                {isEditing ? (
                  <form
                    onSubmit={(e) => handleSaveRate(e, svc.id)}
                    className="mt-4 space-y-4 border-t border-border-subtle pt-4"
                  >
                    <div className="grid gap-3 sm:grid-cols-3">
                      <Input
                        label={pick("Minimum labor (৳)", "সর্বনিম্ন শ্রম (৳)")}
                        type="number"
                        min={100}
                        value={minDraft}
                        onChange={(e) => setMinDraft(e.target.value)}
                      />
                      <Input
                        label={pick("Maximum labor (৳)", "সর্বোচ্চ শ্রম (৳)")}
                        type="number"
                        min={100}
                        value={maxDraft}
                        onChange={(e) => setMaxDraft(e.target.value)}
                      />
                      <Input
                        label={pick("Inspection fee (৳)", "পরিদর্শন ফি (৳)")}
                        type="number"
                        min={0}
                        value={feeDraft}
                        onChange={(e) => setFeeDraft(e.target.value)}
                      />
                    </div>
                    <Input
                      label={pick("Scope note", "কাজের পরিধি নোট")}
                      value={noteDraft}
                      onChange={(e) => setNoteDraft(e.target.value)}
                      placeholder={pick(
                        "e.g., Covers standard indoor wash and drain flush",
                        "যেমন: সাধারণ ইনডোর ওয়াশ ও ড্রেইন পরিষ্কার অন্তর্ভুক্ত",
                      )}
                    />
                    <div className="flex flex-wrap justify-end gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="md"
                        onClick={() => setEditingId(null)}
                      >
                        {pick("Cancel", "বাতিল")}
                      </Button>
                      <Button type="submit" size="md">
                        {pick("Save rate (Demo)", "সংরক্ষণ করুন (ডেমো)")}
                      </Button>
                    </div>
                  </form>
                ) : null}
              </Card>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={<Tag size={22} aria-hidden={true} />}
          title={pick("No active services selected", "কোনো সার্ভিস চালু নেই")}
          description={pick(
            "Enable services under My Services first to set sample labor rates.",
            "মূল্য তালিকা দেখতে আগে আমার সার্ভিস থেকে সার্ভিস চালু করুন।",
          )}
          action={
            <LinkButton href="/provider/services" size="sm">
              {pick("Go to My Services", "আমার সার্ভিসে যান")}
            </LinkButton>
          }
        />
      )}
    </div>
  );
}
