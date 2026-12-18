import { RollingNumber } from "../lib/rolling-number";
import { useDisplayValues } from "../lib/value-motion";
import { cva } from "class-variance-authority";
import { useId } from "react";
import { cn } from "../lib/cn";
import { formatValue, useValueControl, type Taper } from "../lib/value-control";

/**
 * A rotary control. Drag up to increase. The tick sweeps 270 degrees.
 */

export interface KnobProps {
  label: string;
  value: number;
  onLive: (value: number) => void;
  onCommit: (value: number) => void;
  onCancel?: (original: number) => void;
  min?: number;
  max?: number;
  step?: number;
  defaultValue?: number;
  unit?: string;
  taper?: Taper;
  /** Diameter of the target, 48, 64 or 80 px. */
  size?: "small" | "default" | "touch";
  disabled?: boolean;
  className?: string;
}

const dial = cva("aq-knob state-layer focus-ring relative cursor-ns-resize touch-none select-none rounded-full", {
  variants: {
    size: { small: "size-12", default: "size-16", touch: "size-20" },
    disabled: { true: "pointer-events-none text-on-surface/38", false: "text-primary" },
  },
});

// A 270° sweep from lower left to lower right. Both marks use the same ratio.
const sweep = "M 11.494 52.506 A 29 29 0 1 1 52.506 52.506";

export function Knob({
  label,
  value,
  onLive,
  onCommit,
  onCancel,
  min = 0,
  max = 100,
  step,
  defaultValue = 0,
  unit,
  taper = "linear",
  size = "default",
  disabled = false,
  className,
}: KnobProps) {
  const labelId = useId();
  const control = useValueControl({
    value,
    onLive,
    onCommit,
    min,
    max,
    ...(step !== undefined ? { step } : {}),
    taper,
    ...(unit !== undefined ? { unit } : {}),
    defaultValue,
    disabled,
    gesture: "dial",
    ...(onCancel ? { onCancel } : {}),
    orientation: "vertical",
  });
  const { shown: [position], ...motion } = useDisplayValues<[number]>(
    [control.ratio], control.dragging, [min, max, taper].join("/"),
  );
  const integers = Number.isInteger(step) && Number.isInteger(min) && Number.isInteger(max);
  const angle = -135 + position * 270;

  return (
    <div className={cn("inline-flex max-w-full flex-col items-center gap-3 self-start text-center compact:gap-2", className)}>
      <div
        {...motion}
        {...control.props}
        data-dragging={control.dragging || undefined}
        data-disabled={disabled || undefined}
        aria-labelledby={labelId}
        className={dial({ size, disabled })}
      >
        {/* eslint-disable-next-line @authentiq-tech/no-inline-svg -- Live value plot with a fractional stroke, like Progress. */}
        <svg aria-hidden="true" viewBox="0 0 64 64" className="absolute inset-0 size-full"
          fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
          <path d={sweep} className={disabled ? "text-on-surface/12" : "text-secondary-container"} />
          {position > 0 && (
            <path data-sweep="" d={sweep} pathLength="1" strokeDasharray={`${position} 1`} />
          )}
        </svg>
        <span aria-hidden="true" className={cn(
          "aq-dial-face absolute rounded-full",
          disabled ? "bg-surface-container-highest" : "bg-primary shadow-level1",
        )}>
          <span data-needle="" className="absolute inset-0" style={{ transform: `rotate(${angle}deg)` }}>
            <span className={cn("aq-dial-tick absolute left-1/2 w-1 -translate-x-1/2 rounded-full",
              disabled ? "bg-on-surface/38" : "bg-on-primary")} />
          </span>
        </span>
      </div>
      <span id={labelId} className="max-w-full wrap-anywhere text-label-medium text-on-surface">
        {label || "Knob"}
      </span>
      <bdi dir="ltr" className="grid max-w-full wrap-anywhere text-title-small tabular-nums text-primary">
        <span aria-hidden="true" className="invisible col-start-1 row-start-1">
          {unit === "dB" ? "+" : min < 0 ? "−" : ""}{Math.ceil(Math.max(Math.abs(min), Math.abs(max)))}{integers ? "" : ".000"} {unit}
        </span>
        <span className="col-start-1 row-start-1">
          <RollingNumber animate={!control.dragging}>
            {(unit === "dB" && Math.round(value * 1000) > 0 ? "+" : "") + formatValue(value, unit)}
          </RollingNumber>
        </span>
      </bdi>
    </div>
  );
}
