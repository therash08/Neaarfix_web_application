"use client";

import * as React from "react";
import { cn } from "@/lib/cn";
import {
  isCoarsePointerDevice,
  prefersReducedMotion,
} from "@/lib/motion/capabilities";

export interface SubtleSpotlightCardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Surface tone: pearl (crisp white), lavender (#F4F0FF/#E4D9FA), or powder (#D9E8FA). */
  tone?: "pearl" | "lavender" | "powder";
  /** Optional subtle 3D tilt (max ±3deg) on desktop fine-pointer devices only. */
  tilt?: boolean;
}

const SURFACE_TONE_CLASSES: Record<
  NonNullable<SubtleSpotlightCardProps["tone"]>,
  string
> = {
  pearl:
    "border-border-subtle bg-surface hover:border-brand-border",
  lavender:
    "border-brand-border/80 bg-[linear-gradient(145deg,var(--bg-surface)_0%,var(--surface-soft-purple)_100%)] hover:border-brand/50",
  powder:
    "border-accent-sky-border/85 bg-[linear-gradient(145deg,var(--bg-surface)_0%,var(--surface-powder-blue)_100%)] hover:border-brand-periwinkle",
};

/**
 * Aceternity-inspired Subtle Spotlight & optional restrained 3D Card Effect.
 * - Tracks mouse position on desktop fine-pointer hardware only (no mobile GPU overhead).
 * - Never interferes with clicks or keyboard focus; respects `prefers-reduced-motion`.
 */
export function SubtleSpotlightCard({
  children,
  className,
  tone = "pearl",
  tilt = false,
  onPointerMove,
  onPointerLeave,
  style,
  ...props
}: SubtleSpotlightCardProps) {
  const [coords, setCoords] = React.useState<{ x: number; y: number } | null>(
    null,
  );
  const [tiltDeg, setTiltDeg] = React.useState<{ rx: number; ry: number }>({
    rx: 0,
    ry: 0,
  });
  const interactiveRef = React.useRef(false);

  React.useEffect(() => {
    interactiveRef.current =
      !prefersReducedMotion() && !isCoarsePointerDevice();
  }, []);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e);
    if (!interactiveRef.current || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoords({ x, y });
    if (tilt) {
      const nx = (x / rect.width) * 2 - 1;
      const ny = (y / rect.height) * 2 - 1;
      setTiltDeg({ rx: Number((-ny * 3).toFixed(2)), ry: Number((nx * 3).toFixed(2)) });
    }
  };

  const handleLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(e);
    setCoords(null);
    if (tilt) setTiltDeg({ rx: 0, ry: 0 });
  };

  return (
    <div
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        ...style,
        transform:
          tilt && (tiltDeg.rx !== 0 || tiltDeg.ry !== 0)
            ? `perspective(900px) rotateX(${tiltDeg.rx}deg) rotateY(${tiltDeg.ry}deg) translateY(-2px)`
            : undefined,
      }}
      className={cn(
        "relative overflow-hidden rounded-[16px] border shadow-[var(--shadow-xs)] transition-[border-color,box-shadow,transform] duration-250 ease-[var(--ease-quiet)] hover:-translate-y-[3px] hover:shadow-[var(--shadow-md)] motion-reduce:hover:translate-y-0",
        SURFACE_TONE_CLASSES[tone],
        className,
      )}
      {...props}
    >
      {coords ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            background: `radial-gradient(280px circle at ${coords.x}px ${coords.y}px, rgba(108, 62, 214, 0.085), rgba(168, 181, 243, 0.05) 45%, transparent 75%)`,
          }}
        />
      ) : null}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
