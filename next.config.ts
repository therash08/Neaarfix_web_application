import type { NextConfig } from "next";

const rawCommitSha = process.env.VERCEL_GIT_COMMIT_SHA?.trim();
const shortCommitSha =
  rawCommitSha && /^[a-f0-9]{7,40}$/i.test(rawCommitSha)
    ? rawCommitSha.slice(0, 7)
    : "local-dev";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_BUILD_SHA: shortCommitSha,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
