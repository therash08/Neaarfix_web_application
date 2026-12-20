"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ShieldCheck, UserRound, Wrench } from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { useLanguage } from "@/components/i18n/language-provider";
import { buttonClasses } from "@/components/ui";
import type { TranslationKey } from "@/i18n";
import { ProviderApplicationStatus, UserRole } from "@/lib/auth/types";
import { cn } from "@/lib/cn";

interface AccountCardDef {
  id: "customer" | "provider" | "admin";
  Icon: React.ElementType;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  primaryLabelKey: TranslationKey;
  primaryHref: string;
  secondaryLabelKey: TranslationKey;
  secondaryHref: string;
  cardSurfaceClass: string;
  iconGradientClass: string;
  primaryBtnClass: string;
  secondaryBtnClass: string;
  accentLabelClass: string;
}

const ACCOUNT_CARDS: readonly AccountCardDef[] = [
  {
    id: "customer",
    Icon: UserRound,
    titleKey: "landing.accountCustomerTitle",
    descKey: "landing.accountCustomerDesc",
    primaryLabelKey: "landing.accountSignIn",
    primaryHref: "/login/customer",
    secondaryLabelKey: "landing.accountCreateCustomer",
    secondaryHref: "/register/customer",
    cardSurfaceClass:
      "bg-gradient-to-br from-[#EEF5FF] via-[#FFFCF7] to-[#E7F6FE] dark:from-[#172844] dark:via-[#22252C] dark:to-[#12293A]",
    iconGradientClass:
      "bg-gradient-to-br from-[#123B67] via-[#2D6CDF] to-[#38BDF8] text-white shadow-[0_6px_16px_rgba(45,108,223,0.28)]",
    primaryBtnClass:
      "bg-gradient-to-r from-[#123B67] to-[#2D6CDF] text-white hover:brightness-108 shadow-[0_4px_12px_rgba(45,108,223,0.24)]",
    secondaryBtnClass:
      "border-role-customer-border bg-surface/90 text-role-customer-fg hover:bg-role-customer-bg",
    accentLabelClass: "text-role-customer-fg",
  },
  {
    id: "provider",
    Icon: Wrench,
    titleKey: "landing.accountProviderTitle",
    descKey: "landing.accountProviderDesc",
    primaryLabelKey: "landing.accountSignIn",
    primaryHref: "/login/provider",
    secondaryLabelKey: "landing.accountCreateProvider",
    secondaryHref: "/register/provider",
    cardSurfaceClass:
      "bg-gradient-to-br from-[#E7F9F1] via-[#FFFCF7] to-[#E6FAF6] dark:from-[#112E25] dark:via-[#22252C] dark:to-[#102928]",
    iconGradientClass:
      "bg-gradient-to-br from-[#047857] via-[#10B981] to-[#14B8A6] text-white shadow-[0_6px_16px_rgba(16,185,129,0.28)]",
    primaryBtnClass:
      "bg-gradient-to-r from-[#047857] to-[#10B981] text-white hover:brightness-108 shadow-[0_4px_12px_rgba(16,185,129,0.24)]",
    secondaryBtnClass:
      "border-role-provider-border bg-surface/90 text-role-provider-fg hover:bg-role-provider-bg",
    accentLabelClass: "text-role-provider-fg",
  },
  {
    id: "admin",
    Icon: ShieldCheck,
    titleKey: "landing.accountAdminTitle",
    descKey: "landing.accountAdminDesc",
    primaryLabelKey: "landing.accountAdminSignIn",
    primaryHref: "/login/admin",
    secondaryLabelKey: "landing.accountAdminAcceptInvite",
    secondaryHref: "/admin/accept-invitation",
    cardSurfaceClass:
      "bg-gradient-to-br from-[#F3EFFE] via-[#FFFCF7] to-[#EDF2FC] dark:from-[#261B40] dark:via-[#22252C] dark:to-[#19233B]",
    iconGradientClass:
      "bg-gradient-to-br from-[#123B67] via-[#5B21B6] to-[#8B5CF6] text-white shadow-[0_6px_16px_rgba(139,92,246,0.26)]",
    primaryBtnClass:
      "bg-gradient-to-r from-[#123B67] to-[#6D28D9] text-white hover:brightness-108 shadow-[0_4px_12px_rgba(91,33,182,0.24)]",
    secondaryBtnClass:
      "border-role-admin-border bg-surface/90 text-role-admin-fg hover:bg-role-admin-bg",
    accentLabelClass: "text-role-admin-fg",
  },
];

/**
 * Three colourful, animated role-based account entry cards (Customer, Service Provider,
 * Admin) placed immediately below the welcome feature showcase with guest browsing preserved.
 */
export function AccountTypeSection() {
  const { mode, t } = useLanguage();
  const { user } = useAuth();
  const prefersReduced = useReducedMotion();

  const dashboardHref =
    user?.role === UserRole.ADMIN
      ? "/admin/dashboard"
      : user?.role === UserRole.PROVIDER
        ? user.providerApplication?.status === ProviderApplicationStatus.APPROVED
          ? "/provider/dashboard"
          : "/provider/application-status"
        : "/customer/dashboard";

  return (
    <section
      id="account-types"
      aria-labelledby="account-types-heading"
      className="scroll-mt-20 border-b border-border-subtle bg-canvas py-10 sm:py-14 lg:py-16"
    >
      <div className="nf-container">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h2
              id="account-types-heading"
              lang={mode}
              className="nf-h2 text-fg-primary"
            >
              {t("landing.accountSectionTitle")}
            </h2>
            <p
              lang={mode}
              className={cn(
                "mt-1.5 max-w-[58ch] text-sm text-fg-secondary sm:text-[15px]",
                mode === "bn" && "font-bangla",
              )}
            >
              {t("landing.accountSectionSubtitle")}
            </p>
          </div>

          <Link
            href="/services"
            lang={mode}
            className={cn(
              "group inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors duration-150 hover:text-brand-hover hover:underline underline-offset-4",
              mode === "bn" && "font-bangla",
            )}
          >
            <span>{t("landing.accountGuestBrowse")}</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Active session banner when signed in */}
        {user ? (
          <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-[14px] border border-brand-border bg-surface p-4 shadow-[var(--shadow-xs)] sm:flex-row sm:items-center sm:px-5">
            <div className="min-w-0">
              <p lang={mode} className="text-sm font-semibold text-fg-primary">
                {t("landing.joinSignedInTitle")}, {user.fullName}
              </p>
              <p
                lang={mode}
                className={cn(
                  "mt-0.5 text-xs text-fg-secondary",
                  mode === "bn" && "font-bangla",
                )}
              >
                {t("landing.joinSignedInDesc")}
              </p>
            </div>
            <Link
              href={dashboardHref}
              lang={mode}
              className={buttonClasses({
                variant: "primary",
                size: "sm",
                className: cn(mode === "bn" && "font-bangla"),
              })}
            >
              <span>{t("landing.joinOpenDashboard")}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        ) : null}

        {/* Three Colourful Role Cards with restrained Magic UI border wrapper */}
        <div className="mt-6 grid grid-cols-1 gap-5 lg:mt-8 lg:grid-cols-3 lg:gap-6">
          {ACCOUNT_CARDS.map((card, index) => {
            const Icon = card.Icon;
            return (
              <motion.div
                key={card.id}
                data-account-card={card.id}
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.42,
                  delay: prefersReduced ? 0 : index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="nearfix-magic-border group rounded-[18px] p-[1px] shadow-[var(--shadow-sm)] transition-[transform,box-shadow] duration-250 hover:-translate-y-1 hover:shadow-[var(--shadow-md)]"
              >
                <article
                  className={cn(
                    "flex h-full flex-col justify-between rounded-[17px] p-5 sm:p-6",
                    card.cardSurfaceClass,
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={cn(
                          "inline-flex h-12 w-12 items-center justify-center rounded-[13px] transition-transform duration-250 ease-[var(--ease-tactile)] group-hover:scale-105 group-hover:-rotate-3",
                          card.iconGradientClass,
                        )}
                      >
                        <Icon
                          className="h-6 w-6"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      </span>
                      <span
                        className={cn(
                          "h-2 w-2 rounded-full opacity-75",
                          card.id === "customer"
                            ? "bg-brand"
                            : card.id === "provider"
                              ? "bg-accent-emerald"
                              : "bg-accent-lavender",
                        )}
                        aria-hidden="true"
                      />
                    </div>

                    <h3
                      lang={mode}
                      className={cn(
                        "font-display mt-5 text-[22px] font-semibold text-fg-primary",
                        mode === "bn" && "leading-[1.35]",
                      )}
                    >
                      {t(card.titleKey)}
                    </h3>

                    <p
                      lang={mode}
                      className={cn(
                        "mt-1.5 text-sm leading-relaxed text-fg-secondary",
                        mode === "bn" && "font-bangla",
                      )}
                    >
                      {t(card.descKey)}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5">
                    <Link
                      href={card.primaryHref}
                      lang={mode}
                      className={buttonClasses({
                        variant: "primary",
                        size: "md",
                        className: cn(
                          "w-full border-0 transition-all duration-200 hover:-translate-y-0.5",
                          card.primaryBtnClass,
                          mode === "bn" && "font-bangla",
                        ),
                      })}
                    >
                      <span>{t(card.primaryLabelKey)}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>

                    <Link
                      href={card.secondaryHref}
                      lang={mode}
                      className={buttonClasses({
                        variant: "outline",
                        size: "md",
                        className: cn(
                          "w-full transition-all duration-200",
                          card.secondaryBtnClass,
                          mode === "bn" && "font-bangla",
                        ),
                      })}
                    >
                      <span>{t(card.secondaryLabelKey)}</span>
                    </Link>
                  </div>
                </article>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
