"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { useLanguage } from "@/components/i18n/language-provider";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { buttonClasses } from "@/components/ui";
import { ProviderApplicationStatus, UserRole } from "@/lib/auth/types";
import { cn } from "@/lib/cn";

/**
 * Redesign Phase R03 — Clean Customer & Provider Account Entry section.
 * Shows compact warm cards for guests, and role-appropriate dashboard actions
 * for already authenticated users.
 */
export function JoinNearFix() {
  const { mode, t } = useLanguage();
  const { user } = useAuth();

  const dashboardHref =
    user?.role === UserRole.ADMIN
      ? "/admin/dashboard"
      : user?.role === UserRole.PROVIDER
        ? user.providerApplication?.status === ProviderApplicationStatus.APPROVED
          ? "/provider/dashboard"
          : "/provider/application-status"
        : "/customer/dashboard";

  return (
    <AnimatedSection
      id="join-nearfix"
      className="bg-surface py-10 sm:py-14 lg:py-16"
    >
      <div className="nf-container">
        <div className="max-w-xl">
          <h2 lang={mode} className="nf-h2 text-fg-primary">
            {t("landing.joinTitle")}
          </h2>
          <p
            lang={mode}
            className={cn(
              "mt-1.5 text-sm text-fg-secondary sm:text-[15px]",
              mode === "bn" && "font-bangla",
            )}
          >
            {t("landing.joinSubtitle")}
          </p>
        </div>

        {user ? (
          <div className="mt-6 flex flex-col items-start justify-between gap-5 rounded-[10px] border border-border-subtle bg-canvas p-6 sm:flex-row sm:items-center sm:p-7">
            <div className="min-w-0">
              <h3
                lang={mode}
                className="font-display text-xl font-medium text-fg-primary"
              >
                {t("landing.joinSignedInTitle")}, {user.fullName}
              </h3>
              <p
                lang={mode}
                className={cn(
                  "mt-1 text-sm text-fg-secondary",
                  mode === "bn" && "font-bangla",
                )}
              >
                {t("landing.joinSignedInDesc")}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={dashboardHref}
                lang={mode}
                className={buttonClasses({
                  variant: "primary",
                  size: "md",
                  className: cn(mode === "bn" && "font-bangla"),
                })}
              >
                <span>{t("landing.joinOpenDashboard")}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                lang={mode}
                className={buttonClasses({
                  variant: "outline",
                  size: "md",
                  className: cn(mode === "bn" && "font-bangla"),
                })}
              >
                <span>{t("landing.joinBrowseServices")}</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-8 lg:gap-6">
            {/* CARD 01 — CUSTOMER */}
            <article className="flex flex-col justify-between rounded-[10px] border border-border-subtle bg-canvas p-6 sm:p-7">
              <div>
                <p
                  lang={mode}
                  className={cn(
                    "text-xs font-medium text-brand",
                    mode === "en"
                      ? "uppercase tracking-[0.08em]"
                      : "font-bangla text-[13px]",
                  )}
                >
                  {t("landing.joinCustomerBadge")}
                </p>
                <h3
                  lang={mode}
                  className="font-display mt-2 text-[22px] font-medium text-fg-primary"
                >
                  {t("landing.joinCustomerTitle")}
                </h3>
                <p
                  lang={mode}
                  className={cn(
                    "mt-1.5 text-sm leading-relaxed text-fg-secondary",
                    mode === "bn" && "font-bangla",
                  )}
                >
                  {t("landing.joinCustomerDesc")}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/register/customer"
                  lang={mode}
                  className={buttonClasses({
                    variant: "primary",
                    size: "md",
                    className: cn(mode === "bn" && "font-bangla"),
                  })}
                >
                  <span>{t("landing.joinCustomerRegister")}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/login/customer"
                  lang={mode}
                  className={buttonClasses({
                    variant: "outline",
                    size: "md",
                    className: cn(mode === "bn" && "font-bangla"),
                  })}
                >
                  <span>{t("landing.joinCustomerLogin")}</span>
                </Link>
              </div>
            </article>

            {/* CARD 02 — SERVICE PROVIDER */}
            <article className="flex flex-col justify-between rounded-[10px] border border-border-subtle bg-canvas p-6 sm:p-7">
              <div>
                <p
                  lang={mode}
                  className={cn(
                    "text-xs font-medium text-brand",
                    mode === "en"
                      ? "uppercase tracking-[0.08em]"
                      : "font-bangla text-[13px]",
                  )}
                >
                  {t("landing.joinProviderBadge")}
                </p>
                <h3
                  lang={mode}
                  className="font-display mt-2 text-[22px] font-medium text-fg-primary"
                >
                  {t("landing.joinProviderTitle")}
                </h3>
                <p
                  lang={mode}
                  className={cn(
                    "mt-1.5 text-sm leading-relaxed text-fg-secondary",
                    mode === "bn" && "font-bangla",
                  )}
                >
                  {t("landing.joinProviderDesc")}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/register/provider"
                  lang={mode}
                  className={buttonClasses({
                    variant: "primary",
                    size: "md",
                    className: cn(mode === "bn" && "font-bangla"),
                  })}
                >
                  <span>{t("landing.joinProviderApply")}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/login/provider"
                  lang={mode}
                  className={buttonClasses({
                    variant: "outline",
                    size: "md",
                    className: cn(mode === "bn" && "font-bangla"),
                  })}
                >
                  <span>{t("landing.joinProviderLogin")}</span>
                </Link>
              </div>
            </article>
          </div>
        )}
      </div>
    </AnimatedSection>
  );
}
