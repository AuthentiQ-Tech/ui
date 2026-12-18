import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "../lib/cn";

/**
 * Small top app bar. AppBarSmallTokens height 64, title title-large.
 * AppBarTokens: surface, corner none, elevation 0. Scrolled uses surface-container and level 2.
 */

export interface TopAppBarProps extends Omit<ComponentPropsWithRef<"header">, "children" | "title"> {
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

export function TopAppBar({ title, subtitle, leading, trailing, scrolled = false, className, ...props }: TopAppBarProps) {
  return (
    <header
      {...props}
      data-scrolled={scrolled || undefined}
      className={cn(
        "aq-app-bar flex min-h-16 flex-wrap items-center gap-2 compact:gap-1 px-1.5 py-2 text-on-surface",
        scrolled ? "bg-surface-container" : "bg-surface",
        className,
      )}
    >
      <div className="flex min-w-0 max-w-full grow basis-36 items-center">
        {leading}
        <div className="flex min-w-0 flex-col px-3">
          <p dir="auto" title={title} className="truncate text-title-large">{title}</p>
          {subtitle ? <p dir="auto" title={subtitle} className="truncate text-label-medium text-on-surface-variant">{subtitle}</p> : null}
        </div>
      </div>
      {trailing ? <div className="ms-auto flex min-w-0 max-w-full flex-wrap items-center justify-end gap-2 compact:gap-1">{trailing}</div> : null}
    </header>
  );
}
