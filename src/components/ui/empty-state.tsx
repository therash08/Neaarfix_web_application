import * as React from "react";
import { FolderOpen } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/cn";

export interface EmptyStateProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  title,
  description,
  icon,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-[var(--radius-lg)] bg-subtle/60 px-6 py-11 text-center",
        className,
      )}
    >
      <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface text-fg-secondary">
        {icon ?? <FolderOpen size={20} aria-hidden={true} />}
      </div>
      <h3 className="text-base font-semibold text-fg-primary">{title}</h3>
      <p className="mt-1 max-w-sm text-sm leading-relaxed text-fg-secondary">
        {description}
      </p>
      {action ? (
        <div className="mt-5 flex flex-wrap justify-center gap-2.5">{action}</div>
      ) : null}
    </div>
  );
}
