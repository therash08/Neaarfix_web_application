"use client";

import * as React from "react";
import {
  ArrowLeft,
  CheckCircle2,
  GitBranch,
  GitCommit,
  Layers,
  Server,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { useLanguage } from "@/components/i18n/language-provider";
import { Badge, Breadcrumbs, LinkButton } from "@/components/ui";
import {
  CURRENT_RELEASE,
  RELEASE_HISTORY,
  type PublicDeploymentInfo,
} from "@/config/release";

export interface UpdatesPageClientProps {
  deployment: PublicDeploymentInfo;
}

const ENV_LABELS: Record<
  PublicDeploymentInfo["environment"],
  { en: string; bn: string; variant: "success" | "warning" | "brand" }
> = {
  production: {
    en: "Vercel Production",
    bn: "Vercel প্রোডাকশন",
    variant: "success",
  },
  preview: {
    en: "Vercel Preview",
    bn: "Vercel প্রিভিউ",
    variant: "warning",
  },
  development: {
    en: "Local Development",
    bn: "লোকাল ডেভেলপমেন্ট",
    variant: "brand",
  },
};

const formatPhaseLabel = (phase: string, lang: "en" | "bn") => {
  if (phase.startsWith("R")) return phase;
  return lang === "bn" ? `ধাপ ${phase}` : `Phase ${phase}`;
};

export function UpdatesPageClient({ deployment }: UpdatesPageClientProps) {
  const { locale, pick } = useLanguage();
  const envMeta = ENV_LABELS[deployment.environment];

  return (
    <div className="bg-canvas text-fg-primary">
      {/* Warm Editorial Top Banner */}
      <section className="border-b border-border-subtle bg-subtle">
        <div className="nf-container pt-8 pb-12 lg:pt-10 lg:pb-16">
          <Breadcrumbs
            items={[
              { label: pick("Home", "হোম"), href: "/" },
              { label: pick("What's New & Updates", "আপডেট ও রিলিজ ইতিহাস") },
            ]}
          />

          <motion.div
            initial={{ opacity: 0.94, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          >
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-border-subtle bg-surface px-3 py-1 text-xs font-medium text-brand-ink">
                <Sparkles className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                <BilingualText
                  en={`${CURRENT_RELEASE.project} Release Tracker`}
                  bn={`${CURRENT_RELEASE.project} রিলিজ ট্র্যাকার`}
                />
              </div>

              <h1 className="nf-h1 mt-4 text-fg-primary">
                <BilingualText
                  en="Platform Updates & Deployment History"
                  bn="প্ল্যাটফর্ম আপডেট ও রিলিজ ইতিহাস"
                />
              </h1>

              <p className="mt-3 text-sm leading-relaxed text-fg-secondary sm:text-base">
                <BilingualText
                  en="Track every verified development phase deployed to NearFix Sylhet—from UI foundation and bilingual support to full marketplace capabilities."
                  bn="NearFix সিলেটে যুক্ত হওয়া প্রতিটি ধাপের পরিবর্তন, নতুন ফিচার ও ডিপ্লয়মেন্ট ভার্সন এখানে যাচাই করতে পারবেন।"
                />
              </p>
            </div>

            <LinkButton
              href="/"
              variant="outline"
              size="md"
              leftIcon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}
            >
              <BilingualText en="Back to Home" bn="হোমে ফিরুন" />
            </LinkButton>
          </motion.div>

          {/* Live Current Deployment Metadata Strip */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-4 shadow-[var(--shadow-xs)]">
              <div className="flex items-center gap-2 text-xs font-semibold text-fg-muted">
                <Layers className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                <BilingualText en="Current Release" bn="বর্তমান ভার্সন" />
              </div>
              <p className="mt-2 font-mono text-xl font-bold text-fg-primary">
                v{CURRENT_RELEASE.version}
              </p>
              <p className="mt-0.5 text-xs font-medium text-brand-ink">
                <BilingualText
                  en={`${formatPhaseLabel(CURRENT_RELEASE.phase, "en")} · ${CURRENT_RELEASE.releaseName}`}
                  bn={`${formatPhaseLabel(CURRENT_RELEASE.phase, "bn")} · ${CURRENT_RELEASE.releaseNameBn}`}
                />
              </p>
            </div>

            <div className="rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-4 shadow-[var(--shadow-xs)]">
              <div className="flex items-center gap-2 text-xs font-semibold text-fg-muted">
                <CheckCircle2
                  className="h-3.5 w-3.5 text-success-fg"
                  aria-hidden="true"
                />
                <BilingualText en="Release Status" bn="রিলিজ অবস্থা" />
              </div>
              <p className="mt-2 text-sm font-bold text-fg-primary">
                <BilingualText
                  en={CURRENT_RELEASE.status}
                  bn={CURRENT_RELEASE.statusBn}
                />
              </p>
              <p className="mt-1 text-xs text-fg-secondary">
                <BilingualText en="Sylhet City, Bangladesh" bn="সিলেট সিটি, বাংলাদেশ" />
              </p>
            </div>

            <div className="rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-4 shadow-[var(--shadow-xs)]">
              <div className="flex items-center gap-2 text-xs font-semibold text-fg-muted">
                <Server className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                <BilingualText en="Environment" bn="ডিপ্লয়মেন্ট এনভায়রনমেন্ট" />
              </div>
              <div className="mt-2.5">
                <Badge variant={envMeta.variant} dot>
                  {pick(envMeta.en, envMeta.bn)}
                </Badge>
              </div>
              {deployment.branch ? (
                <p className="mt-1.5 inline-flex items-center gap-1 font-mono text-[11px] text-fg-muted">
                  <GitBranch className="h-3 w-3" aria-hidden="true" />
                  {deployment.branch}
                </p>
              ) : null}
            </div>

            <div className="rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-4 shadow-[var(--shadow-xs)]">
              <div className="flex items-center gap-2 text-xs font-semibold text-fg-muted">
                <GitCommit className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                <BilingualText en="Git Commit" bn="গিট কমিট" />
              </div>
              {deployment.shortCommitSha ? (
                <>
                  <p className="mt-2 font-mono text-lg font-bold text-fg-primary">
                    {deployment.shortCommitSha}
                  </p>
                  <p className="mt-0.5 text-xs text-fg-muted">
                    <BilingualText
                      en="Verified from Vercel build"
                      bn="Vercel বিল্ড থেকে যাচাইকৃত"
                    />
                  </p>
                </>
              ) : (
                <>
                  <p className="mt-2 font-mono text-sm font-semibold text-fg-secondary">
                    <BilingualText en="Local build" bn="লোকাল বিল্ড" />
                  </p>
                  <p className="mt-0.5 text-xs text-fg-muted">
                    <BilingualText
                      en="Commit SHA appears automatically on Vercel."
                      bn="Vercel ডিপ্লয়মেন্টে কমিট SHA স্বয়ংক্রিয়ভাবে দেখায়।"
                    />
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Release Timeline */}
      <section className="nf-container py-12 lg:py-16">
        <div className="space-y-8">
          {RELEASE_HISTORY.map((entry) => (
            <article
              key={`${entry.version}-${entry.phase}`}
              className="rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border-subtle pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="brand">
                      v{entry.version} · {formatPhaseLabel(entry.phase, "en")}
                    </Badge>
                    <Badge variant="success" dot>
                      {locale === "bn" ? entry.statusBn : entry.status}
                    </Badge>
                  </div>
                  <h2 className="nf-h2 mt-3 text-fg-primary">
                    <BilingualText
                      en={entry.releaseName}
                      bn={entry.releaseNameBn}
                    />
                  </h2>
                </div>
              </div>

              <p className="mt-5 max-w-3xl text-sm leading-relaxed text-fg-secondary sm:text-base">
                <BilingualText en={entry.summary} bn={entry.summaryBn} />
              </p>

              <ul className="mt-6 space-y-3 border-t border-border-subtle pt-6">
                {entry.highlights.map((item) => (
                  <li
                    key={item.en}
                    className="flex items-start gap-3 text-sm leading-relaxed text-fg-primary"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-success-fg"
                      aria-hidden="true"
                    />
                    <BilingualText en={item.en} bn={item.bn} />
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
