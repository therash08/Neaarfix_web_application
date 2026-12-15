import { BrandLogo } from "@/components/brand/brand-logo";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading NearFix"
      className="flex min-h-screen flex-col items-center justify-center gap-5 bg-canvas px-4 text-fg-primary"
    >
      <BrandLogo variant="full" placement="loading" />
      <div className="h-1 w-36 overflow-hidden rounded-full bg-brand-subtle">
        <div className="h-full w-1/2 animate-pulse rounded-full bg-brand" />
      </div>
      <p className="text-xs font-medium text-fg-secondary">
        Loading NearFix Sylhet…
      </p>
    </div>
  );
}
