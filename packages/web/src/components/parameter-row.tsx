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
  /** Short caption above the optional reading. */
  valueLabel?: string;
  /** Widest formatted reading to reserve, including the sign and unit. */
  valueMeasure?: string;
  children: ReactNode;
  className?: string;
}

export function ParameterRow({ label, value, valueLabel, valueMeasure, children, className }: ParameterRowProps) {
  return (
    <div data-value-host="" className={cn("flex min-h-12 w-full max-w-sm flex-wrap items-center gap-3 compact:gap-2", className)}>
      <span className="min-w-24 grow text-balance wrap-anywhere text-label-large text-on-surface">{label}</span>
      <div className="ms-auto flex max-w-full flex-wrap items-center justify-end gap-3 compact:gap-2">
        {children}
        {value !== undefined ? (
          <span className="grid min-w-18 max-w-full wrap-anywhere text-end text-title-small tabular-nums text-secondary">
            {valueLabel && <span className="text-label-medium text-on-surface-variant">{valueLabel}</span>}
            <bdi dir="ltr" className="aq-reading-slot" data-measure={valueMeasure}><RollingNumber>{value}</RollingNumber></bdi>
          </span>
        ) : null}
      </div>
    </div>
  );
}
