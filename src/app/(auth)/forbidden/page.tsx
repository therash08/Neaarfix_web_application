import type { Metadata } from "next";
import Link from "next/link";
import * as React from "react";
import { ShieldAlert } from "lucide-react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { buttonClasses } from "@/components/ui";

export const metadata: Metadata = {
  title: "Access Denied",
  description: "You do not have permission to access this resource.",
};

export default async function ForbiddenPage({
  searchParams,
}: {
  searchParams: Promise<{ reason?: string }>;
}) {
  const params = await searchParams;
  const isSuspended = params.reason === "suspended";

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-canvas px-4 py-12">
      <Link href="/" aria-label="NearFix Home">
        <BrandLogo variant="compact" />
      </Link>

      <div className="mt-8 w-full max-w-md rounded-[var(--radius-xl)] border border-border-subtle bg-surface p-8 text-center shadow-[var(--shadow-sm)]">
        <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-danger-bg text-danger-fg">
          <ShieldAlert className="h-6 w-6" aria-hidden="true" />
        </span>

        <BilingualText
          as="h1"
          tKey={isSuspended ? "auth.suspended" : "auth.accessDenied"}
          bothLayout="stacked"
          className="mt-4 text-2xl font-extrabold text-fg-primary"
          bnClassName="mt-0.5 text-base font-semibold text-fg-secondary"
        />

        <BilingualText
          as="p"
          tKey={isSuspended ? "auth.accountSuspendedDesc" : "auth.accessDeniedDesc"}
          bothLayout="stacked"
          className="mt-2.5 text-sm leading-relaxed text-fg-secondary"
          bnClassName="mt-1 text-xs text-fg-muted"
        />

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/" className={buttonClasses({ size: "md" })}>
            <BilingualText tKey="auth.backToHome" bothLayout="inline" />
          </Link>
          <Link
            href="/login"
            className={buttonClasses({ variant: "outline", size: "md" })}
          >
            <BilingualText tKey="auth.switchRole" bothLayout="inline" />
          </Link>
        </div>
      </div>
    </div>
  );
}
