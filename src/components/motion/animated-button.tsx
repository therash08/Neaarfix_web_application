"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import {
  Button,
  LinkButton,
  type ButtonProps,
  type LinkButtonProps,
} from "@/components/ui/button";
import { cn } from "@/lib/cn";

export interface AnimatedButtonProps extends ButtonProps {
  /** Automatically appends an arrow icon that glides right on hover. */
  withArrow?: boolean;
}

/**
 * Standardized interactive button with tactile press scale (~0.98),
 * subtle hover elevation, animated arrow glide, loading spinner, and clear focus ring.
 */
export const AnimatedButton = React.forwardRef<
  HTMLButtonElement,
  AnimatedButtonProps
>(function AnimatedButton(
  { withArrow = false, rightIcon, className, ...props },
  ref,
) {
  return (
    <Button
      ref={ref}
      rightIcon={
        rightIcon ??
        (withArrow ? (
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        ) : undefined)
      }
      className={cn(
        "active:scale-[0.98] motion-reduce:active:scale-100",
        className,
      )}
      {...props}
    />
  );
});

export interface AnimatedLinkButtonProps extends LinkButtonProps {
  withArrow?: boolean;
}

export const AnimatedLinkButton = React.forwardRef<
  HTMLAnchorElement,
  AnimatedLinkButtonProps
>(function AnimatedLinkButton(
  { withArrow = false, rightIcon, className, ...props },
  ref,
) {
  return (
    <LinkButton
      ref={ref}
      rightIcon={
        rightIcon ??
        (withArrow ? (
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        ) : undefined)
      }
      className={cn(
        "active:scale-[0.98] motion-reduce:active:scale-100",
        className,
      )}
      {...props}
    />
  );
});
