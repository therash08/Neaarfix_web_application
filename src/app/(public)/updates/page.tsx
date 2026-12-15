import type { Metadata } from "next";
import { UpdatesPageClient } from "@/components/release/updates-page-client";
import { CURRENT_RELEASE, getServerDeploymentInfo } from "@/config/release";

export const metadata: Metadata = {
  title: `What's New — v${CURRENT_RELEASE.version} (Phase ${CURRENT_RELEASE.phase})`,
  description:
    "View verified NearFix release history, Phase 01 UI Foundation updates, and deployment metadata for Sylhet City.",
};

export default function UpdatesPage() {
  const deployment = getServerDeploymentInfo();
  return <UpdatesPageClient deployment={deployment} />;
}
