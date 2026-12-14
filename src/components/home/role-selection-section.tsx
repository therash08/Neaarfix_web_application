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
import { LinkButton } from "@/components/ui";

export function RoleSelectionSection() {
  const { pick } = useLanguage();

  return (
    <section
      id="portals"
      aria-labelledby="portals-heading"
      className="border-b border-border-subtle bg-canvas"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-brand-ink">
              {pick("Choose Your Entry", "প্রবেশের মাধ্যম")}
            </p>
            <h2
              id="portals-heading"
              className="mt-2 font-display text-3xl font-medium leading-tight text-fg-primary sm:text-[2.25rem]"
            >
              {pick(
                "How would you like to continue?",
                "আপনি কীভাবে এগিয়ে যেতে চান?",
              )}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-fg-secondary sm:text-base">
              {pick(
                "Dedicated portals for Sylhet homeowners, skilled service providers, and platform operations—or explore services freely as a guest.",
                "সিলেটের বাসাবাড়ির গ্রাহক, দক্ষ সার্ভিস প্রোভাইডার ও প্ল্যাটফর্ম পরিচালনার জন্য আলাদা পোর্টাল—অথবা সাইন ইন ছাড়াই সার্ভিস দেখুন।",
              )}
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-brand-ink transition-colors duration-150 hover:text-fg-primary hover:underline"
          >
            <Compass size={16} aria-hidden={true} />
            <span>
              {pick(
                "Browse services without signing in",
                "লগইন ছাড়াই সার্ভিস দেখুন",
              )}
            </span>
            <ArrowRight size={14} aria-hidden={true} />
          </Link>
        </div>

        {/* Asymmetric Primary Portals: Customer (7 cols, warm cream + left royal rule) vs Provider (5 cols, warm beige + top harbor rule) */}
        <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 1. CUSTOMER PORTAL */}
          <article className="flex flex-col justify-between rounded-[var(--radius-lg)] border-l-2 border-brand bg-surface p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
              <div className="max-w-[44ch]">
                <p className="text-xs font-semibold uppercase tracking-[0.09em] text-role-customer-fg">
                  {pick("01 · For Households", "০১ · বাসাবাড়ির জন্য")}
                </p>
                <h3 className="mt-2.5 font-display text-2xl font-medium leading-snug text-fg-primary sm:text-[1.75rem]">
                  {pick(
                    "Customer Login",
                    "কাস্টমার লগইন",
                  )}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-fg-secondary">
                  {pick(
                    "Request electrical, plumbing, AC, cleaning, appliance, or painting visits in Sylhet, save neighborhood addresses, and follow booking updates from one calm workspace.",
                    "সিলেটে আপনার বাসার ইলেকট্রিক্যাল, প্লাম্বিং, এসি, ক্লিনিং, অ্যাপ্লায়েন্স বা পেইন্টিং সার্ভিস বুক করুন, ঠিকানা সংরক্ষণ করুন এবং কাজের আপডেট দেখুন।",
                  )}
                </p>
              </div>
              <CustomerPortalIllustration className="h-16 w-auto shrink-0 self-start" />
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-border-subtle pt-5">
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
          </article>

          {/* 2. SERVICE PROVIDER PORTAL */}
          <article className="flex flex-col justify-between rounded-[var(--radius-lg)] border-t-2 border-accent-secondary bg-subtle p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.09em] text-role-provider-fg">
                    {pick("02 · For Technicians", "০২ · টেকনিশিয়ানদের জন্য")}
                  </p>
                  <h3 className="mt-2.5 font-display text-2xl font-medium leading-snug text-fg-primary">
                    {pick("Service Provider Login", "সার্ভিস প্রোভাইডার লগইন")}
                  </h3>
                </div>
                <ProviderPortalIllustration className="h-14 w-auto shrink-0" />
              </div>

              <p className="mt-3 text-sm leading-relaxed text-fg-secondary">
                {pick(
                  "Manage assigned Sylhet visits, confirm arrival windows, submit scope adjustments, and keep your daily work schedule organized.",
                  "সিলেটের নির্ধারিত ভিজিট পরিচালনা, কাজের অগ্রগতি আপডেট এবং দৈনিক সময়সূচি গুছিয়ে রাখার জন্য ডেডিকেটেড প্রোভাইডার পোর্টাল।",
                )}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-border-subtle pt-5">
              <LinkButton
                href="/login/provider"
                variant="secondary"
                size="md"
                className="bg-surface text-role-provider-fg hover:bg-canvas"
                rightIcon={<ArrowRight size={15} aria-hidden={true} />}
              >
                {pick("Provider Login", "প্রোভাইডার লগইন")}
              </LinkButton>
              <LinkButton href="/technician/apply" variant="ghost" size="md">
                {pick("Apply as a Provider", "প্রোভাইডার আবেদন")}
              </LinkButton>
            </div>
          </article>
        </div>

        {/* Lower Open Hairline-Divided Architectural Band: Restrained Admin Entry + Guest Exploration */}
        <div className="mt-8 grid grid-cols-1 gap-6 border-t border-border-subtle pt-7 lg:grid-cols-12 lg:items-center">
          {/* 3. ADMIN PORTAL (Restrained, Editorial, Discoverable) */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center lg:col-span-8">
            <div className="flex items-start gap-4">
              <AdminPortalIllustration className="hidden h-12 w-auto shrink-0 sm:block" />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.08em] text-role-admin-fg">
                    <ShieldCheck size={14} aria-hidden={true} />
                    {pick("03 · Admin Operations", "০৩ · অ্যাডমিন পরিচালনা")}
                  </span>
                </div>
                <p className="mt-1 max-w-xl text-xs leading-relaxed text-fg-secondary sm:text-sm">
                  {pick(
                    "Internal console for booking coordination, provider onboarding review, and service catalog management. Portal separation is UI-only until backend authorization is connected.",
                    "বুকিং সমন্বয়, প্রোভাইডার যাচাই ও সার্ভিস ক্যাটালগ পরিচালনার কনসোল। এটি কেবল UI পোর্টাল—ব্যাকএন্ড অথোরাইজেশন যুক্ত হলে প্রোডাকশন নিরাপত্তা কার্যকর হবে।",
                  )}
                </p>
              </div>
            </div>

            <div className="shrink-0">
              <LinkButton
                href="/login/admin"
                variant="outline"
                size="sm"
                className="w-full sm:w-auto"
                rightIcon={<ArrowRight size={14} aria-hidden={true} />}
              >
                {pick("Admin Login", "অ্যাডমিন লগইন")}
              </LinkButton>
            </div>
          </div>

          {/* Guest Exploration Strip */}
          <div className="flex flex-col justify-between gap-2 border-t border-border-subtle pt-5 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
            <p className="text-sm font-semibold text-fg-primary">
              {pick("Just browsing first?", "আগে ঘুরে দেখতে চান?")}
            </p>
            <p className="text-xs leading-relaxed text-fg-secondary">
              {pick(
                "Inspect service scope notes and sample BDT estimates across Sylhet without creating an account.",
                "কোনো অ্যাকাউন্ট ছাড়াই সব সার্ভিসের বিবরণ ও আনুমানিক খরচ দেখুন।",
              )}
            </p>
            <Link
              href="/services"
              className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-ink transition-colors duration-150 hover:text-fg-primary hover:underline"
            >
              <span>
                {pick(
                  "Browse services without signing in",
                  "লগইন ছাড়াই সার্ভিস দেখুন",
                )}
              </span>
              <ArrowRight size={13} aria-hidden={true} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
