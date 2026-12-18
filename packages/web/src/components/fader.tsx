import { useDisplayValues } from "../lib/value-motion";
import { useId } from "react";
import { cn } from "../lib/cn";
import { useValueControl, valueToRatio, type Taper } from "../lib/value-control";

/**
 * A channel fader. 0 dB sits at 75% of the travel. Pass ghost={0} to mark unity.
 */

export interface FaderProps {
  /** Name of the channel or send. */
  label: string;
  value: number;
  onLive: (value: number) => void;
  onCommit: (value: number) => void;
  onCancel?: (original: number) => void;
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
  /** Touch makes the target 56 wide and 256 tall. */
  size?: "default" | "touch";
  disabled?: boolean;
  className?: string;
}

export function Fader({
  label,
  value,
  onLive,
  onCommit,
  onCancel,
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
    gesture: "rail",
    ...(onCancel ? { onCancel } : {}),
    orientation: "vertical",
  });
  const { shown: [position], ...motion } = useDisplayValues<[number]>(
    [control.ratio], control.dragging, [min, max, taper].join("/"),
  );
  const ghostRatio = ghost === undefined ? undefined : valueToRatio(ghost, min, max, taper);

  return (
    <div className={cn("inline-flex max-w-full flex-col items-center gap-3 self-start text-center compact:gap-2", className)}>
      <div
        {...motion}
        {...control.props}
        data-dragging={control.dragging || undefined}
        data-disabled={disabled || undefined}
        aria-labelledby={labelId}
        className={cn(
          "aq-fader state-layer focus-ring relative cursor-ns-resize text-primary touch-none select-none rounded-medium",
          size === "touch" ? "h-64 w-14" : "h-48 w-11",
          disabled && "pointer-events-none",
        )}
      >
        <span data-travel="" aria-hidden="true" className="absolute inset-y-3 left-1/2 w-4 -translate-x-1/2">
          <span className="absolute inset-x-0 -inset-y-2 overflow-hidden rounded-full">
            <span className="absolute inset-x-0 inset-y-2">
              <span className="absolute inset-x-0 -top-2 rounded-full bg-secondary-container"
                style={{ bottom: `calc(${position * 100}% + 1rem)` }} />
              <span className={cn("absolute inset-x-0 -bottom-2 rounded-full", disabled ? "bg-on-surface/38" : "bg-primary")}
                style={{ top: `calc(${(1 - position) * 100}% + 1rem)` }} />
            </span>
          </span>
          {ghostRatio !== undefined && (
            <span className="absolute left-1/2 h-1 flex w-11 -translate-x-1/2 translate-y-1/2 justify-between"
              data-ghost="" style={{ bottom: `${ghostRatio * 100}%` }}>
              <span className="w-1 rounded-full bg-on-surface-variant" />
              <span className="w-1 rounded-full bg-on-surface-variant" />
            </span>
          )}
          <span data-cap="" className={cn(
            "absolute left-1/2 grid h-6 w-8 -translate-x-1/2 translate-y-1/2 place-items-center rounded-small shadow-level1",
            disabled ? "bg-on-surface/38" : "bg-primary",
          )} style={{ bottom: `${position * 100}%` }}>
            <span className="aq-fader-grip h-1 w-5 rounded-full bg-on-primary" />
          </span>
        </span>
      </div>
      <span id={labelId} className="max-w-full wrap-anywhere text-label-medium text-on-surface">
        {label || "Fader"}
      </span>
    </div>
  );
}
