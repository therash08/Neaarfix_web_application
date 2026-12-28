"use client";

import * as React from "react";
import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/cn";

export interface AnimatedImageProps extends ImageProps {
  containerClassName?: string;
  /** Enable subtle 1.04 zoom when hovered inside a `group` parent. */
  hoverZoom?: boolean;
}

/**
 * Layout-shift-free image reveal with subtle fade-in on decode
 * and optional 1.04x hover zoom (GPU compositor transform/opacity only).
 */
export function AnimatedImage({
  containerClassName,
  className,
  hoverZoom = true,
  alt,
  onLoad,
  ...props
}: AnimatedImageProps) {
  const [loaded, setLoaded] = React.useState(Boolean(props.priority));

  return (
    <span
      className={cn(
        "relative block overflow-hidden bg-subtle",
        containerClassName,
      )}
    >
      <Image
        alt={alt}
        {...props}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        className={cn(
          "transition-[transform,opacity] duration-[300ms] ease-[var(--ease-tactile)] motion-reduce:transition-none",
          loaded ? "opacity-100" : "opacity-0",
          hoverZoom &&
            "group-hover:scale-[1.04] motion-reduce:group-hover:scale-100",
          className,
        )}
      />
    </span>
  );
}
