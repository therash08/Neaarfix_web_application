"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/cn";

export const Tabs = TabsPrimitive.Root;

export interface TabsListProps
  extends React.ComponentPropsWithoutRef<typeof TabsPrimitive.List> {
  variant?: "underline" | "segmented";
}

export const TabsList = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.List>,
  TabsListProps
>(function TabsList({ className, variant = "underline", ...props }, ref) {
  return (
    <TabsPrimitive.List
      ref={ref}
      data-variant={variant}
      className={cn(
        variant === "underline"
          ? "inline-flex w-full items-center gap-6 overflow-x-auto border-b border-border-subtle"
          : "inline-flex items-center gap-1 rounded-[var(--radius-md)] bg-subtle p-1",
        className,
      )}
      {...props}
    />
  );
});

export interface TabsTriggerProps
  extends React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger> {
  variant?: "underline" | "segmented";
}

export const TabsTrigger = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.Trigger>,
  TabsTriggerProps
>(function TabsTrigger({ className, variant = "underline", ...props }, ref) {
  return (
    <TabsPrimitive.Trigger
      ref={ref}
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 text-sm font-medium whitespace-nowrap transition-[color,border-color,background-color,box-shadow] duration-[180ms] ease-[var(--ease-quiet)]",
        "disabled:pointer-events-none disabled:opacity-45",
        variant === "underline"
          ? "-mb-px border-b-2 border-transparent py-2.5 text-fg-muted hover:text-fg-primary data-[state=active]:border-brand data-[state=active]:text-fg-primary"
          : "rounded-[var(--radius-sm)] px-3 py-1.5 text-fg-muted hover:text-fg-primary data-[state=active]:bg-surface data-[state=active]:text-fg-primary data-[state=active]:shadow-[var(--shadow-xs)]",
        className,
      )}
      {...props}
    />
  );
});

export const TabsContent = React.forwardRef<
  React.ComponentRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(function TabsContent({ className, ...props }, ref) {
  return (
    <TabsPrimitive.Content
      ref={ref}
      className={cn("nearfix-tab-enter mt-4 focus-visible:outline-none", className)}
      {...props}
    />
  );
});
