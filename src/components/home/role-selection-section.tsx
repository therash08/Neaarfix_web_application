"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Compass, ShieldCheck } from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import {
  AdminPortalIllustration,
  CustomerPortalIllustration,
  ProviderPortalIllustration,
} from "@/components/illustrations/nearfix-illustrations";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { LinkButton } from "@/components/ui";

export function RoleSelectionSection() {
  const { pick } = useLanguage();

  return (
    <section
      id="portals"
      aria-labelledby="portals-heading"
      className="border-b border-border-default bg-subtle"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        {/* Editorial Section Header */}
        <ScrollReveal className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-ink">
              {pick("01 — Choose Your Portal", "০১ — প্রবেশের মাধ্যম")}
            </p>
            <h2
              id="portals-heading"
              className="mt-2.5 font-display text-3xl font-medium leading-[1.12] text-fg-primary sm:text-[2.5rem]"
            >
              {pick(
                "How would you like to continue?",
                "আপনি কীভাবে এগিয়ে যেতে চান?",
              )}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-fg-secondary">
            {pick(
              "Three dedicated entrances tailored for Sylhet homeowners, skilled technicians, and platform operations—with full guest access to browse services first.",
              "সিলেটের বাসাবাড়ির গ্রাহক, দক্ষ টেকনিশিয়ান এবং প্ল্যাটফর্ম পরিচালনার জন্য তিনটি আলাদা প্রবেশপথ—অথবা সাইন ইন ছাড়াই সার্ভিস দেখুন।",
            )}
          </p>
        </ScrollReveal>

        {/* Open 3-Column Hairline-Divided Architectural Directory (ZERO Boxed Cards) */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-border-default border-y border-border-default lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          {/* 01 · CUSTOMER PORTAL (Prominent 5 cols) */}
          <ScrollReveal
            as="article"
            delayMs={0}
            className="flex flex-col justify-between py-8 lg:col-span-5 lg:py-10 lg:pr-10"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs font-semibold text-role-customer-fg">
                    01 / {pick("FOR HOUSEHOLDS", "বাসাবাড়ির জন্য")}
                  </span>
                  <h3 className="mt-2.5 font-display text-3xl font-medium leading-tight text-fg-primary">
                    {pick("Customer Login", "কাস্টমার লগইন")}
                  </h3>
                </div>
                <CustomerPortalIllustration className="h-16 w-auto shrink-0" />
              </div>

              <p className="mt-4 max-w-[42ch] text-sm leading-[1.7] text-fg-secondary">
                {pick(
                  "Book trusted home services in Sylhet, save your neighborhood addresses, review transparent BDT estimates, and follow visit updates in one place.",
                  "সিলেটে বাসার প্রয়োজনীয় সার্ভিস বুক করুন, পছন্দের ঠিকানা সংরক্ষণ করুন, আনুমানিক খরচ দেখুন এবং ভিজিটের আপডেট জানুন।",
                )}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <LinkButton
                href="/login/customer"
                size="md"
                rightIcon={<ArrowRight size={15} aria-hidden={true} />}
              >
                {pick("Customer Login", "কাস্টমার লগইন")}
              </LinkButton>
              <LinkButton href="/register" variant="outline" size="md">
                {pick("Create Customer Account", "নতুন অ্যাকাউন্ট খুলুন")}
              </LinkButton>
            </div>
          </ScrollReveal>

          {/* 02 · SERVICE PROVIDER PORTAL (Prominent 4 cols) */}
          <ScrollReveal
            as="article"
            delayMs={80}
            className="flex flex-col justify-between py-8 lg:col-span-4 lg:px-9 lg:py-10"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs font-semibold text-role-provider-fg">
                    02 / {pick("FOR TECHNICIANS", "টেকনিশিয়ানদের জন্য")}
                  </span>
                  <h3 className="mt-2.5 font-display text-2xl font-medium leading-tight text-fg-primary sm:text-[1.75rem]">
                    {pick("Provider Login", "প্রোভাইডার লগইন")}
                  </h3>
                </div>
                <ProviderPortalIllustration className="h-14 w-auto shrink-0" />
              </div>

              <p className="mt-4 text-sm leading-[1.7] text-fg-secondary">
                {pick(
                  "Join Nearfix in Sylhet to receive organized job assignments, confirm schedules, log on-site scope updates, and track completed work.",
                  "সিলেটে নির্ধারিত জব অ্যাসাইনমেন্ট, সময়সূচি এবং কাজের ধাপগুলো মোবাইল থেকেই সহজভাবে পরিচালনা করুন।",
                )}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <LinkButton
                href="/login/provider"
                variant="outline"
                size="md"
                className="border-role-provider-border bg-surface text-role-provider-fg hover:bg-canvas"
                rightIcon={<ArrowRight size={15} aria-hidden={true} />}
              >
                {pick("Provider Login", "প্রোভাইডার লগইন")}
              </LinkButton>
              <Link
                href="/technician/apply"
                className="text-sm font-medium text-fg-primary underline decoration-border-strong underline-offset-4 transition-colors hover:text-brand-ink hover:decoration-brand"
              >
                {pick("Apply as a Provider", "প্রোভাইডার আবেদন")}
              </Link>
            </div>
          </ScrollReveal>

          {/* 03 · ADMIN OPERATIONS (Restrained, Clean, Discoverable 3 cols) */}
          <ScrollReveal
            as="article"
            delayMs={150}
            className="flex flex-col justify-between py-8 lg:col-span-3 lg:py-10 lg:pl-9"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-role-admin-fg">
                  <ShieldCheck size={14} aria-hidden={true} />
                  03 / {pick("ADMIN", "অ্যাডমিন")}
                </span>
                <AdminPortalIllustration className="h-11 w-auto shrink-0" />
              </div>

              <h3 className="mt-3 font-display text-xl font-medium text-fg-primary sm:text-2xl">
                {pick("Admin Login", "অ্যাডমিন লগইন")}
              </h3>

              <p className="mt-3 text-xs leading-[1.7] text-fg-secondary sm:text-sm">
                {pick(
                  "Operations desk for dispatch coordination, verification review, and catalog control. Role separation is UI-only until backend auth is connected.",
                  "ডিসপ্যাচ সমন্বয়, ভেরিফিকেশন ও ক্যাটালগ পরিচালনার ডেস্ক। এটি বর্তমানে UI-ভিত্তিক প্রোটোটাইপ।",
                )}
              </p>
            </div>

            <div className="mt-8">
              <LinkButton
                href="/login/admin"
                variant="outline"
                size="sm"
                rightIcon={<ArrowRight size={14} aria-hidden={true} />}
              >
                {pick("Admin Login", "অ্যাডমিন লগইন")}
              </LinkButton>
            </div>
          </ScrollReveal>
        </div>

        {/* Open Guest Discovery Strip */}
        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-sm sm:flex-row sm:items-center">
          <p className="text-fg-secondary">
            {pick(
              "Just comparing home services and starter BDT estimates first?",
              "আগে সার্ভিস ও টাকায় আনুমানিক খরচ ঘুরে দেখতে চান?",
            )}
          </p>
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 font-medium text-brand-ink transition-colors hover:text-fg-primary"
          >
            <Compass size={16} aria-hidden={true} />
            <span className="underline decoration-brand/40 underline-offset-4 group-hover:decoration-fg-primary">
              {pick(
                "Browse services without signing in",
                "লগইন ছাড়াই সার্ভিস দেখুন",
              )}
            </span>
            <ArrowRight
              size={14}
              className="transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden={true}
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
