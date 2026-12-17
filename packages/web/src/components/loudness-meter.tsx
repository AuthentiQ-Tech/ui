import { useSyncExternalStore } from "react";
import { readSignal, type LevelSource } from "../audio/read-signal";
import { cn } from "../lib/cn";
import { LevelerReadout } from "./leveler-readout";
import { LevelMeter } from "./level-meter";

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

function useLevel(value: LevelSource | undefined): number | undefined {
  return useSyncExternalStore(
    (listener) => (value === undefined || typeof value === "number" ? () => undefined : value.subscribe(listener)),
    () => (value === undefined ? undefined : readSignal(value)),
    () => (value === undefined ? undefined : readSignal(value)),
  );
}

export function LoudnessMeter({ label, momentary, shortTerm, integrated, className }: LoudnessMeterProps) {
  const short = useLevel(shortTerm);
  const integratedValue = useLevel(integrated);
  return (
    <div className={cn("flex w-full max-w-sm flex-col gap-2", className)}>
      <LevelMeter label={label} level={momentary} orientation="horizontal" mode="rms" hold={false} />
      <LevelerReadout label="Momentary" value={momentary} unit="LUFS" className="flex w-full justify-between" />
      {short !== undefined && shortTerm ? <LevelerReadout label="Short" value={shortTerm} unit="LUFS" className="flex w-full justify-between" /> : null}
      {integratedValue !== undefined && integrated ? <LevelerReadout label="Integrated" value={integrated} unit="LUFS" className="flex w-full justify-between" /> : null}
    </div>
  );
}
