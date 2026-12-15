"use client";

import * as React from "react";
import { ArrowLeft, Compass } from "lucide-react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { BilingualText } from "@/components/i18n/bilingual-text";
import { LinkButton } from "@/components/ui";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-canvas px-4 py-16 text-center text-fg-primary">
      <BrandLogo variant="compact" placement="auth" />

      <p className="mt-8 font-mono text-xs font-bold uppercase tracking-[0.14em] text-brand">
        404
      </p>

      <BilingualText
        as="h1"
        tKey="errors.notFoundTitle"
        bothLayout="stacked"
        className="nf-h1 mt-2 text-fg-primary"
        bnClassName="mt-1.5 text-lg font-semibold text-fg-secondary"
      />

      <p className="mt-3 max-w-md text-sm leading-relaxed text-fg-secondary sm:text-base">
        <BilingualText tKey="errors.notFoundDescription" />
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <LinkButton
          href="/"
          size="md"
          leftIcon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}
        >
          <BilingualText tKey="errors.returnHome" />
        </LinkButton>
        <LinkButton
          href="/services"
          variant="outline"
          size="md"
          leftIcon={<Compass className="h-4 w-4" aria-hidden="true" />}
        >
          <BilingualText tKey="navigation.allServices" />
        </LinkButton>
      </div>
    </main>
  );
}
