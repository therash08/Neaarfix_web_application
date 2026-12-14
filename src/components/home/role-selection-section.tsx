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
      className="border-b border-border-subtle bg-subtle/50"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2
              id="portals-heading"
              className="font-display text-3xl font-medium leading-tight text-fg-primary sm:text-4xl"
            >
              {pick(
                "How would you like to continue?",
                "আপনি কীভাবে এগিয়ে যেতে চান?",
              )}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-fg-secondary sm:text-base">
              {pick(
                "Choose the Nearfix portal tailored to your role—or browse Sylhet home services directly as a guest.",
                "আপনার ভূমিকা অনুযায়ী উপযুক্ত Nearfix পোর্টাল বেছে নিন—অথবা সাইন ইন ছাড়াই সিলেটের সার্ভিসগুলো দেখুন।",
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
                "সাইন ইন ছাড়াই সার্ভিস দেখুন",
              )}
            </span>
            <ArrowRight size={14} aria-hidden={true} />
          </Link>
        </div>

        {/* Prominent Primary Portals: Customer & Service Provider */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* 1. CUSTOMER PORTAL */}
          <article className="flex flex-col justify-between rounded-[var(--radius-lg)] border border-role-customer-border bg-surface p-6 sm:p-7">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center rounded-[var(--radius-sm)] border border-role-customer-border bg-role-customer-bg px-2.5 py-0.5 text-xs font-semibold text-role-customer-fg">
                    {pick("Customer", "কাস্টমার")}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-medium text-fg-primary">
                    {pick(
                      "Book trusted home services",
                      "নির্ভরযোগ্য হোম সার্ভিস বুক করুন",
                    )}
                  </h3>
                </div>
                <CustomerPortalIllustration className="shrink-0" />
              </div>

              <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-fg-secondary">
                {pick(
                  "Request electrical, plumbing, AC, cleaning, carpentry, or appliance visits for your home in Sylhet, save addresses, and follow booking updates.",
                  "সিলেটে আপনার বাসার ইলেকট্রিক্যাল, প্লাম্বিং, এসি, ক্লিনিং, কার্পেন্ট্রি বা অ্যাপ্লায়েন্স সার্ভিস বুক করুন, ঠিকানা সংরক্ষণ করুন এবং কাজের আপডেট দেখুন।",
                )}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border-subtle pt-5">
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
          <article className="flex flex-col justify-between rounded-[var(--radius-lg)] border border-role-provider-border bg-surface p-6 sm:p-7">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center rounded-[var(--radius-sm)] border border-role-provider-border bg-role-provider-bg px-2.5 py-0.5 text-xs font-semibold text-role-provider-fg">
                    {pick("Service Provider", "সার্ভিস প্রোভাইডার")}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-medium text-fg-primary">
                    {pick(
                      "Join Nearfix and manage service jobs",
                      "Nearfix-এ যুক্ত হয়ে সার্ভিস জব পরিচালনা করুন",
                    )}
                  </h3>
                </div>
                <ProviderPortalIllustration className="shrink-0" />
              </div>

              <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-fg-secondary">
                {pick(
                  "For skilled technicians and maintenance professionals in Sylhet to view assigned visits, update job progress, and organize daily schedules.",
                  "সিলেটের দক্ষ টেকনিশিয়ান ও মেইনটেন্যান্স পেশাজীবীদের জন্য—নির্ধারিত কাজ দেখা, কাজের অগ্রগতি আপডেট ও দৈনিক সময়সূচি পরিচালনার পোর্টাল।",
                )}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border-subtle pt-5">
              <LinkButton
                href="/login/provider"
                variant="secondary"
                size="md"
                className="border-role-provider-border bg-role-provider-bg text-role-provider-fg hover:opacity-90"
                rightIcon={<ArrowRight size={15} aria-hidden={true} />}
              >
                {pick("Provider Login", "প্রোভাইডার লগইন")}
              </LinkButton>
              <LinkButton href="/technician/apply" variant="outline" size="md">
                {pick("Apply as a Provider", "প্রোভাইডার হিসেবে আবেদন করুন")}
              </LinkButton>
            </div>
          </article>
        </div>

        {/* 3. ADMIN PORTAL (Restrained, Distinct, Discoverable) + Guest Strip */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <article className="flex flex-col justify-between gap-4 rounded-[var(--radius-lg)] border border-role-admin-border bg-surface/90 p-5 sm:flex-row sm:items-center lg:col-span-8">
            <div className="flex items-start gap-4">
              <AdminPortalIllustration className="hidden shrink-0 sm:block" />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-role-admin-border bg-role-admin-bg px-2 py-0.5 text-xs font-semibold text-role-admin-fg">
                    <ShieldCheck size={13} aria-hidden={true} />
                    {pick("Admin", "অ্যাডমিন")}
                  </span>
                  <h3 className="text-base font-semibold text-fg-primary">
                    {pick(
                      "Manage platform operations",
                      "প্ল্যাটফর্মের কার্যক্রম পরিচালনা করুন",
                    )}
                  </h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-fg-secondary sm:text-sm">
                  {pick(
                    "Internal coordination console for bookings, provider onboarding, and service catalog management. Role separation here is UI-only; server-side authorization will enforce access in production.",
                    "বুকিং সমন্বয়, প্রোভাইডার যাচাই ও সার্ভিস ক্যাটালগ পরিচালনার অভ্যন্তরীণ কনসোল। এটি কেবল UI পোর্টাল—প্রোডাকশনে ব্যাকএন্ড অথোরাইজেশন দ্বারা নিরাপত্তা নিশ্চিত করা হবে।",
                  )}
                </p>
              </div>
            </div>

            <div className="shrink-0">
              <LinkButton
                href="/login/admin"
                variant="outline"
                size="sm"
                className="w-full border-role-admin-border text-role-admin-fg hover:bg-role-admin-bg sm:w-auto"
                rightIcon={<ArrowRight size={14} aria-hidden={true} />}
              >
                {pick("Admin Login", "অ্যাডমিন লগইন")}
              </LinkButton>
            </div>
          </article>

          <div className="flex flex-col justify-between gap-3 rounded-[var(--radius-lg)] border border-dashed border-border-default bg-canvas p-5 lg:col-span-4">
            <div>
              <p className="text-sm font-semibold text-fg-primary">
                {pick("Just exploring?", "আগে দেখে নিতে চান?")}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-fg-secondary">
                {pick(
                  "Review service categories, scope notes, and sample BDT estimates with no account required.",
                  "কোনো অ্যাকাউন্ট ছাড়াই সব সার্ভিস ক্যাটাগরি, কাজের বিবরণ ও আনুমানিক খরচ দেখুন।",
                )}
              </p>
            </div>
            <LinkButton
              href="/services"
              variant="ghost"
              size="sm"
              className="justify-start px-0 text-brand-ink hover:bg-transparent hover:underline"
              rightIcon={<ArrowRight size={14} aria-hidden={true} />}
            >
              {pick(
                "Browse services without signing in",
                "সাইন ইন ছাড়াই সার্ভিস দেখুন",
              )}
            </LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
