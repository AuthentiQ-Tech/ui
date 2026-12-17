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
  min?: number;
  max?: number;
  step?: number;
  defaultValue?: number;
  unit?: string;
  taper?: Taper;
  disabled?: boolean;
  className?: string;
}

export function Knob({
  label,
  value,
  onLive,
  onCommit,
  min = 0,
  max = 100,
  step,
  defaultValue = 0,
  unit,
  taper = "linear",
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
    orientation: "vertical",
  });
  const angle = -135 + control.ratio * 270;

  return (
    <div className={cn("inline-flex flex-col items-center gap-1 self-start", className)}>
      <div
        {...control.props}
        aria-labelledby={labelId}
        className={cn(
          "focus-ring relative size-16 touch-none select-none rounded-full border border-outline-variant bg-surface-container-highest",
          disabled && "pointer-events-none",
        )}
      >
        <span aria-hidden="true" className="absolute inset-1" style={{ transform: `rotate(${angle}deg)` }}>
          <span className={cn("absolute left-1/2 top-0 h-4 w-1 -translate-x-1/2 rounded-full", disabled ? "bg-on-surface/38" : "bg-primary")} />
        </span>
      </div>
      <span id={labelId} className="text-label-medium text-on-surface">
        {label}
      </span>
      <span className="text-title-small text-secondary">{formatValue(value, unit)}</span>
    </div>
  );
}
