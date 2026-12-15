"use client";

import * as React from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { CURRENT_RELEASE, type DeploymentEnvironment } from "@/config/release";

export interface PreviewVersionBadgeProps {
  environment: DeploymentEnvironment;
}

/**
 * Tasteful version badge rendered ONLY on Vercel Preview deployments.
 * On production, a discreet clickable version indicator is displayed in the footer.
 */
export function PreviewVersionBadge({ environment }: PreviewVersionBadgeProps) {
  if (environment !== "preview") return null;

  const phaseLabel = CURRENT_RELEASE.phase.startsWith("R")
    ? CURRENT_RELEASE.phase
    : `Phase ${CURRENT_RELEASE.phase}`;

  return (
    <Link
      href="/updates"
      aria-label={`View release updates for ${CURRENT_RELEASE.project} v${CURRENT_RELEASE.version} ${phaseLabel}`}
      className="fixed bottom-4 left-4 z-50 inline-flex items-center gap-2 rounded-[var(--radius-md)] border border-border-default bg-surface/95 px-3 py-1.5 text-xs font-medium text-brand-ink shadow-[var(--shadow-sm)] backdrop-blur-sm transition-colors duration-150 hover:border-brand"
    >
      <Sparkles className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
      <span>
        {CURRENT_RELEASE.project} v{CURRENT_RELEASE.version}
      </span>
      <span className="h-3 w-px bg-border-default" aria-hidden="true" />
      <span className="font-mono text-[11px] text-fg-secondary">
        {phaseLabel}
      </span>
    </Link>
  );
}
