import { useSyncExternalStore } from "react";
import { readSignal, type LevelSource } from "../audio/read-signal";
import { cn } from "../lib/cn";

/**
 * A text readout for a level. A signal subscribes here.
 * The meter beside it keeps painting on a frame and does not.
 */

export interface LevelerReadoutProps {
  label: string;
  value: LevelSource;
  /** Spoken and shown after the number. */
  unit?: string;
  className?: string;
}

export function LevelerReadout({ label, value, unit = "dB", className }: LevelerReadoutProps) {
  const current = useSyncExternalStore(
    (listener) => (typeof value === "number" ? () => undefined : value.subscribe(listener)),
    () => readSignal(value),
    () => readSignal(value),
  );
  const text = `${Math.round(current * 10) / 10} ${unit}`;
  return (
    <p className={cn("inline-flex items-baseline gap-3 text-secondary", className)}>
      <span className="text-label-medium">{label}</span>
      <span className="text-title-small">{text}</span>
    </p>
  );
}
