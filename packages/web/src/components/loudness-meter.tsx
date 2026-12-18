import { type LevelSource } from "../audio/read-signal";
import { cn } from "../lib/cn";
import { LevelerReadout } from "./leveler-readout";
import { MeterCanvas } from "./level-meter";

/**
 * Momentary, short-term, and integrated loudness.
 * The bar is momentary. The numbers subscribe to their signals.
 */

export interface LoudnessMeterProps {
  label: string;
  /** Momentary LUFS. */
  momentary: LevelSource;
  shortTerm?: LevelSource;
  integrated?: LevelSource;
  className?: string;
}

export function LoudnessMeter({ label, momentary, shortTerm, integrated, className }: LoudnessMeterProps) {
  return (
    <div className={cn("grid w-full min-w-0 gap-2 compact:gap-1", className)}>
      <span className="wrap-anywhere text-title-medium text-on-surface">{label}</span>
      <MeterCanvas
        loudness
        label={label}
        level={momentary}
        orientation="horizontal"
        mode="rms"
        hold={false}
        className="h-3"
      />
      <LevelerReadout label="Momentary" value={momentary} unit="LUFS" />
      {shortTerm !== undefined && <LevelerReadout label="Short-term" value={shortTerm} unit="LUFS" />}
      {integrated !== undefined && <LevelerReadout label="Integrated" value={integrated} unit="LUFS" />}
    </div>
  );
}
