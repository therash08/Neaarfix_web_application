import * as React from "react";
import { cn } from "@/lib/cn";

export interface HoverBorderGradientProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  /** Rounded radius utility matching child card (default rounded-[16px]). */
  roundedClassName?: string;
}

/**
 * Aceternity-inspired refined hover border gradient customized to NearFix's
 * Primary Violet (#6C3ED6) -> Periwinkle (#A8B5F3) -> Deep Indigo (#37307D) palette.
 */
export function HoverBorderGradient({
  children,
  className,
  innerClassName,
  roundedClassName = "rounded-[16px]",
}: HoverBorderGradientProps) {
  return (
    <div
      className={cn(
        "group/hbg relative p-[1px] transition-shadow duration-250 ease-[var(--ease-quiet)] hover:shadow-[var(--shadow-md)]",
        roundedClassName,
        className,
      )}
    >
      {/* Resting subtle border + hover Violet/Periwinkle gradient border */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 bg-border-subtle transition-opacity duration-250 group-hover/hbg:opacity-0",
          roundedClassName,
        )}
      />
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-250 group-hover/hbg:opacity-100",
          roundedClassName,
        )}
        style={{ background: "var(--grad-violet-border)" }}
      />
      <div
        className={cn(
          "relative h-full w-full overflow-hidden bg-surface",
          roundedClassName,
          innerClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}
