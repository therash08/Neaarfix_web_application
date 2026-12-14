"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Copy,
  EnvelopeSimple,
  Lifebuoy,
  MapPin,
  Phone,
  UserCircle,
} from "@phosphor-icons/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { Breadcrumbs, Button, LinkButton, useToast } from "@/components/ui";
import {
  getFormattedSupportContactText,
  NEARFIX_SUPPORT_CONTACT,
} from "@/data/support-contact";
import { ContactSupportForm } from "./contact-support-form";

type CopiedTarget = "all" | "phone" | "email" | null;

export function ContactPageClient() {
  const { locale, pick } = useLanguage();
  const { toast } = useToast();
  const [copied, setCopied] = React.useState<CopiedTarget>(null);

  const copyValue = async (
    target: Exclude<CopiedTarget, null>,
    text: string,
    labelEn: string,
    labelBn: string,
  ) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(target);
      toast({
        title: pick(`${labelEn} copied`, `${labelBn} কপি হয়েছে`),
        description: text.split("\n")[0],
        variant: "success",
      });
      window.setTimeout(() => {
        setCopied((current) => (current === target ? null : current));
      }, 2500);
    } catch {
      toast({
        title: pick("Could not copy to clipboard", "ক্লিপবোর্ডে কপি করা যায়নি"),
        description: pick(
          "Please select and copy the text manually.",
          "অনুগ্রহ করে লেখাটি সিলেক্ট করে কপি করুন।",
        ),
        variant: "warning",
      });
    }
  };

  return (
    <div className="bg-canvas text-fg-primary">
      <div className="mx-auto max-w-[1280px] px-4 pt-8 pb-20 sm:px-6 lg:px-8 lg:pt-10 lg:pb-24">
        <Breadcrumbs
          items={[
            { label: pick("Home", "হোম"), href: "/" },
            { label: pick("Help & Support", "সহায়তা ও সাপোর্ট"), href: "/support" },
            { label: pick("Contact", "যোগাযোগ") },
          ]}
        />

        {/* Editorial Page Header */}
        <header className="mt-8 border-b border-border-subtle pb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-brand-ink">
            {pick("Contact Nearfix · Sylhet", "Nearfix যোগাযোগ · সিলেট")}
          </p>
          <h1 className="mt-2.5 max-w-[20ch] font-display text-4xl font-medium leading-[1.12] tracking-tight text-fg-primary sm:text-5xl">
            {pick(
              "Speak directly with our Sylhet contact desk.",
              "আমাদের সিলেট যোগাযোগের সাথে সরাসরি কথা বলুন।",
            )}
          </h1>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-fg-secondary">
            {pick(
              "Call, send an email, or prepare a structured inquiry below for home-service bookings, pricing clarity, complaints, or provider onboarding in Sylhet, Bangladesh.",
              "সিলেট, বাংলাদেশে হোম সার্ভিস বুকিং, আনুমানিক মূল্য, অভিযোগ বা প্রোভাইডার হিসেবে যুক্ত হওয়ার জন্য সরাসরি কল, ইমেইল বা নিচের ফর্ম ব্যবহার করুন।",
            )}
          </p>
        </header>

        {/* Main 2-Column Editorial Layout */}
        <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Official Contact Details (Open Hairline Ledger) */}
          <aside
            aria-label={pick("Official contact details", "অফিশিয়াল যোগাযোগের তথ্য")}
            className="space-y-8 lg:col-span-5"
          >
            <div>
              <h2 className="font-display text-2xl font-medium text-fg-primary">
                {pick("Direct contact details", "সরাসরি যোগাযোগের তথ্য")}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
                {pick(
                  "Use click-to-call, click-to-email, or copy the full contact details with one tap.",
                  "এক ক্লিকে কল করুন, ইমেইল পাঠান অথবা সম্পূর্ণ যোগাযোগের তথ্য কপি করে রাখুন।",
                )}
              </p>
            </div>

            <dl className="divide-y divide-border-subtle border-y border-border-subtle">
              {/* Contact person */}
              <div className="flex items-start gap-3.5 py-4">
                <UserCircle
                  size={20}
                  className="mt-0.5 shrink-0 text-brand-ink"
                  aria-hidden={true}
                />
                <div className="min-w-0 flex-1">
                  <dt className="text-xs font-medium text-fg-muted">
                    {pick("Contact person", "যোগাযোগের ব্যক্তি")}
                  </dt>
                  <dd className="mt-0.5 text-base font-semibold text-fg-primary">
                    {locale === "bn"
                      ? NEARFIX_SUPPORT_CONTACT.contactPersonBn
                      : NEARFIX_SUPPORT_CONTACT.contactPerson}
                  </dd>
                  {locale === "bn" ? (
                    <dd className="text-xs text-fg-muted">
                      {NEARFIX_SUPPORT_CONTACT.contactPerson}
                    </dd>
                  ) : null}
                </div>
              </div>

              {/* Phone number */}
              <div className="flex items-start gap-3.5 py-4">
                <Phone
                  size={20}
                  className="mt-0.5 shrink-0 text-brand-ink"
                  aria-hidden={true}
                />
                <div className="min-w-0 flex-1">
                  <dt className="text-xs font-medium text-fg-muted">
                    {pick("Phone number", "ফোন নম্বর")}
                  </dt>
                  <dd className="mt-0.5 flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={NEARFIX_SUPPORT_CONTACT.phoneHref}
                      className="font-mono text-base font-semibold text-fg-primary transition-colors hover:text-brand-ink hover:underline"
                    >
                      {NEARFIX_SUPPORT_CONTACT.phone}
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        copyValue(
                          "phone",
                          NEARFIX_SUPPORT_CONTACT.phone,
                          "Phone number",
                          "ফোন নম্বর",
                        )
                      }
                      className="inline-flex cursor-pointer items-center gap-1 rounded-[var(--radius-sm)] px-2 py-1 text-xs font-medium text-fg-secondary transition-colors hover:bg-subtle hover:text-fg-primary"
                    >
                      {copied === "phone" ? (
                        <Check size={13} className="text-success-fg" aria-hidden={true} />
                      ) : (
                        <Copy size={13} aria-hidden={true} />
                      )}
                      <span>
                        {copied === "phone"
                          ? pick("Copied", "কপি হয়েছে")
                          : pick("Copy", "কপি")}
                      </span>
                    </button>
                  </dd>
                  <dd className="mt-0.5 font-mono text-xs text-fg-muted">
                    {NEARFIX_SUPPORT_CONTACT.phoneIntl}
                  </dd>
                </div>
              </div>

              {/* Email address */}
              <div className="flex items-start gap-3.5 py-4">
                <EnvelopeSimple
                  size={20}
                  className="mt-0.5 shrink-0 text-brand-ink"
                  aria-hidden={true}
                />
                <div className="min-w-0 flex-1">
                  <dt className="text-xs font-medium text-fg-muted">
                    {pick("Email address", "ইমেইল ঠিকানা")}
                  </dt>
                  <dd className="mt-0.5 flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={NEARFIX_SUPPORT_CONTACT.emailHref}
                      className="break-all text-base font-semibold text-fg-primary transition-colors hover:text-brand-ink hover:underline"
                    >
                      {NEARFIX_SUPPORT_CONTACT.email}
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        copyValue(
                          "email",
                          NEARFIX_SUPPORT_CONTACT.email,
                          "Email address",
                          "ইমেইল ঠিকানা",
                        )
                      }
                      className="inline-flex cursor-pointer items-center gap-1 rounded-[var(--radius-sm)] px-2 py-1 text-xs font-medium text-fg-secondary transition-colors hover:bg-subtle hover:text-fg-primary"
                    >
                      {copied === "email" ? (
                        <Check size={13} className="text-success-fg" aria-hidden={true} />
                      ) : (
                        <Copy size={13} aria-hidden={true} />
                      )}
                      <span>
                        {copied === "email"
                          ? pick("Copied", "কপি হয়েছে")
                          : pick("Copy", "কপি")}
                      </span>
                    </button>
                  </dd>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-3.5 py-4">
                <MapPin
                  size={20}
                  className="mt-0.5 shrink-0 text-brand-ink"
                  aria-hidden={true}
                />
                <div className="min-w-0 flex-1">
                  <dt className="text-xs font-medium text-fg-muted">
                    {pick("Location", "অবস্থান")}
                  </dt>
                  <dd className="mt-0.5 text-base font-semibold text-fg-primary">
                    {locale === "bn"
                      ? NEARFIX_SUPPORT_CONTACT.locationBn
                      : NEARFIX_SUPPORT_CONTACT.location}
                  </dd>
                </div>
              </div>
            </dl>

            {/* Primary Click-to-Call, Click-to-Email & Copy All Actions */}
            <div className="flex flex-wrap gap-2.5">
              <a
                href={NEARFIX_SUPPORT_CONTACT.phoneHref}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-[var(--radius-md)] bg-brand px-4 text-sm font-medium text-on-brand transition-colors duration-150 hover:bg-brand-hover"
              >
                <Phone size={15} weight="bold" aria-hidden={true} />
                <span>{pick("Call now", "এখনই কল করুন")}</span>
              </a>

              <a
                href={NEARFIX_SUPPORT_CONTACT.emailHref}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-[var(--radius-md)] border border-border-default bg-surface px-4 text-sm font-medium text-fg-primary transition-colors duration-150 hover:border-border-strong hover:bg-subtle"
              >
                <EnvelopeSimple size={15} aria-hidden={true} />
                <span>{pick("Send email", "ইমেইল পাঠান")}</span>
              </a>

              <Button
                type="button"
                variant="outline"
                size="md"
                leftIcon={
                  copied === "all" ? (
                    <Check size={15} aria-hidden={true} />
                  ) : (
                    <Copy size={15} aria-hidden={true} />
                  )
                }
                onClick={() =>
                  copyValue(
                    "all",
                    getFormattedSupportContactText(locale),
                    "Contact details",
                    "যোগাযোগের তথ্য",
                  )
                }
              >
                {copied === "all"
                  ? pick("Details copied", "তথ্য কপি হয়েছে")
                  : pick("Copy contact details", "যোগাযোগের তথ্য কপি করুন")}
              </Button>
            </div>

            {/* Quiet Help Center cross-link */}
            <div className="border-t border-border-subtle pt-6">
              <div className="flex items-start gap-3">
                <Lifebuoy
                  size={18}
                  className="mt-0.5 shrink-0 text-brand-ink"
                  aria-hidden={true}
                />
                <div className="text-sm text-fg-secondary">
                  <p className="font-medium text-fg-primary">
                    {pick(
                      "Looking for booking or pricing guidance first?",
                      "আগে বুকিং বা মূল্য সংক্রান্ত নির্দেশিকা দেখতে চান?",
                    )}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-fg-secondary">
                    {pick(
                      "Explore booking help, BDT estimate rules, service complaints, provider assistance, and FAQs in the Help Center.",
                      "বুকিং সহায়তা, আনুমানিক মূল্য, অভিযোগ এবং প্রোভাইডার নির্দেশিকার জন্য হেল্প সেন্টার দেখুন।",
                    )}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <LinkButton
                      href="/support"
                      variant="outline"
                      size="sm"
                      rightIcon={<ArrowRight size={13} aria-hidden={true} />}
                    >
                      {pick("Visit Help Center", "হেল্প সেন্টারে যান")}
                    </LinkButton>
                    <Link
                      href="/services"
                      className="text-xs font-medium text-brand-ink underline-offset-4 hover:underline"
                    >
                      {pick("Browse Sylhet services", "সিলেটের সার্ভিস দেখুন")}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Right: Accessible Contact Form */}
          <div className="lg:col-span-7">
            <ContactSupportForm
              heading="Send us a message"
              headingBn="আমাদের বার্তা পাঠান"
              description="Fill in the fields below to prepare a complete message draft with your contact details and optional booking reference."
              descriptionBn="আপনার যোগাযোগের তথ্য এবং প্রযোজ্য ক্ষেত্রে বুকিং রেফারেন্সসহ নিচের ফর্মটি পূরণ করুন।"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
