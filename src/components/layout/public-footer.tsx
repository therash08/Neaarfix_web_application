"use client";

import * as React from "react";
import Link from "next/link";
import { Clock, EnvelopeSimple, MapPin, Phone } from "@phosphor-icons/react";
import { NearfixLogo } from "@/components/brand/nearfix-logo";
import { useLanguage } from "@/components/i18n/language-provider";
import { MOCK_SERVICE_CATEGORIES } from "@/data/mock-services";
import { usePublicShell } from "./public-shell-context";

export function PublicFooter() {
  const { locale, pick } = useLanguage();
  const { openLegalDoc } = usePublicShell();

  return (
    <footer className="border-t border-border-subtle bg-subtle/60 text-fg-secondary">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <NearfixLogo size="md" showBanglaSub />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-fg-secondary">
              {pick(
                "A Sylhet-first home services platform connecting households with coordinated electrical, plumbing, AC, cleaning, carpentry, and appliance care.",
                "সিলেটের বাসাবাড়ির ইলেকট্রিক্যাল, প্লাম্বিং, এসি, ক্লিনিং, কার্পেন্ট্রি ও অ্যাপ্লায়েন্স সার্ভিসের জন্য একটি সমন্বিত প্ল্যাটফর্ম।",
              )}
            </p>
            <p className="mt-3 text-xs text-fg-muted">
              {pick(
                "Launch city: Sylhet City, Bangladesh · Currency: BDT (৳)",
                "লঞ্চ সিটি: সিলেট সিটি, বাংলাদেশ · মুদ্রা: টাকা (৳)",
              )}
            </p>
          </div>

          {/* Service Navigation */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-fg-primary">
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

          {/* Portals & Platform */}
          <div className="md:col-span-2">
            <h2 className="text-sm font-semibold text-fg-primary">
              {pick("Portals & Platform", "পোর্টাল ও প্ল্যাটফর্ম")}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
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
                  href="/#sylhet"
                  className="transition-colors duration-150 hover:text-fg-primary"
                >
                  {pick("Sylhet Areas (Sample)", "সিলেটের এলাকা (নমুনা)")}
                </Link>
              </li>
              <li>
                <Link
                  href="/#faq"
                  className="transition-colors duration-150 hover:text-fg-primary"
                >
                  {pick("FAQ", "সাধারণ প্রশ্ন")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Contact */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-fg-primary">
              {pick("Support & Contact", "সহায়তা ও যোগাযোগ")}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-fg-secondary">
              <li className="flex items-start gap-2.5">
                <Clock
                  size={16}
                  className="mt-0.5 shrink-0 text-fg-muted"
                  aria-hidden={true}
                />
                <span>
                  {pick(
                    "Sat – Thu, 8:00 AM – 9:00 PM (Sylhet)",
                    "শনি – বৃহস্পতি, সকাল ৮টা – রাত ৯টা (সিলেট)",
                  )}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone
                  size={16}
                  className="mt-0.5 shrink-0 text-fg-muted"
                  aria-hidden={true}
                />
                <span className="font-mono text-xs sm:text-sm">
                  +880 9600-000000 ({pick("Sample", "নমুনা")})
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <EnvelopeSimple
                  size={16}
                  className="mt-0.5 shrink-0 text-fg-muted"
                  aria-hidden={true}
                />
                <span>support@nearfix.local</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  size={16}
                  className="mt-0.5 shrink-0 text-fg-muted"
                  aria-hidden={true}
                />
                <span>
                  {pick(
                    "Sylhet City, Sylhet 3100, Bangladesh",
                    "সিলেট সিটি, সিলেট ৩১০০, বাংলাদেশ",
                  )}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border-subtle pt-6 text-xs text-fg-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Nearfix ·{" "}
            {pick("Sylhet, Bangladesh", "সিলেট, বাংলাদেশ")}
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
