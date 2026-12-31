import * as React from "react";
import { cn } from "@/lib/cn";

export interface BorderBeamProps {
  className?: string;
}

/**
 * Magic UI-inspired subtle animated violet/periwinkle light beam traveling
 * softly along a featured container border. Pure CSS (zero JS loop) and
 * automatically disabled under `prefers-reduced-motion`.
 */
export function BorderBeam({ className }: BorderBeamProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] p-[1.5px] motion-reduce:hidden",
        className,
      )}
      style={{
        WebkitMask:
          "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
        WebkitMaskComposite: "xor",
        maskComposite: "exclude",
      }}
    >
      <span
        className="nf-border-beam-ring absolute inset-[-100%] opacity-65"
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0deg, transparent 275deg, #a8b5f3 315deg, #6c3ed6 345deg, transparent 360deg)",
        }}
      />
    </span>
  );
}
