"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  ClipboardList,
  Loader2,
  LogIn,
  Send,
} from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { useLanguage } from "@/components/i18n/language-provider";
import { usePublicShell } from "@/components/layout/public-shell-context";
import { buttonClasses } from "@/components/ui";
import { DEFAULT_CITY_ID, getAreasByCity } from "@/data/mock-areas";
import { MOCK_SERVICE_CATEGORIES } from "@/data/mock-services";
import type { ServiceCategorySlug } from "@/types/domain";

interface SubmittedEnquiry {
  id: string;
  referenceCode: string;
  categorySlug: string | null;
  serviceSlug: string | null;
  areaId: string;
  problemDescription: string;
  status: string;
  createdAt: string;
}

export interface CustomServiceRequestProps {
  defaultCategorySlug?: ServiceCategorySlug;
  defaultServiceSlug?: string;
  defaultProblem?: string;
  compact?: boolean;
}

export function CustomServiceRequest({
  defaultCategorySlug,
  defaultServiceSlug,
  defaultProblem = "",
  compact = false,
}: CustomServiceRequestProps) {
  const pathname = usePathname();
  const { user, loading: authLoading } = useAuth();
  const { mode, pick } = useLanguage();
  const { selectedAreaId } = usePublicShell();

  const sylhetAreas = React.useMemo(() => getAreasByCity(DEFAULT_CITY_ID), []);

  const [problemDescription, setProblemDescription] = React.useState(defaultProblem);
  const [categorySlug, setCategorySlug] = React.useState<string>(
    defaultCategorySlug ?? "",
  );
  const [areaId, setAreaId] = React.useState<string>(selectedAreaId || "zindabazar");
  const [preferredNote, setPreferredNote] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [createdEnquiry, setCreatedEnquiry] = React.useState<SubmittedEnquiry | null>(null);
  const [myEnquiries, setMyEnquiries] = React.useState<SubmittedEnquiry[]>([]);

  React.useEffect(() => {
    if (defaultProblem) setProblemDescription(defaultProblem);
  }, [defaultProblem]);

  React.useEffect(() => {
    if (selectedAreaId) setAreaId(selectedAreaId);
  }, [selectedAreaId]);

  React.useEffect(() => {
    if (!user) {
      setMyEnquiries([]);
      return;
    }
    fetch("/api/enquiries", { credentials: "include" })
      .then(async (res) => {
        if (!res.ok) return;
        const data = (await res.json()) as { enquiries?: SubmittedEnquiry[] };
        setMyEnquiries(data.enquiries ?? []);
      })
      .catch(() => {});
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || !user) return;
    setErrorMsg(null);

    if (problemDescription.trim().length < 12) {
      setErrorMsg(
        pick(
          "Please describe your service request in at least 12 characters.",
          "অনুগ্রহ করে আপনার প্রয়োজনীয় সেবাটি অন্তত ১২ অক্ষরে বিস্তারিত লিখুন।",
        ),
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          problemDescription: problemDescription.trim(),
          categorySlug: categorySlug || null,
          serviceSlug: defaultServiceSlug || null,
          areaId,
          preferredNote: preferredNote.trim() || null,
        }),
      });
      const data = (await res.json()) as {
        enquiry?: SubmittedEnquiry;
        error?: string;
      };
      if (!res.ok || !data.enquiry) {
        setErrorMsg(
          data.error ??
            pick("Unable to submit enquiry right now.", "অনুরোধ পাঠানো যায়নি।"),
        );
        return;
      }

      setCreatedEnquiry(data.enquiry);
      setMyEnquiries((prev) => [data.enquiry!, ...prev]);
      setProblemDescription("");
      setPreferredNote("");
    } catch {
      setErrorMsg(
        pick("Network error. Please try again.", "নেটওয়ার্ক সমস্যা। আবার চেষ্টা করুন।"),
      );
    } finally {
      setSubmitting(false);
    }
  };

  const loginUrl = `/login/customer?next=${encodeURIComponent(`${pathname || "/services"}#custom-service-request`)}`;

  return (
    <section
      id="custom-service-request"
      aria-labelledby="custom-service-heading"
      className="rounded-[var(--radius-xl)] border border-brand-border/60 bg-gradient-to-br from-[#EFF6FF] via-surface to-surface p-6 shadow-[var(--shadow-sm)] dark:from-[#0F2442]/60 dark:via-surface dark:to-surface sm:p-8"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className={compact ? "lg:col-span-12" : "lg:col-span-5"}>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-wash px-3 py-1 text-xs font-semibold text-brand-ink">
            <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" />
            <BilingualText
              en="Custom Service Enquiry"
              bn="কাস্টম সেবার অনুরোধ"
              bothLayout="inline"
            />
          </span>

          <BilingualText
            as="h2"
            en="Can't Find Your Service?"
            bn="আপনার প্রয়োজনীয় সেবা খুঁজে পাচ্ছেন না?"
            bothLayout="stacked"
            className="mt-3 text-2xl font-extrabold tracking-[-0.02em] text-fg-primary sm:text-[1.75rem]"
            bnClassName="mt-1 text-lg font-semibold text-fg-secondary"
          />

          <p className="mt-3 text-sm leading-relaxed text-fg-secondary">
            <BilingualText
              en="Describe the home task or repair you need in Sylhet. Your enquiry is saved with a reference ID for our coordination desk to review and quote — it is not a confirmed booking until you approve."
              bn="সিলেটে আপনার বাসার যেকোনো কাজ বা মেরামতের বিবরণ পাঠান। একটি রেফারেন্স আইডিসহ আপনার অনুরোধ সংরক্ষিত হবে এবং আপনার সম্মতি ছাড়া কোনো বুকিং নিশ্চিত হবে না।"
            />
          </p>

          {myEnquiries.length > 0 ? (
            <div className="mt-6 rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-fg-muted">
                {pick("Your submitted enquiries", "আপনার পাঠানো অনুরোধসমূহ")} ({myEnquiries.length})
              </p>
              <ul className="mt-2.5 divide-y divide-border-subtle text-xs">
                {myEnquiries.slice(0, 3).map((enq) => (
                  <li key={enq.id} className="py-2 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono font-bold text-brand-ink">
                        {enq.referenceCode}
                      </span>
                      <span className="rounded bg-subtle px-1.5 py-0.5 text-[10px] font-semibold text-fg-secondary">
                        {enq.status}
                      </span>
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-fg-secondary">
                      {enq.problemDescription}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        <div className={compact ? "lg:col-span-12" : "lg:col-span-7"}>
          {createdEnquiry ? (
            <div
              role="status"
              className="rounded-[var(--radius-lg)] border border-emerald-300 bg-emerald-50/90 p-5 text-sm dark:border-emerald-800 dark:bg-emerald-950/60"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
                <div className="space-y-1.5">
                  <p className="font-bold text-emerald-900 dark:text-emerald-200">
                    {pick(
                      "Service enquiry saved successfully",
                      "আপনার সেবার অনুরোধ সফলভাবে সংরক্ষিত হয়েছে",
                    )}
                  </p>
                  <p className="text-xs text-emerald-800 dark:text-emerald-300">
                    {pick("Reference ID:", "রেফারেন্স আইডি:")}{" "}
                    <strong className="font-mono text-sm">
                      {createdEnquiry.referenceCode}
                    </strong>
                  </p>
                  <p className="text-xs leading-relaxed text-emerald-800/90 dark:text-emerald-300/90">
                    {pick(
                      "This is a saved service enquiry for review and quotation—not a confirmed booking. You can submit another request below if needed.",
                      "এটি পর্যালোচনা ও কোটেশনের জন্য সংরক্ষিত অনুরোধ—এখনো নিশ্চিত বুকিং নয়।",
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => setCreatedEnquiry(null)}
                    className="mt-2 inline-flex cursor-pointer text-xs font-semibold text-brand-ink underline"
                  >
                    {pick("Submit another enquiry", "আরেকটি অনুরোধ পাঠান")}
                  </button>
                </div>
              </div>
            </div>
          ) : authLoading ? (
            <div className="flex min-h-40 items-center justify-center rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-6">
              <Loader2 className="h-5 w-5 animate-spin text-brand" />
            </div>
          ) : !user ? (
            <div className="rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-6">
              <p className="text-sm font-bold text-fg-primary">
                <BilingualText
                  en="Sign in required to save your service enquiry"
                  bn="অনুরোধ সংরক্ষণ করতে লগইন প্রয়োজন"
                  bothLayout="stacked"
                  bnClassName="mt-0.5 text-xs font-medium text-fg-secondary"
                />
              </p>
              <p className="mt-2 text-xs leading-relaxed text-fg-secondary">
                {pick(
                  "To protect your contact details and give you a tracked reference ID (NF-ENQ-...), please sign in with your NearFix account first.",
                  "আপনার তথ্য সুরক্ষিত রাখতে এবং ট্র্যাকযোগ্য রেফারেন্স আইডি (NF-ENQ-...) পেতে অনুগ্রহ করে আগে NearFix অ্যাকাউন্টে লগইন করুন।",
                )}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href={loginUrl}
                  className={buttonClasses({ variant: "primary", size: "md", className: "min-h-11" })}
                >
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  <span>{pick("Sign in to submit enquiry", "লগইন করে অনুরোধ পাঠান")}</span>
                </Link>
                <Link
                  href="/register/customer"
                  className={buttonClasses({ variant: "outline", size: "md", className: "min-h-11" })}
                >
                  <span>{pick("Create free account", "নতুন অ্যাকাউন্ট খুলুন")}</span>
                </Link>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-5 sm:p-6"
            >
              {errorMsg ? (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-[var(--radius-md)] border border-danger-border bg-danger-bg px-3.5 py-2.5 text-xs text-danger-fg"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              ) : null}

              <div>
                <label
                  htmlFor="enq-problem"
                  className="mb-1.5 block text-xs font-semibold text-fg-primary"
                >
                  <BilingualText
                    en="Describe the service or household problem *"
                    bn="প্রয়োজনীয় সেবা বা বাসার সমস্যার বিবরণ লিখুন *"
                    bothLayout="inline"
                  />
                </label>
                <textarea
                  id="enq-problem"
                  rows={3}
                  required
                  value={problemDescription}
                  onChange={(e) => setProblemDescription(e.target.value)}
                  placeholder={pick(
                    "e.g. Need overhead water tank cleaning and float switch check in Ambarkhana...",
                    "যেমন: আম্বরখানায় ছাদের পানির ট্যাংক পরিষ্কার ও ফ্লোট সুইচ পরীক্ষা করাতে চাই...",
                  )}
                  className="w-full rounded-[var(--radius-md)] border border-border-default bg-canvas p-3 text-sm text-fg-primary focus:border-brand focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enq-category"
                    className="mb-1.5 block text-xs font-semibold text-fg-primary"
                  >
                    {pick("Relevant category (optional)", "সংশ্লিষ্ট বিভাগ (ঐচ্ছিক)")}
                  </label>
                  <select
                    id="enq-category"
                    value={categorySlug}
                    onChange={(e) => setCategorySlug(e.target.value)}
                    className="min-h-11 w-full rounded-[var(--radius-md)] border border-border-default bg-canvas px-3 text-sm text-fg-primary focus:border-brand focus:outline-none"
                  >
                    <option value="">
                      {pick("Not sure / General", "নিশ্চিত নই / সাধারণ")}
                    </option>
                    {MOCK_SERVICE_CATEGORIES.map((cat) => (
                      <option key={cat.slug} value={cat.slug}>
                        {mode === "bn" ? cat.nameBn : cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enq-area"
                    className="mb-1.5 block text-xs font-semibold text-fg-primary"
                  >
                    {pick("Sylhet neighborhood *", "সিলেটের এলাকা *")}
                  </label>
                  <select
                    id="enq-area"
                    value={areaId}
                    onChange={(e) => setAreaId(e.target.value)}
                    className="min-h-11 w-full rounded-[var(--radius-md)] border border-border-default bg-canvas px-3 text-sm text-fg-primary focus:border-brand focus:outline-none"
                  >
                    {sylhetAreas.map((area) => (
                      <option key={area.id} value={area.id}>
                        {mode === "bn"
                          ? `${area.nameBn}, সিলেট`
                          : `${area.name}, Sylhet`}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="enq-note"
                  className="mb-1.5 block text-xs font-semibold text-fg-primary"
                >
                  {pick("Preferred timing or access note (optional)", "পছন্দের সময় বা অতিরিক্ত নোট (ঐচ্ছিক)")}
                </label>
                <input
                  id="enq-note"
                  type="text"
                  value={preferredNote}
                  onChange={(e) => setPreferredNote(e.target.value)}
                  placeholder={pick("e.g. Weekend morning preferred", "যেমন: শুক্রবার সকালের দিকে সুবিধাজনক")}
                  className="min-h-11 w-full rounded-[var(--radius-md)] border border-border-default bg-canvas px-3 text-sm text-fg-primary focus:border-brand focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-[11px] text-fg-muted">
                  {pick(
                    `Submitting as ${user.fullName} (${user.email})`,
                    `${user.fullName} হিসেবে অনুরোধ পাঠানো হচ্ছে`,
                  )}
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className={buttonClasses({ variant: "primary", size: "md", className: "min-h-11 px-5" })}
                >
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{pick("Submit Service Enquiry", "সেবার অনুরোধ পাঠান")}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
