import type { HTMLAttributes } from "react";

import { cn } from "../lib/utils";

export type BadgeProps = HTMLAttributes<HTMLDivElement>;

export function Badge({ className, ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-[var(--hos-color-border)] bg-[color-mix(in_srgb,var(--hos-color-surface-elevated)_82%,transparent)] px-3 py-1 text-xs font-medium tracking-[0] text-[var(--hos-color-text-muted)] shadow-sm backdrop-blur-xl",
        className
      )}
      {...props}
    />
  );
}
