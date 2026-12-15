"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { CURRENT_RELEASE } from "@/config/release";
import { usePublicShell } from "./public-shell-context";

const QUICK_LINKS = [
  { href: "/", en: "Home", bn: "হোম" },
  { href: "/services", en: "Services", bn: "সেবাসমূহ" },
  { href: "/#how-it-works", en: "How It Works", bn: "কীভাবে কাজ করে" },
  { href: "/technician/apply", en: "Become a Provider", bn: "সেবাদাতা হোন" },
] as const;

const POPULAR_SERVICE_LINKS = [
  { href: "/services/category/ac-repair", en: "AC Servicing & Repair", bn: "এসি সার্ভিসিং ও মেরামত" },
  { href: "/services/category/electrical", en: "Electrical Services", bn: "বৈদ্যুতিক সেবা" },
  { href: "/services/category/plumbing", en: "Plumbing Services", bn: "প্লাম্বিং সেবা" },
  { href: "/services/category/home-cleaning", en: "Home Cleaning", bn: "বাসাবাড়ি পরিষ্কার" },
  { href: "/services/category/appliance-repair", en: "Appliance Repair", bn: "অ্যাপ্লায়েন্স মেরামত" },
] as const;

export function PublicFooter() {
  const { openLegalDoc } = usePublicShell();
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="support-contact"
      className="scroll-mt-20 border-t border-border-subtle bg-[var(--band-dark-bg)] text-[var(--band-dark-fg)]"
    >
      <div className="mx-auto max-w-[1180px] px-4 py-14 sm:px-6 lg:px-9 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 lg:gap-12">
          {/* 1. Brand Information */}
          <div className="md:col-span-4">
            <Link
              href="/"
              aria-label="NearFix Home"
              className="inline-flex rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8DB6FF]"
            >
              <BrandLogo
                variant="full"
                placement="footer"
                surface="light-pill"
              />
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#D6E4FA]">
              <BilingualText
                en="Trusted household maintenance, repair, cleaning, and installation marketplace built for Sylhet City."
                bn="সিলেট সিটির বাসাবাড়ির রক্ষণাবেক্ষণ, মেরামত, ক্লিনিং ও ইনস্টলেশন সেবার নির্ভরযোগ্য মার্কেটপ্লেস।"
              />
            </p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs font-medium text-[#FFFFFF]">
              <MapPin className="h-3.5 w-3.5 text-[#8DB6FF]" aria-hidden="true" />
              <BilingualText en="Sylhet, Bangladesh" bn="সিলেট, বাংলাদেশ" />
            </div>
          </div>

          {/* 2. Quick Links */}
          <div className="md:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.1em] text-[#8DB6FF]">
              <BilingualText
                en="Quick Links"
                bn="দ্রুত লিংক"
                bothLayout="inline"
              />
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#E6EFFB] transition-colors duration-150 hover:text-[#FFFFFF] hover:underline underline-offset-4"
                  >
                    <BilingualText en={item.en} bn={item.bn} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Popular Services */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.1em] text-[#8DB6FF]">
              <BilingualText
                en="Popular Services"
                bn="জনপ্রিয় সেবাসমূহ"
                bothLayout="inline"
              />
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {POPULAR_SERVICE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#E6EFFB] transition-colors duration-150 hover:text-[#FFFFFF] hover:underline underline-offset-4"
                  >
                    <BilingualText en={item.en} bn={item.bn} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Support & Legal */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.1em] text-[#8DB6FF]">
              <BilingualText en="Support" bn="সহায়তা" bothLayout="inline" />
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/support"
                  className="text-[#E6EFFB] transition-colors duration-150 hover:text-[#FFFFFF] hover:underline underline-offset-4"
                >
                  <BilingualText en="Help Center" bn="হেল্প সেন্টার" />
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[#E6EFFB] transition-colors duration-150 hover:text-[#FFFFFF] hover:underline underline-offset-4"
                >
                  <BilingualText en="Contact" bn="যোগাযোগ" />
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openLegalDoc("terms")}
                  className="cursor-pointer text-left text-[#E6EFFB] transition-colors duration-150 hover:text-[#FFFFFF] hover:underline underline-offset-4"
                >
                  <BilingualText
                    en="Terms and Conditions"
                    bn="ব্যবহারের শর্তাবলি"
                  />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openLegalDoc("privacy")}
                  className="cursor-pointer text-left text-[#E6EFFB] transition-colors duration-150 hover:text-[#FFFFFF] hover:underline underline-offset-4"
                >
                  <BilingualText en="Privacy Policy" bn="গোপনীয়তা নীতি" />
                </button>
              </li>
              <li className="pt-1">
                <Link
                  href="/updates"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8DB6FF] transition-colors duration-150 hover:text-[#FFFFFF]"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <BilingualText en="What's New" bn="নতুন কী" />
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Discreet Clickable Version Indicator */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-[#D6E4FA] sm:flex-row sm:items-center">
          <p>
            © {currentYear} {CURRENT_RELEASE.project} ·{" "}
            <BilingualText en="Sylhet, Bangladesh" bn="সিলেট, বাংলাদেশ" />
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/updates"
              className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-white/15 bg-white/6 px-2.5 py-1 font-mono text-[11px] text-[#E6EFFB] transition-colors duration-150 hover:border-white/30 hover:bg-white/10 hover:text-[#FFFFFF]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#6BB88F]" aria-hidden="true" />
              <span>
                {CURRENT_RELEASE.project} v{CURRENT_RELEASE.version} ·{" "}
                {CURRENT_RELEASE.phase.startsWith("R")
                  ? CURRENT_RELEASE.phase
                  : `Phase ${CURRENT_RELEASE.phase}`}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
