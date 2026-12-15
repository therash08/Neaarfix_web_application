"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, UserPlus, Wrench } from "lucide-react";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServiceImage } from "@/components/shared/ServiceImage";
import { buttonClasses } from "@/components/ui";

/**
 * Step 15 — Account Entry Section (Customer + Service Provider photography cards
 * + discreet existing Admin Login link). Uses valid existing routes only.
 */
export function JoinNearFix() {
  return (
    <AnimatedSection
      id="join-nearfix"
      className="border-b border-border-subtle bg-surface py-16 sm:py-20"
    >
      <div className="nf-container">
        <SectionHeading
          eyebrowKey="landing.joinEyebrow"
          titleKey="landing.joinTitle"
          subtitleKey="landing.joinSubtitle"
          align="center"
        />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* CARD 01 — CUSTOMER */}
          <article className="group flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-border-subtle bg-canvas shadow-[var(--shadow-sm)] transition-all duration-250 hover:border-brand-border hover:shadow-[var(--shadow-md)]">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-subtle">
              <ServiceImage
                assetKey="featureJoinCustomer"
                sizes="(max-width: 1024px) 100vw, 50vw"
                objectPosition="50% 25%"
                className="transition-transform duration-400 ease-out group-hover:scale-[1.03]"
              />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-[#E0F2FE] px-3 py-1 text-xs font-semibold text-[#0369A1] shadow-xs">
                <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                <BilingualText
                  tKey="landing.joinCustomerBadge"
                  bothLayout="inline"
                />
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <BilingualText
                  as="h3"
                  tKey="landing.joinCustomerTitle"
                  bothLayout="stacked"
                  className="text-2xl font-bold text-fg-primary"
                  bnClassName="mt-1 text-base font-semibold text-fg-secondary"
                />
                <BilingualText
                  as="p"
                  tKey="landing.joinCustomerDesc"
                  bothLayout="stacked"
                  className="mt-2.5 text-sm leading-relaxed text-fg-secondary sm:text-base"
                  bnClassName="mt-1 text-xs leading-relaxed text-fg-muted sm:text-sm"
                />
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/register/customer"
                  className={buttonClasses({
                    size: "md",
                    className: "min-h-11 flex-1 sm:flex-none",
                  })}
                >
                  <BilingualText
                    tKey="landing.joinCustomerRegister"
                    bothLayout="inline"
                  />
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/login/customer"
                  className={buttonClasses({
                    variant: "outline",
                    size: "md",
                    className: "min-h-11 flex-1 sm:flex-none",
                  })}
                >
                  <BilingualText
                    tKey="landing.joinCustomerLogin"
                    bothLayout="inline"
                  />
                </Link>
              </div>
            </div>
          </article>

          {/* CARD 02 — SERVICE PROVIDER */}
          <article className="group flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-border-subtle bg-canvas shadow-[var(--shadow-sm)] transition-all duration-250 hover:border-emerald-400/70 hover:shadow-[var(--shadow-md)]">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-subtle">
              <ServiceImage
                assetKey="serviceElectricalPanel"
                sizes="(max-width: 1024px) 100vw, 50vw"
                objectPosition="45% 45%"
                className="transition-transform duration-400 ease-out group-hover:scale-[1.03]"
              />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-[#D1FAE5] px-3 py-1 text-xs font-semibold text-[#047857] shadow-xs">
                <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                <BilingualText
                  tKey="landing.joinProviderBadge"
                  bothLayout="inline"
                />
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <BilingualText
                  as="h3"
                  tKey="landing.joinProviderTitle"
                  bothLayout="stacked"
                  className="text-2xl font-bold text-fg-primary"
                  bnClassName="mt-1 text-base font-semibold text-fg-secondary"
                />
                <BilingualText
                  as="p"
                  tKey="landing.joinProviderDesc"
                  bothLayout="stacked"
                  className="mt-2.5 text-sm leading-relaxed text-fg-secondary sm:text-base"
                  bnClassName="mt-1 text-xs leading-relaxed text-fg-muted sm:text-sm"
                />
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/register/provider"
                  className={buttonClasses({
                    size: "md",
                    className: "min-h-11 flex-1 sm:flex-none",
                  })}
                >
                  <BilingualText
                    tKey="landing.joinProviderApply"
                    bothLayout="inline"
                  />
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/login/provider"
                  className={buttonClasses({
                    variant: "outline",
                    size: "md",
                    className: "min-h-11 flex-1 sm:flex-none",
                  })}
                >
                  <BilingualText
                    tKey="landing.joinProviderLogin"
                    bothLayout="inline"
                  />
                </Link>
              </div>
            </div>
          </article>
        </div>

        {/* Discreet Existing Admin Entry */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs text-fg-muted">
          <ShieldCheck className="h-4 w-4 text-fg-muted" aria-hidden="true" />
          <BilingualText tKey="landing.joinAdminPrompt" bothLayout="inline" />
          <Link
            href="/login/admin"
            className="font-semibold text-fg-secondary underline-offset-4 transition-colors hover:text-brand hover:underline"
          >
            <BilingualText tKey="landing.joinAdminLink" bothLayout="inline" />
          </Link>
        </div>
      </div>
    </AnimatedSection>
  );
}
