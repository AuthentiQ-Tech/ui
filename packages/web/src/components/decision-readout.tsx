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
    <div role="status" aria-label={label} className={cn("grid w-full min-w-0 max-w-sm gap-3 rounded-medium bg-surface-container p-4 text-body-medium text-on-surface", className)} {...props}>
      {Object.entries({ Speech: speech, Duck: duck, Ride: ride }).map(([name, value]) =>
        <p key={name} className="flex items-baseline justify-between gap-3">
          <span className="text-label-medium text-on-surface-variant">{name}</span>{" "}
          <bdi className="min-w-0 text-end tabular-nums wrap-anywhere">{value?.trim() || "No data"}</bdi>
        </p>
      )}
    </div>
  );
}
