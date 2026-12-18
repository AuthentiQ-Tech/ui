import { RollingNumber } from "../lib/rolling-number";
import type { ReactNode } from "react";
import { cn } from "../lib/cn";

/**
 * A labelled parameter. The control is the child. An optional value sits at the end.
 */

export interface ParameterRowProps {
  label: string;
  /** Shown at the end of the row, for example the committed number. */
  value?: string;
  children: ReactNode;
  className?: string;
}

export function ParameterRow({ label, value, children, className }: ParameterRowProps) {
  return (
    <div data-value-host="" className={cn("flex min-h-12 w-full max-w-sm items-center gap-3", className)}>
      <span className="w-24 shrink-0 text-label-large text-on-surface">{label}</span>
      <div className="flex min-w-0 flex-1 items-center">{children}</div>
      {value !== undefined ? <span className="text-title-small text-secondary"><RollingNumber>{value}</RollingNumber></span> : null}
    </div>
  );
}
