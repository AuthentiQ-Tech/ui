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
  disabled?: boolean;
  className?: string;
}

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
  const angle = -135 + control.ratio * 270;

  return (
    <div className={cn("inline-flex max-w-full flex-col items-center gap-3 self-start text-center compact:gap-2", className)}>
      <div
        {...control.props}
        data-dragging={control.dragging || undefined}
        data-disabled={disabled || undefined}
        aria-labelledby={labelId}
        className={cn(
          "state-layer focus-ring relative cursor-ns-resize text-on-primary size-16 touch-none select-none rounded-full shadow-level1",
          disabled ? "pointer-events-none bg-surface-container-highest" : "bg-primary",
        )}
      >
        <span aria-hidden="true" className="absolute inset-1" style={{ transform: `rotate(${angle}deg)` }}>
          <span className={cn("absolute left-1/2 top-0 h-4 w-1 -translate-x-1/2 rounded-full", disabled ? "bg-on-surface/38" : "bg-on-primary")} />
        </span>
      </div>
      <span id={labelId} className="max-w-full wrap-anywhere text-label-medium text-on-surface">
        {label || "Knob"}
      </span>
      <bdi dir="ltr" className="grid max-w-full wrap-anywhere text-title-small tabular-nums text-primary">
        <span aria-hidden="true" className="invisible col-start-1 row-start-1">
          {-Math.ceil(Math.max(Math.abs(min), Math.abs(max)))}.000 {unit}
        </span>
        <span className="col-start-1 row-start-1">{formatValue(value, unit)}</span>
      </bdi>
    </div>
  );
}
