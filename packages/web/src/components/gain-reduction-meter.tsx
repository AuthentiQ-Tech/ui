import type { LevelSource } from "../audio/read-signal";
import { MeterCanvas } from "./level-meter";

/**
 * Gain reduction, drawn with the tertiary zone of the level meter.
 * Pass the reduction as a positive number of dB.
 */

export interface GainReductionMeterProps {
  label: string;
  /** Reduction in dB, as a positive number or a signal. */
  reduction: LevelSource;
  orientation?: "horizontal" | "vertical";
  className?: string;
}

export function GainReductionMeter({ label, reduction, orientation = "vertical", className }: GainReductionMeterProps) {
  return (
    <MeterCanvas
      reductionOnly
      label={label}
      level={-60}
      reduction={reduction}
      mode="rms"
      hold={false}
      orientation={orientation}
      {...(className ? { className } : {})}
    />
  );
}
