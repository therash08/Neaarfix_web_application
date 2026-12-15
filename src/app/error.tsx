"use client";

import * as React from "react";
import { RefreshCw } from "lucide-react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { Button, LinkButton } from "@/components/ui";

/**
 * Global safe bilingual error boundary.
 * Never exposes raw server exceptions or stack traces to end users.
 */
export default function GlobalErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-canvas px-4 py-16 text-center text-fg-primary">
      <BrandLogo variant="compact" placement="auth" />

      <BilingualText
        as="h1"
        tKey="errors.somethingWentWrong"
        bothLayout="stacked"
        className="nf-h1 mt-8 text-fg-primary"
        bnClassName="mt-1.5 text-lg font-semibold text-fg-secondary"
      />

      <p className="mt-3 max-w-md text-sm leading-relaxed text-fg-secondary sm:text-base">
        <BilingualText tKey="errors.pleaseTryAgain" />
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button
          size="md"
          leftIcon={<RefreshCw className="h-4 w-4" aria-hidden="true" />}
          onClick={() => reset()}
        >
          <BilingualText tKey="common.tryAgain" />
        </Button>
        <LinkButton href="/" variant="outline" size="md">
          <BilingualText tKey="errors.returnHome" />
        </LinkButton>
      </div>
    </main>
  );
}
