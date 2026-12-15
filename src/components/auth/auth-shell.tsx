"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "@phosphor-icons/react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { useLanguage } from "@/components/i18n/language-provider";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import {
  AdminPortalIllustration,
  CustomerPortalIllustration,
  ProviderPortalIllustration,
} from "@/components/illustrations/nearfix-illustrations";
import { ThemeSwitcher } from "@/components/theme/theme-switcher";
import {
  Button,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui";
import { cn } from "@/lib/cn";

export type AuthPortalRole = "customer" | "provider" | "admin";

export interface AuthShellProps {
  children: React.ReactNode;
  role?: AuthPortalRole;
  eyebrow?: string;
  eyebrowBn?: string;
  panelTitle?: string;
  panelTitleBn?: string;
  panelDescription?: string;
  panelDescriptionBn?: string;
  imageSrc?: string;
  imageAlt?: string;
  imageAltBn?: string;
  wideForm?: boolean;
}

type LegalTopic = "terms" | "privacy";

const ROLE_SWITCH_ITEMS: Array<{
  role: AuthPortalRole;
  href: string;
  en: string;
  bn: string;
}> = [
  { role: "customer", href: "/login/customer", en: "Customer", bn: "কাস্টমার" },
  { role: "provider", href: "/login/provider", en: "Provider", bn: "প্রোভাইডার" },
  { role: "admin", href: "/login/admin", en: "Admin", bn: "অ্যাডমিন" },
];

export function AuthShell({
  children,
  role = "customer",
  eyebrow = "Nearfix Account · Prototype",
  eyebrowBn = "Nearfix অ্যাকাউন্ট · প্রোটোটাইপ",
  panelTitle = "Home care in Sylhet, organized simply.",
  panelTitleBn = "সিলেটের ঘরের যত্ন, সহজ ও সুশৃঙ্খল।",
  panelDescription = "Track bookings, manage sample Sylhet addresses, and stay informed from request to wrap-up.",
  panelDescriptionBn = "বুকিং ট্র্যাক করুন, সিলেটের ঠিকানা সংরক্ষণ করুন এবং প্রতিটি ধাপের আপডেট পান।",
  imageSrc = "/images/home/hero-technician.jpg",
  imageAlt = "Home service technician inspecting an air conditioner in a sunlit living room",
  imageAltBn,
  wideForm = false,
}: AuthShellProps) {
  const { pick } = useLanguage();
  const [legalOpen, setLegalOpen] = React.useState<LegalTopic | null>(null);

  const legalDocs: Record<
    LegalTopic,
    { title: string; subtitle: string; items: string[] }
  > = {
    terms: {
      title: pick(
        "Terms of Service (Prototype Notice)",
        "ব্যবহারের শর্তাবলি (প্রোটোটাইপ বিজ্ঞপ্তি)",
      ),
      subtitle: pick(
        "Operating principles for Nearfix customer, provider, and admin UI prototypes.",
        "Nearfix কাস্টমার, প্রোভাইডার ও অ্যাডমিন UI প্রোটোটাইপের নীতিমালা।",
      ),
      items: [
        pick(
          "All authentication pages operate strictly in frontend-only simulated mode.",
          "সব লগইন ও নিবন্ধন পেজ কেবল ফ্রন্টএন্ড প্রোটোটাইপ হিসেবে কাজ করে।",
        ),
        pick(
          "No real user credentials, sessions, or administrative permissions are enforced yet—backend authentication and authorization will be built in a future phase.",
          "এখনো কোনো প্রকৃত পাসওয়ার্ড, সেশন বা অ্যাডমিন অনুমতি সংরক্ষণ করা হয় না—ভবিষ্যৎ ধাপে ব্যাকএন্ড অথেন্টিকেশন ও অথোরাইজেশন যুক্ত হবে।",
        ),
        pick(
          "Sylhet neighborhood options shown across Nearfix are initial sample locations and do not guarantee live technician coverage.",
          "সিলেটের দেখানো এলাকাগুলো প্রাথমিক নমুনা—তাৎক্ষণিক টেকনিশিয়ান উপস্থিতি নিশ্চিত করে না।",
        ),
      ],
    },
    privacy: {
      title: pick(
        "Privacy Policy (Prototype Notice)",
        "গোপনীয়তা নীতি (প্রোটোটাইপ বিজ্ঞপ্তি)",
      ),
      subtitle: pick(
        "How browser inputs are handled during this frontend preview.",
        "এই ফ্রন্টএন্ড প্রিভিউতে ব্রাউজারের তথ্য যেভাবে পরিচালিত হয়।",
      ),
      items: [
        pick(
          "Passwords entered in simulated forms are cleared immediately and never stored in localStorage, sessionStorage, or any external server.",
          "প্রোটোটাইপ ফর্মে দেওয়া পাসওয়ার্ড কোথাও সংরক্ষণ বা পাঠানো হয় না।",
        ),
        pick(
          "Phone verification and OTP steps are simulated locally; no SMS messages are sent.",
          "ফোন ভেরিফিকেশন ও ওটিপি সম্পূর্ণ সিমুলেটেড—কোনো প্রকৃত এসএমএস পাঠানো হয় না।",
        ),
        pick(
          "Only your Light/Dark/System theme and English/Bangla language preferences are stored locally in your browser.",
          "কেবল আপনার থিম এবং ভাষা (EN/বাংলা) পছন্দ ব্রাউজারে সংরক্ষিত থাকে।",
        ),
      ],
    },
  };

  const roleBadgeClass =
    role === "provider"
      ? "border-role-provider-border bg-role-provider-bg text-role-provider-fg"
      : role === "admin"
        ? "border-role-admin-border bg-role-admin-bg text-role-admin-fg"
        : "border-role-customer-border bg-role-customer-bg text-role-customer-fg";

  const formCardBorder =
    role === "provider"
      ? "border-role-provider-border"
      : role === "admin"
        ? "border-role-admin-border"
        : "border-border-subtle";

  const resolvedImageAlt = imageAltBn ? pick(imageAlt, imageAltBn) : imageAlt;

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-fg-primary">
      <a
        href="#auth-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-[var(--radius-md)] focus:bg-brand focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-on-brand"
      >
        {pick("Skip to form", "ফর্মে যান")}
      </a>

      {/* Branded Top Header with Portal Switcher + Language + Theme */}
      <header className="border-b border-border-subtle bg-canvas/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-5">
            <Link
              href="/"
              aria-label={pick("NearFix home", "NearFix হোম")}
              className="shrink-0"
            >
              <BrandLogo variant="compact" placement="auth" />
            </Link>

            <nav
              aria-label={pick("Switch login portal", "লগইন পোর্টাল পরিবর্তন")}
              className="hidden items-center gap-1 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/80 p-0.5 md:flex"
            >
              {ROLE_SWITCH_ITEMS.map((item) => {
                const active = item.role === role;
                return (
                  <Link
                    key={item.role}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "rounded-[var(--radius-sm)] px-2.5 py-1 text-xs font-medium transition-colors duration-150",
                      active
                        ? "bg-surface text-fg-primary shadow-[var(--shadow-xs)]"
                        : "text-fg-muted hover:text-fg-primary",
                    )}
                  >
                    {pick(item.en, item.bn)}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeSwitcher variant="compact" />
            <Link
              href="/"
              className="hidden items-center gap-1.5 rounded-[var(--radius-md)] border border-border-default bg-surface px-3 py-1.5 text-xs font-medium text-fg-secondary transition-colors duration-150 hover:border-border-strong hover:text-fg-primary sm:inline-flex"
            >
              <ArrowLeft size={14} aria-hidden={true} />
              <span>{pick("Back to home", "হোমে ফিরুন")}</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content: Restrained Operations Layout for Admin, Editorial Split for Customer & Provider */}
      {role === "admin" ? (
        <main
          id="auth-main"
          className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col items-center justify-center px-4 py-10 sm:px-6 lg:px-8"
        >
          <div className="w-full max-w-lg">
            {/* Mobile compact role switcher */}
            <nav
              aria-label={pick("Switch login portal", "লগইন পোর্টাল পরিবর্তন")}
              className="mb-4 grid grid-cols-3 gap-1 rounded-[var(--radius-md)] border border-border-subtle bg-subtle p-1 md:hidden"
            >
              {ROLE_SWITCH_ITEMS.map((item) => {
                const active = item.role === role;
                return (
                  <Link
                    key={item.role}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "rounded-[var(--radius-sm)] py-1.5 text-center text-xs font-medium transition-colors duration-150",
                      active
                        ? "bg-surface text-fg-primary shadow-[var(--shadow-xs)]"
                        : "text-fg-muted hover:text-fg-primary",
                    )}
                  >
                    {pick(item.en, item.bn)}
                  </Link>
                );
              })}
            </nav>

            <div className="mb-5 flex items-center justify-between gap-4 rounded-[var(--radius-lg)] border border-role-admin-border bg-role-admin-bg/70 px-5 py-4">
              <div>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2 py-0.5 text-[11px] font-semibold",
                    roleBadgeClass,
                  )}
                >
                  <ShieldCheck size={13} aria-hidden={true} />
                  {pick(eyebrow, eyebrowBn)}
                </span>
                <p className="mt-2 font-display text-xl font-medium text-fg-primary">
                  {pick(panelTitle, panelTitleBn)}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-fg-secondary">
                  {pick(panelDescription, panelDescriptionBn)}
                </p>
              </div>
              <AdminPortalIllustration className="hidden shrink-0 sm:block" />
            </div>

            <div
              className={cn(
                "rounded-[var(--radius-xl)] border bg-surface p-6 sm:p-8",
                formCardBorder,
              )}
            >
              {children}
            </div>

            <div className="mt-5 flex flex-col items-center justify-between gap-2 text-center text-xs text-fg-muted sm:flex-row sm:text-left">
              <span>
                {pick(
                  "Frontend UI prototype · Nearfix Sylhet Operations",
                  "ফ্রন্টএন্ড প্রোটোটাইপ · Nearfix সিলেট অপারেশনস",
                )}
              </span>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/support"
                  className="underline-offset-2 hover:text-fg-primary hover:underline"
                >
                  {pick("Support", "সহায়তা")}
                </Link>
                <Link
                  href="/contact"
                  className="underline-offset-2 hover:text-fg-primary hover:underline"
                >
                  {pick("Contact", "যোগাযোগ")}
                </Link>
                <button
                  type="button"
                  onClick={() => setLegalOpen("terms")}
                  className="cursor-pointer underline-offset-2 hover:text-fg-primary hover:underline"
                >
                  {pick("Terms", "শর্তাবলি")}
                </button>
                <button
                  type="button"
                  onClick={() => setLegalOpen("privacy")}
                  className="cursor-pointer underline-offset-2 hover:text-fg-primary hover:underline"
                >
                  {pick("Privacy", "গোপনীয়তা")}
                </button>
              </div>
            </div>
          </div>
        </main>
      ) : (
        <main
          id="auth-main"
          className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col px-4 py-8 sm:px-6 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8 lg:py-12"
        >
          {/* Left Editorial Photography + Role Illustration Panel (Desktop) */}
          <aside className="hidden lg:col-span-5 lg:flex lg:flex-col lg:gap-5">
            <figure
              className={cn(
                "overflow-hidden rounded-[var(--radius-lg)] border bg-surface",
                formCardBorder,
              )}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-subtle">
                <Image
                  src={imageSrc}
                  alt={resolvedImageAlt}
                  fill
                  priority
                  sizes="42vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="border-t border-border-subtle p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span
                      className={cn(
                        "inline-flex items-center rounded-[var(--radius-sm)] border px-2 py-0.5 text-[11px] font-semibold",
                        roleBadgeClass,
                      )}
                    >
                      {pick(eyebrow, eyebrowBn)}
                    </span>
                    <h2 className="mt-3 font-display text-2xl font-medium leading-snug text-fg-primary">
                      {pick(panelTitle, panelTitleBn)}
                    </h2>
                  </div>
                  {role === "provider" ? (
                    <ProviderPortalIllustration className="h-14 shrink-0" />
                  ) : (
                    <CustomerPortalIllustration className="h-14 shrink-0" />
                  )}
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-fg-secondary">
                  {pick(panelDescription, panelDescriptionBn)}
                </p>
              </figcaption>
            </figure>

            <div className="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-border-subtle bg-subtle/70 p-4 text-xs leading-relaxed text-fg-secondary">
              <ShieldCheck
                size={17}
                className="mt-0.5 shrink-0 text-brand"
                aria-hidden={true}
              />
              <p>
                <strong className="font-medium text-fg-primary">
                  {pick(
                    "Simulated authentication UI:",
                    "সিমুলেটেড লগইন প্রোটোটাইপ:",
                  )}
                </strong>{" "}
                {pick(
                  "No passwords are saved, no live session is created, and no real SMS messages are sent during this frontend stage.",
                  "এই ফ্রন্টএন্ড ধাপে কোনো পাসওয়ার্ড সংরক্ষণ, লাইভ সেশন তৈরি বা প্রকৃত এসএমএস পাঠানো হয় না।",
                )}
              </p>
            </div>
          </aside>

          {/* Right Focused Form Column */}
          <div
            className={cn(
              "mx-auto w-full lg:col-span-7",
              wideForm ? "max-w-xl" : "max-w-md",
            )}
          >
            {/* Mobile compact role switcher */}
            <nav
              aria-label={pick("Switch login portal", "লগইন পোর্টাল পরিবর্তন")}
              className="mb-4 grid grid-cols-3 gap-1 rounded-[var(--radius-md)] border border-border-subtle bg-subtle p-1 md:hidden"
            >
              {ROLE_SWITCH_ITEMS.map((item) => {
                const active = item.role === role;
                return (
                  <Link
                    key={item.role}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "rounded-[var(--radius-sm)] py-1.5 text-center text-xs font-medium transition-colors duration-150",
                      active
                        ? "bg-surface text-fg-primary shadow-[var(--shadow-xs)]"
                        : "text-fg-muted hover:text-fg-primary",
                    )}
                  >
                    {pick(item.en, item.bn)}
                  </Link>
                );
              })}
            </nav>

            <div
              className={cn(
                "rounded-[var(--radius-xl)] border bg-surface p-5 sm:p-8",
                formCardBorder,
              )}
            >
              {children}
            </div>

            {/* Prototype & Legal Footer */}
            <div className="mt-5 flex flex-col items-center justify-between gap-2 text-center text-xs text-fg-muted sm:flex-row sm:text-left">
              <span>
                {pick(
                  "Simulated frontend auth preview · Nearfix Sylhet",
                  "ফ্রন্টএন্ড প্রোটোটাইপ · Nearfix সিলেট",
                )}
              </span>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/support"
                  className="underline-offset-2 hover:text-fg-primary hover:underline"
                >
                  {pick("Help & Support", "সহায়তা")}
                </Link>
                <Link
                  href="/contact"
                  className="underline-offset-2 hover:text-fg-primary hover:underline"
                >
                  {pick("Contact", "যোগাযোগ")}
                </Link>
                <button
                  type="button"
                  onClick={() => setLegalOpen("terms")}
                  className="cursor-pointer underline-offset-2 hover:text-fg-primary hover:underline"
                >
                  {pick("Terms of Service", "শর্তাবলি")}
                </button>
                <button
                  type="button"
                  onClick={() => setLegalOpen("privacy")}
                  className="cursor-pointer underline-offset-2 hover:text-fg-primary hover:underline"
                >
                  {pick("Privacy Policy", "গোপনীয়তা নীতি")}
                </button>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* Legal Info Dialog */}
      <Dialog
        open={legalOpen !== null}
        onOpenChange={(open) => {
          if (!open) setLegalOpen(null);
        }}
      >
        <DialogContent size="md">
          {legalOpen ? (
            <>
              <DialogHeader>
                <DialogTitle>{legalDocs[legalOpen].title}</DialogTitle>
                <DialogDescription>
                  {legalDocs[legalOpen].subtitle}
                </DialogDescription>
              </DialogHeader>
              <DialogBody>
                <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-fg-secondary">
                  {legalDocs[legalOpen].items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </DialogBody>
              <DialogFooter>
                <DialogClose asChild>
                  <Button>{pick("Close", "বন্ধ করুন")}</Button>
                </DialogClose>
              </DialogFooter>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
