"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";

export const Drawer = DialogPrimitive.Root;
export const DrawerTrigger = DialogPrimitive.Trigger;
export const DrawerClose = DialogPrimitive.Close;

export type DrawerSide = "right" | "left" | "bottom";

const SIDE_CLASSES: Record<DrawerSide, string> = {
  right:
    "inset-y-0 right-0 h-full w-full max-w-md border-l border-border-default rounded-none sm:rounded-l-[var(--radius-xl)]",
  left: "inset-y-0 left-0 h-full w-full max-w-xs border-r border-border-default rounded-none sm:rounded-r-[var(--radius-xl)]",
  bottom:
    "inset-x-0 bottom-0 max-h-[85vh] w-full border-t border-border-default rounded-t-[var(--radius-xl)]",
};

export interface DrawerContentProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  side?: DrawerSide;
  hideCloseButton?: boolean;
}

export const DrawerContent = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Content>,
  DrawerContentProps
>(function DrawerContent(
  { className, children, side = "right", hideCloseButton = false, ...props },
  ref,
) {
  const drawerAnimClass =
    side === "left"
      ? "nearfix-drawer-left"
      : side === "bottom"
        ? "nearfix-drawer-bottom"
        : "nearfix-drawer-right";

  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="nearfix-overlay fixed inset-0 z-50 bg-[var(--scrim)] backdrop-blur-[1px]" />
      <DialogPrimitive.Content
        ref={ref}
        className={cn(
          "fixed z-50 flex flex-col bg-surface text-fg-primary shadow-[var(--shadow-lg)] focus:outline-none",
          drawerAnimClass,
          SIDE_CLASSES[side],
          className,
        )}
        {...props}
      >
        {children}
        {!hideCloseButton ? (
          <DialogPrimitive.Close
            aria-label="Close drawer"
            className="absolute top-4 right-4 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--radius-md)] text-fg-muted transition-colors duration-150 hover:bg-subtle hover:text-fg-primary"
          >
            <X size={18} aria-hidden={true} />
          </DialogPrimitive.Close>
        ) : null}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
});

export function DrawerHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex flex-col gap-1 border-b border-border-subtle px-5 py-4 pr-14",
        className,
      )}
      {...props}
    />
  );
}

export const DrawerTitle = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(function DrawerTitle({ className, ...props }, ref) {
  return (
    <DialogPrimitive.Title
      ref={ref}
      className={cn("text-base font-semibold text-fg-primary", className)}
      {...props}
    />
  );
});

export const DrawerDescription = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(function DrawerDescription({ className, ...props }, ref) {
  return (
    <DialogPrimitive.Description
      ref={ref}
      className={cn("text-sm text-fg-secondary", className)}
      {...props}
    />
  );
});

export function DrawerBody({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex-1 overflow-y-auto px-5 py-4", className)}
      {...props}
    />
  );
}

export function DrawerFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex items-center justify-end gap-2.5 border-t border-border-subtle bg-subtle/60 px-5 py-3.5",
        className,
      )}
      {...props}
    />
  );
}
