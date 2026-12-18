import { useEffect, useRef } from "react";
import { readSignal, type LevelSource } from "../audio/read-signal";
import { cn } from "../lib/cn";

/**
 * Signed text for a level. Signal updates coalesce without rendering the parent.
 */

export interface LevelerReadoutProps {
  label: string;
  value: LevelSource;
  /** Spoken and shown after the number. */
  unit?: string;
  className?: string;
}

function format(value: number, unit: string) {
  if (!Number.isFinite(value)) return "No signal";
  const rounded = value.toFixed(1);
  const sign = unit === "dB" && Number(rounded) > 0 ? "+" : "";
  return sign + (rounded === "-0.0" ? "0.0" : rounded.replace("-", "−")) + " " + unit;
}

export function LevelerReadout({ label, value, unit = "dB", className }: LevelerReadoutProps) {
  const number = useRef<HTMLElement>(null);
  useEffect(() => {
    if (typeof value === "number") {
      // React may remember this same initial string from before the last signal paint.
      if (number.current) number.current.textContent = format(value, unit);
      return;
    }
    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const text = format(value.getSnapshot(), unit);
        if (number.current && number.current.textContent !== text) number.current.textContent = text;
      });
    };
    const stop = value.subscribe(schedule);
    schedule();
    return () => {
      stop();
      cancelAnimationFrame(frame);
    };
  }, [value, unit]);
  return (
    <p className={cn("flex min-w-0 items-baseline justify-between gap-3 compact:gap-2", className)}>
      <span className="wrap-anywhere text-label-medium text-on-surface-variant">{label}</span>
      {/* Reserve the sign, digits and loss message before the label wraps. */}
      <span className={cn(
        "shrink-0 text-end text-title-small text-on-surface tabular-nums",
        unit === "LUFS" ? "min-w-24" : "min-w-18",
      )}>
        <bdi ref={number} dir="ltr" className="whitespace-nowrap">
          {format(readSignal(value), unit)}
        </bdi>
      </span>
    </p>
  );
}
