import type { Metadata } from "next";
import { UpdatesPageClient } from "@/components/release/updates-page-client";
import { CURRENT_RELEASE, getServerDeploymentInfo } from "@/config/release";

const phaseLabel = CURRENT_RELEASE.phase.startsWith("R")
  ? CURRENT_RELEASE.phase
  : `Phase ${CURRENT_RELEASE.phase}`;

export const metadata: Metadata = {
  title: `What's New — v${CURRENT_RELEASE.version} (${phaseLabel})`,
  description:
    "View verified NearFix release history, redesign milestones, and deployment metadata for Sylhet City.",
};

export default function UpdatesPage() {
  const deployment = getServerDeploymentInfo();
  return <UpdatesPageClient deployment={deployment} />;
}
