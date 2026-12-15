"use client";

import * as React from "react";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { useLanguage } from "@/components/i18n/language-provider";
import { CURRENT_RELEASE } from "@/config/release";
import type { TranslationKey } from "@/i18n";
import { cn } from "@/lib/cn";
import { usePublicShell } from "./public-shell-context";

const QUICK_LINKS: ReadonlyArray<{ href: string; labelKey: TranslationKey }> = [
  { href: "/", labelKey: "navigation.overview" },
  { href: "/services", labelKey: "navigation.services" },
  { href: "/#how-it-works", labelKey: "navigation.howItWorks" },
  { href: "/#about", labelKey: "navigation.about" },
];

const ACCOUNT_LINKS: ReadonlyArray<{ href: string; labelKey: TranslationKey }> = [
  { href: "/login/customer", labelKey: "navigation.customerLogin" },
  { href: "/register/provider", labelKey: "navigation.becomeProvider" },
  { href: "/login/provider", labelKey: "navigation.providerLogin" },
  { href: "/register", labelKey: "navigation.createAccount" },
];

export function PublicFooter() {
  const { mode, t, pick } = useLanguage();
  const { openLegalDoc } = usePublicShell();
  const currentYear = new Date().getFullYear();

  const phaseLabel = CURRENT_RELEASE.phase.startsWith("R")
    ? CURRENT_RELEASE.phase
    : `Phase ${CURRENT_RELEASE.phase}`;

  return (
    <footer
      id="support-contact"
      className="scroll-mt-20 border-t border-border-subtle bg-subtle text-fg-primary"
    >
      <div className="nf-container py-10 sm:py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-12 md:gap-8">
          {/* Column 01 — Brand */}
          <div className="sm:col-span-2 md:col-span-4">
            <Link
              href="/"
              aria-label={pick("NearFix home", "NearFix হোম")}
              className="inline-flex rounded-[6px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              <BrandLogo variant="compact" placement="navbar-mobile" />
            </Link>

            <p
              lang={mode}
              className={cn(
                "mt-3 max-w-xs text-sm leading-relaxed text-fg-secondary",
                mode === "bn" && "font-bangla",
              )}
            >
              {t("navigation.brandShortDesc")}
            </p>

            <p
              lang={mode}
              className={cn(
                "mt-3 inline-flex items-center gap-1.5 text-xs text-fg-muted",
                mode === "bn" && "font-bangla",
              )}
            >
              <MapPin className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              <span>{pick("Sylhet, Bangladesh", "সিলেট, বাংলাদেশ")}</span>
            </p>
          </div>

          {/* Column 02 — Quick Links */}
          <div className="md:col-span-2">
            <h2
              lang={mode}
              className={cn(
                "text-xs font-semibold uppercase tracking-[0.06em] text-fg-primary",
                mode === "bn" && "font-bangla tracking-normal normal-case text-sm",
              )}
            >
              {t("navigation.quickLinks")}
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    lang={mode}
                    className={cn(
                      "text-fg-secondary transition-colors duration-150 hover:text-fg-primary hover:underline underline-offset-4",
                      mode === "bn" && "font-bangla",
                    )}
                  >
                    {t(item.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 03 — Support */}
          <div className="md:col-span-3">
            <h2
              lang={mode}
              className={cn(
                "text-xs font-semibold uppercase tracking-[0.06em] text-fg-primary",
                mode === "bn" && "font-bangla tracking-normal normal-case text-sm",
              )}
            >
              {t("navigation.support")}
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  href="/contact"
                  lang={mode}
                  className={cn(
                    "text-fg-secondary transition-colors duration-150 hover:text-fg-primary hover:underline underline-offset-4",
                    mode === "bn" && "font-bangla",
                  )}
                >
                  {t("navigation.supportContact")}
                </Link>
              </li>
              <li>
                <Link
                  href="/support"
                  lang={mode}
                  className={cn(
                    "text-fg-secondary transition-colors duration-150 hover:text-fg-primary hover:underline underline-offset-4",
                    mode === "bn" && "font-bangla",
                  )}
                >
                  {t("navigation.helpCenter")}
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openLegalDoc("privacy")}
                  lang={mode}
                  className={cn(
                    "cursor-pointer text-left text-fg-secondary transition-colors duration-150 hover:text-fg-primary hover:underline underline-offset-4",
                    mode === "bn" && "font-bangla",
                  )}
                >
                  {t("navigation.privacyPolicy")}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openLegalDoc("terms")}
                  lang={mode}
                  className={cn(
                    "cursor-pointer text-left text-fg-secondary transition-colors duration-150 hover:text-fg-primary hover:underline underline-offset-4",
                    mode === "bn" && "font-bangla",
                  )}
                >
                  {t("navigation.termsAndConditions")}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 04 — Account */}
          <div className="md:col-span-3">
            <h2
              lang={mode}
              className={cn(
                "text-xs font-semibold uppercase tracking-[0.06em] text-fg-primary",
                mode === "bn" && "font-bangla tracking-normal normal-case text-sm",
              )}
            >
              {t("navigation.account")}
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {ACCOUNT_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    lang={mode}
                    className={cn(
                      "text-fg-secondary transition-colors duration-150 hover:text-fg-primary hover:underline underline-offset-4",
                      mode === "bn" && "font-bangla",
                    )}
                  >
                    {t(item.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Discreet Version / What's New Row */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-border-subtle pt-5 text-xs text-fg-muted sm:flex-row sm:items-center">
          <p lang={mode} className={cn(mode === "bn" && "font-bangla")}>
            © {currentYear} {CURRENT_RELEASE.project} ·{" "}
            {pick("Sylhet, Bangladesh", "সিলেট, বাংলাদেশ")}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] text-fg-muted">
              v{CURRENT_RELEASE.version} · {phaseLabel}
            </span>
            <span aria-hidden="true" className="text-border-strong">
              ·
            </span>
            <Link
              href="/updates"
              lang={mode}
              className={cn(
                "text-fg-secondary transition-colors duration-150 hover:text-brand hover:underline underline-offset-4",
                mode === "bn" && "font-bangla",
              )}
            >
              {t("navigation.whatsNew")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
