/**
 * Centralized NearFix Release & Deployment Tracking Configuration.
 * Future phases must append to RELEASE_HISTORY and update CURRENT_RELEASE
 * while preserving previous release entries.
 */

export interface ReleaseEntry {
  version: string;
  phase: string;
  releaseName: string;
  releaseNameBn: string;
  status: string;
  statusBn: string;
  summary: string;
  summaryBn: string;
  highlights: Array<{ en: string; bn: string }>;
}

export const CURRENT_RELEASE = {
  project: "NearFix",
  version: "1.0.1",
  phase: "01",
  releaseName: "Premium UI Foundation",
  releaseNameBn: "প্রিমিয়াম UI ফাউন্ডেশন ও ব্র্যান্ড আইডেন্টিটি",
  status: "Branding and Navigation Updated",
  statusBn: "ব্র্যান্ডিং ও নেভিগেশন হালনাগাদ করা হয়েছে",
} as const;

export const RELEASE_HISTORY: readonly ReleaseEntry[] = [
  {
    version: CURRENT_RELEASE.version,
    phase: CURRENT_RELEASE.phase,
    releaseName: CURRENT_RELEASE.releaseName,
    releaseNameBn: CURRENT_RELEASE.releaseNameBn,
    status: CURRENT_RELEASE.status,
    statusBn: CURRENT_RELEASE.statusBn,
    summary:
      "Established the NearFix Sylhet brand design system, Plus Jakarta Sans & Hind Siliguri bilingual typography, Motion-powered UI controls, redesigned sticky navbar with accessible mobile sheet, deep navy bilingual footer, and visible Vercel release tracking.",
    summaryBn:
      "NearFix সিলেটের নতুন ব্র্যান্ড ডিজাইন সিস্টেম, Plus Jakarta Sans ও Hind Siliguri দ্বিভাষিক টাইপোগ্রাফি, Motion অ্যানিমেটেড বাটন ও ইন্টারঅ্যাকশন, নতুন রেসপন্সিভ নেভিগেশন বার ও মোবাইল মেনু, নেভি-ব্লু ফুটার এবং Vercel ডিপ্লয়মেন্ট ট্র্যাকিং যুক্ত করা হয়েছে।",
    highlights: [
      {
        en: "NearFix official brand colour tokens (#123B67 Navy, #2D6CDF Blue, #5B9BFF, #8DB6FF, #F8FAFC canvas) with full Light & Dark theme support.",
        bn: "NearFix-এর মূল ব্র্যান্ড কালার সিস্টেম (#123B67 নেভি, #2D6CDF ব্লু, #5B9BFF, #8DB6FF ও #F8FAFC ব্যাকগ্রাউন্ড) এবং লাইট ও ডার্ক থিম সাপোর্ট।",
      },
      {
        en: "Locally bundled Plus Jakarta Sans (English) and Hind Siliguri (Bengali) typography with reusable BilingualText component.",
        bn: "লোকালি যুক্ত Plus Jakarta Sans (ইংরেজি) ও Hind Siliguri (বাংলা) ফন্ট এবং পুনর্ব্যবহারযোগ্য BilingualText কম্পোনেন্ট।",
      },
      {
        en: "Redesigned sticky bilingual Navbar (Sylhet location selector, language switcher, Login & Create Account) and keyboard-accessible mobile drawer.",
        bn: "নতুন স্টিকি দ্বিভাষিক নেভবার (সিলেট লোকেশন সিলেক্টর, ভাষা পরিবর্তন, লগইন ও অ্যাকাউন্ট খুলুন) এবং অ্যাক্সেসিবল মোবাইল ড্রয়ার।",
      },
      {
        en: "Motion for React & Lucide React micro-interactions respecting prefers-reduced-motion.",
        bn: "Motion for React এবং Lucide React ভিত্তিক স্মুথ মাইক্রো-অ্যানিমেশন (prefers-reduced-motion সমর্থিত)।",
      },
      {
        en: "Deep navy bilingual footer with quick links, popular Sylhet services, legal dialogs, and clickable /updates release tracker.",
        bn: "ডিপ নেভি দ্বিভাষিক ফুটার, জনপ্রিয় সার্ভিস লিংক, শর্তাবলি এবং ক্লিকেবল /updates রিলিজ ট্র্যাকার।",
      },
    ],
  },
];

export type DeploymentEnvironment = "production" | "preview" | "development";

export interface PublicDeploymentInfo {
  environment: DeploymentEnvironment;
  shortCommitSha: string | null;
  branch: string | null;
}

/**
 * Safely reads only non-sensitive Vercel system environment variables on the server.
 * Never fabricates a fake Git commit SHA or exposes private secrets.
 */
export function getServerDeploymentInfo(): PublicDeploymentInfo {
  const rawEnv = process.env.VERCEL_ENV;
  const environment: DeploymentEnvironment =
    rawEnv === "production" || rawEnv === "preview" || rawEnv === "development"
      ? rawEnv
      : "development";

  const rawSha = process.env.VERCEL_GIT_COMMIT_SHA?.trim();
  const shortCommitSha =
    rawSha && /^[a-f0-9]{7,40}$/i.test(rawSha) ? rawSha.slice(0, 7) : null;

  const rawBranch = process.env.VERCEL_GIT_COMMIT_REF?.trim();
  const branch = rawBranch && rawBranch.length <= 64 ? rawBranch : null;

  return {
    environment,
    shortCommitSha,
    branch,
  };
}
