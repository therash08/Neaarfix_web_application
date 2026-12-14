"use client";

import * as React from "react";
import { FileArrowUp, FileText, ShieldCheck } from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { useTechnicianPortal } from "@/components/technician/technician-portal-context";
import { Badge, Button, Card, useToast } from "@/components/ui";
import type { VerificationDocStatus } from "@/types/technician";

export default function ProviderVerificationPage() {
  const { pick } = useLanguage();
  const { documents, submitDocumentPreview } = useTechnicianPortal();
  const { toast } = useToast();
  const fileInputRefs = React.useRef<Record<string, HTMLInputElement | null>>(
    {},
  );

  const verifiedCount = documents.filter((d) => d.status === "verified").length;

  const statusMeta: Record<
    VerificationDocStatus,
    { label: string; labelBn: string; variant: "success" | "warning" | "danger" }
  > = {
    verified: {
      label: "Verified (Demo)",
      labelBn: "যাচাইকৃত (ডেমো)",
      variant: "success",
    },
    "pending-review": {
      label: "Pending Desk Review",
      labelBn: "পর্যালোচনা বাকি",
      variant: "warning",
    },
    "action-needed": {
      label: "Action Needed",
      labelBn: "আপডেট প্রয়োজন",
      variant: "danger",
    },
  };

  const handleFileChange = (
    docId: string,
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    submitDocumentPreview(docId, file.name);
    event.target.value = "";
    toast({
      title: pick(
        "Document preview saved locally",
        "ডকুমেন্ট প্রিভিউ লোকাল সেশনে যুক্ত হয়েছে",
      ),
      description: pick(
        `${file.name} queued for simulated Sylhet desk check (no server upload).`,
        `${file.name} সিমুলেটেড সিলেট ডেস্ক পরীক্ষার জন্য যুক্ত হয়েছে (কোনো ফাইল আপলোড হয়নি)।`,
      ),
      variant: "success",
    });
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-border-subtle pb-5">
        <Badge variant={verifiedCount === documents.length ? "success" : "warning"}>
          {verifiedCount}/{documents.length} {pick("verified (Demo)", "টি যাচাইকৃত (ডেমো)")}
        </Badge>
        <h1 className="mt-2 font-display text-3xl font-medium leading-tight text-fg-primary">
          {pick("Verification Profile", "ভেরিফিকেশন প্রোফাইল")}
        </h1>
        <p className="mt-1 text-sm text-fg-secondary">
          {pick(
            "Manage NID, trade certificate, Sylhet residence proof, and tool safety records (local preview only).",
            "জাতীয় পরিচয়পত্র, ট্রেড সনদ, সিলেট ঠিকানা ও টুল নিরাপত্তা প্রিভিউ পরিচালনা করুন।",
          )}
        </p>
      </div>

      {/* Prototype Notice */}
      <div className="flex items-start gap-3 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/60 p-4 text-xs leading-relaxed text-fg-secondary">
        <ShieldCheck
          size={18}
          className="mt-0.5 shrink-0 text-role-provider-fg"
          aria-hidden={true}
        />
        <p>
          {pick(
            "Frontend prototype notice: Selecting a file demonstrates the onboarding & verification workflow locally without transmitting documents or granting live verified status.",
            "ফ্রন্টএন্ড প্রোটোটাইপ: এখান থেকে ফাইল নির্বাচন করলে শুধু লোকাল প্রিভিউ কাজ করে, কোনো নথি সার্ভারে পাঠানো হয় না।",
          )}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {documents.map((doc) => {
          const badge = statusMeta[doc.status];
          return (
            <Card key={doc.id} className="flex flex-col justify-between p-5">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <FileText
                    size={20}
                    className="shrink-0 text-brand"
                    aria-hidden={true}
                  />
                  <Badge variant={badge.variant}>
                    {pick(badge.label, badge.labelBn)}
                  </Badge>
                </div>
                <h2 className="mt-3 text-base font-semibold text-fg-primary">
                  {pick(doc.title, doc.titleBn)}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-fg-secondary">
                  {pick(doc.description, doc.descriptionBn)}
                </p>

                {doc.fileName ? (
                  <p className="mt-3 rounded-[var(--radius-sm)] border border-border-subtle bg-subtle/60 px-2.5 py-1.5 font-mono text-[11px] text-fg-secondary">
                    {doc.fileName}
                  </p>
                ) : null}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-3.5">
                <span className="text-[11px] text-fg-muted">
                  {doc.updatedLabel}
                </span>

                <div>
                  <input
                    ref={(el) => {
                      fileInputRefs.current[doc.id] = el;
                    }}
                    type="file"
                    accept="image/*,.pdf"
                    className="sr-only"
                    aria-label={`Select file preview for ${doc.title}`}
                    onChange={(e) => handleFileChange(doc.id, e)}
                  />
                  <Button
                    variant={
                      doc.status === "action-needed" ? "primary" : "outline"
                    }
                    size="sm"
                    leftIcon={<FileArrowUp size={15} aria-hidden={true} />}
                    onClick={() => fileInputRefs.current[doc.id]?.click()}
                  >
                    {doc.fileName
                      ? pick("Replace preview", "প্রিভিউ বদলান")
                      : pick("Select file preview", "ফাইল প্রিভিউ দিন")}
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
