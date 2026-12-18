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
  },
];

/**
 * Three consistent role-based account entry cards (Customer, Service Provider, Admin)
 * placed immediately below the welcome feature showcase, with guest browsing preserved.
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
              "inline-flex items-center gap-1.5 text-sm font-medium text-brand transition-colors duration-150 hover:text-brand-hover hover:underline underline-offset-4",
              mode === "bn" && "font-bangla",
            )}
          >
            <span>{t("landing.accountGuestBrowse")}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Active session banner when signed in */}
        {user ? (
          <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-[10px] border border-brand-border bg-surface p-4 sm:flex-row sm:items-center sm:px-5">
            <div className="min-w-0">
              <p
                lang={mode}
                className="text-sm font-medium text-fg-primary"
              >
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

        {/* Three Consistent Role Cards (Customer, Service Provider, Admin) */}
        <div className="mt-6 grid grid-cols-1 gap-4 lg:mt-8 lg:grid-cols-3 lg:gap-5">
          {ACCOUNT_CARDS.map((card, index) => {
            const Icon = card.Icon;
            return (
              <motion.article
                key={card.id}
                data-account-card={card.id}
                initial={prefersReduced ? false : { opacity: 0.93, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.32,
                  delay: prefersReduced ? 0 : index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col justify-between rounded-[10px] border border-border-subtle bg-surface p-5 transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-[2px] hover:border-border-strong hover:shadow-[var(--shadow-xs)] sm:p-6"
              >
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-brand-border bg-brand-wash text-brand">
                    <Icon className="h-[19px] w-[19px]" strokeWidth={1.85} aria-hidden="true" />
                  </span>

                  <h3
                    lang={mode}
                    className={cn(
                      "font-display mt-4 text-xl font-medium text-fg-primary",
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
                      className: cn("w-full", mode === "bn" && "font-bangla"),
                    })}
                  >
                    <span>{t(card.primaryLabelKey)}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>

                  <Link
                    href={card.secondaryHref}
                    lang={mode}
                    className={buttonClasses({
                      variant: "outline",
                      size: "md",
                      className: cn("w-full", mode === "bn" && "font-bangla"),
                    })}
                  >
                    <span>{t(card.secondaryLabelKey)}</span>
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
