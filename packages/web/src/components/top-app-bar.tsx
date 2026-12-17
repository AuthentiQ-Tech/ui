import type { ReactNode } from "react";
import { cn } from "../lib/cn";

/**
 * Small top app bar. AppBarSmallTokens height 64, title title-large.
 * AppBarTokens: surface, corner none, elevation 0. Scrolled uses surface-container and level 2.
 */

export interface TopAppBarProps {
  title: string;
  subtitle?: string;
  /** A navigation icon button. */
  leading?: ReactNode;
  /** Actions at the end of the bar. */
  trailing?: ReactNode;
  /** Raised bar after the page scrolls. */
  scrolled?: boolean;
  className?: string;
}

export function TopAppBar({ title, subtitle, leading, trailing, scrolled = false, className }: TopAppBarProps) {
  return (
    <header
      className={cn(
        "flex min-h-16 flex-nowrap items-start gap-2 px-1 py-2 text-on-surface",
        scrolled ? "bg-surface-container shadow-level2" : "bg-surface",
        className,
      )}
    >
      {leading}
      <div className="flex shrink-0 flex-col px-3">
        <p className="truncate text-title-large">{title}</p>
        {subtitle ? <p className="truncate text-label-medium text-on-surface-variant">{subtitle}</p> : null}
      </div>
      {trailing ? <div className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-2">{trailing}</div> : null}
    </header>
  );
}
