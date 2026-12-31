import * as React from "react";
import { cn } from "@/lib/cn";

export interface AnimatedGradientTextProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Magic UI-inspired selective gradient accent text restricted strictly to
 * NearFix Deep Indigo (#37307D) -> Primary Violet (#6C3ED6) -> Periwinkle (#A8B5F3).
 */
export function AnimatedGradientText({
  children,
  className,
}: AnimatedGradientTextProps) {
  return (
    <span
      className={cn(
        "nf-animated-gradient-text inline-block bg-gradient-to-r from-[#37307D] via-[#6C3ED6] to-[#5663C7] bg-clip-text text-transparent dark:from-[#E4D9FA] dark:via-[#B89CFF] dark:to-[#A8B5F3]",
        className,
      )}
    >
      {children}
    </span>
  );
}
