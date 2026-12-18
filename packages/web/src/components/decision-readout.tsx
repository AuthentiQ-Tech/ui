import type { HTMLAttributes } from "react";
import { cn } from "../lib/cn";

export interface DecisionReadoutProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Names the readout. */
  label: string;
  speech?: string;
  duck?: string;
  ride?: string;
}

/** The current speech, duck, and ride decisions as text. */
export function DecisionReadout({ label, speech, duck, ride, className, ...props }: DecisionReadoutProps) {
  return (
    <div role="status" aria-label={label} className={cn("flex max-w-sm flex-col gap-1 rounded-medium bg-surface-container p-3 text-body-medium text-on-surface", className)} {...props}>
      {speech ? <p>Speech {speech}</p> : null}
      {duck ? <p>Duck {duck}</p> : null}
      {ride ? <p>Ride {ride}</p> : null}
    </div>
  );
}
