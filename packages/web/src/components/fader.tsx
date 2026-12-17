import { useId } from "react";
import { cn } from "../lib/cn";
import { useValueControl, valueToRatio, type Taper } from "../lib/value-control";

/**
 * A channel fader. 0 dB sits at 75% of the travel. A ghost mark stays at unity.
 */

export interface FaderProps {
  /** Name of the channel or send. */
  label: string;
  value: number;
  onLive: (value: number) => void;
  onCommit: (value: number) => void;
  /** Lowest dB. */
  min?: number;
  /** Highest dB. */
  max?: number;
  step?: number;
  /** Double-click and Alt+click restore this. */
  defaultValue?: number;
  /** A mark that does not move, usually 0 dB. */
  ghost?: number;
  unit?: string;
  taper?: Taper;
  /** Touch makes the travel 44 wide. */
  size?: "default" | "touch";
  disabled?: boolean;
  className?: string;
}

export function Fader({
  label,
  value,
  onLive,
  onCommit,
  min = -60,
  max = 12,
  step,
  defaultValue = 0,
  ghost,
  unit = "dB",
  taper = "fader",
  size = "default",
  disabled = false,
  className,
}: FaderProps) {
  const labelId = useId();
  const control = useValueControl({
    value,
    onLive,
    onCommit,
    min,
    max,
    ...(step !== undefined ? { step } : {}),
    taper,
    unit,
    defaultValue,
    disabled,
    orientation: "vertical",
  });
  const ghostRatio = ghost === undefined ? undefined : valueToRatio(ghost, min, max, taper);

  return (
    <div className={cn("inline-flex flex-col items-center gap-1 self-start", className)}>
      <div
        {...control.props}
        aria-labelledby={labelId}
        className={cn(
          "focus-ring relative touch-none select-none",
          size === "touch" ? "h-64 w-14" : "h-48 w-11",
          disabled && "pointer-events-none",
        )}
      >
        <span aria-hidden="true" className="absolute inset-y-0 left-1/2 w-4 -translate-x-1/2 rounded-full bg-surface-container-highest">
          <span
            className={cn("absolute inset-x-0 bottom-0 rounded-full", disabled ? "bg-on-surface/38" : "bg-primary")}
            style={{ height: `${control.ratio * 100}%` }}
          />
        </span>
        {ghostRatio !== undefined ? (
          <span aria-hidden="true" className="absolute left-1/2 -translate-x-1/2" style={{ bottom: `${ghostRatio * 100}%` }}>
            <span className="block h-1 w-8 -translate-y-1/2 rounded-full bg-outline" />
          </span>
        ) : null}
        <span aria-hidden="true" className="absolute left-1/2 -translate-x-1/2" style={{ bottom: `${control.ratio * 100}%` }}>
          <span
            className={cn(
              "block h-6 w-8 -translate-y-1/2 rounded-small shadow-level1",
              disabled ? "bg-on-surface/38" : "bg-primary",
            )}
          />
        </span>
      </div>
      <span id={labelId} className="text-label-medium text-on-surface">
        {label}
      </span>
    </div>
  );
}
