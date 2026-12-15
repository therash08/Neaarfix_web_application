"use client";

import * as React from "react";
import Link from "next/link";
import {
  EnvelopeSimple,
  MapPin,
  Phone,
  UserCircle,
} from "@phosphor-icons/react";
import { NearfixLogo } from "@/components/brand/nearfix-logo";
import { useLanguage } from "@/components/i18n/language-provider";
import { MOCK_SERVICE_CATEGORIES } from "@/data/mock-services";
import { NEARFIX_SUPPORT_CONTACT } from "@/data/support-contact";
import { usePublicShell } from "./public-shell-context";

export function PublicFooter() {
  const { locale, pick } = useLanguage();
  const { openLegalDoc } = usePublicShell();

  return (
    <footer
      id="support-contact"
      className="scroll-mt-16 border-t border-border-default bg-canvas text-fg-secondary"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <NearfixLogo size="md" showBanglaSub />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-fg-secondary">
              {pick(
                "A Sylhet-first home services platform connecting households with coordinated electrical, plumbing, AC, cleaning, carpentry, and appliance care.",
                "সিলেটের বাসাবাড়ির ইলেকট্রিক্যাল, প্লাম্বিং, এসি, ক্লিনিং, কার্পেন্ট্রি ও অ্যাপ্লায়েন্স সার্ভিসের জন্য একটি সমন্বিত প্ল্যাটফর্ম।",
              )}
            </p>
            <p className="mt-4 text-xs text-fg-muted">
              {pick(
                "Launch city: Sylhet City, Bangladesh · Currency: BDT (৳)",
                "লঞ্চ সিটি: সিলেট সিটি, বাংলাদেশ · মুদ্রা: টাকা (৳)",
              )}
            </p>
          </div>

          {/* Service Navigation */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-fg-primary">
              {pick("Services", "সার্ভিসসমূহ")}
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm md:grid-cols-1">
              <li>
                <Link
                  href="/services"
                  className="text-fg-secondary transition-colors duration-150 hover:text-fg-primary"
                >
                  {pick("All Home Services", "সকল হোম সার্ভিস")}
                </Link>
              </li>
              {MOCK_SERVICE_CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/services/category/${category.slug}`}
                    className="text-fg-secondary transition-colors duration-150 hover:text-fg-primary"
                  >
                    {locale === "bn" ? category.nameBn : category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform & Portals */}
          <div className="md:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-fg-primary">
              {pick("Platform", "প্ল্যাটফর্ম")}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/#overview"
                  className="transition-colors duration-150 hover:text-fg-primary"
                >
                  {pick("Overview", "পরিচিতি")}
                </Link>
              </li>
              <li>
                <Link
                  href="/#how-it-works"
                  className="transition-colors duration-150 hover:text-fg-primary"
                >
                  {pick("How It Works", "কীভাবে কাজ করে")}
                </Link>
              </li>
              <li>
                <Link
                  href="/#why-nearfix"
                  className="transition-colors duration-150 hover:text-fg-primary"
                >
                  {pick("About Nearfix", "আমাদের সম্পর্কে")}
                </Link>
              </li>
              <li>
                <Link
                  href="/#sylhet"
                  className="transition-colors duration-150 hover:text-fg-primary"
                >
                  {pick("Sylhet Areas (Sample)", "সিলেটের এলাকা (নমুনা)")}
                </Link>
              </li>
              <li>
                <Link
                  href="/login/customer"
                  className="transition-colors duration-150 hover:text-fg-primary"
                >
                  {pick("Customer Login", "কাস্টমার লগইন")}
                </Link>
              </li>
              <li>
                <Link
                  href="/login/provider"
                  className="transition-colors duration-150 hover:text-fg-primary"
                >
                  {pick("Provider Login", "প্রোভাইডার লগইন")}
                </Link>
              </li>
              <li>
                <Link
                  href="/login/admin"
                  className="transition-colors duration-150 hover:text-fg-primary"
                >
                  {pick("Admin Login", "অ্যাডমিন লগইন")}
                </Link>
              </li>
              <li>
                <Link
                  href="/technician/apply"
                  className="transition-colors duration-150 hover:text-fg-primary"
                >
                  {pick("Apply as a Provider", "প্রোভাইডার আবেদন")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Contact (Centralized Approved Contact) */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-fg-primary">
              {pick("Support & Contact", "সহায়তা ও যোগাযোগ")}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-fg-secondary">
              <li className="flex items-start gap-2.5">
                <UserCircle
                  size={16}
                  className="mt-0.5 shrink-0 text-brand-ink"
                  aria-hidden={true}
                />
                <span>
                  <span className="font-medium text-fg-primary">
                    {locale === "bn"
                      ? NEARFIX_SUPPORT_CONTACT.contactPersonBn
                      : NEARFIX_SUPPORT_CONTACT.contactPerson}
                  </span>
                  <span className="block text-xs text-fg-muted">
                    {pick("Sylhet Support Contact", "সিলেট সাপোর্ট যোগাযোগ")}
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone
                  size={16}
                  className="mt-0.5 shrink-0 text-fg-muted"
                  aria-hidden={true}
                />
                <a
                  href={NEARFIX_SUPPORT_CONTACT.phoneHref}
                  className="font-mono text-xs text-fg-primary transition-colors duration-150 hover:text-brand-ink hover:underline sm:text-sm"
                >
                  {NEARFIX_SUPPORT_CONTACT.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <EnvelopeSimple
                  size={16}
                  className="mt-0.5 shrink-0 text-fg-muted"
                  aria-hidden={true}
                />
                <a
                  href={NEARFIX_SUPPORT_CONTACT.emailHref}
                  className="break-all text-fg-primary transition-colors duration-150 hover:text-brand-ink hover:underline"
                >
                  {NEARFIX_SUPPORT_CONTACT.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  size={16}
                  className="mt-0.5 shrink-0 text-fg-muted"
                  aria-hidden={true}
                />
                <span>
                  {locale === "bn"
                    ? NEARFIX_SUPPORT_CONTACT.locationBn
                    : NEARFIX_SUPPORT_CONTACT.location}
                </span>
              </li>
              <li className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-border-subtle pt-3 text-xs font-medium">
                <Link
                  href="/support"
                  className="text-brand-ink transition-colors duration-150 hover:underline underline-offset-4"
                >
                  {pick("Help Center", "হেল্প সেন্টার")}
                </Link>
                <Link
                  href="/contact"
                  className="text-brand-ink transition-colors duration-150 hover:underline underline-offset-4"
                >
                  {pick("Contact Page", "যোগাযোগ পেজ")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border-subtle pt-6 text-xs text-fg-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Nearfix ·{" "}
            {locale === "bn"
              ? NEARFIX_SUPPORT_CONTACT.locationBn
              : NEARFIX_SUPPORT_CONTACT.location}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => openLegalDoc("privacy")}
              className="cursor-pointer transition-colors duration-150 hover:text-fg-primary"
            >
              {pick("Privacy Policy", "গোপনীয়তা নীতি")}
            </button>
            <button
              type="button"
              onClick={() => openLegalDoc("terms")}
              className="cursor-pointer transition-colors duration-150 hover:text-fg-primary"
            >
              {pick("Terms of Service", "ব্যবহারের শর্তাবলি")}
            </button>
            <button
              type="button"
              onClick={() => openLegalDoc("guidelines")}
              className="cursor-pointer transition-colors duration-150 hover:text-fg-primary"
            >
              {pick("Service Guidelines", "সার্ভিস নির্দেশিকা")}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
