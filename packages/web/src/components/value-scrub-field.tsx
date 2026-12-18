import { readingWidth, RollingNumber } from "../lib/rolling-number";
import { cn } from "../lib/cn";
import { formatValue, useValueControl, type Taper } from "../lib/value-control";

/**
 * A number you drag. Horizontal drag changes it. The field shows the value.
 */

export interface ValueScrubFieldProps {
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

export function ValueScrubField({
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
}: ValueScrubFieldProps) {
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
    orientation: "horizontal",
  });
  return (
    <div
      data-dragging={control.dragging || undefined}
      {...control.props}
      aria-label={label}
      className={cn(
        "focus-ring inline-flex min-w-24 cursor-ew-resize touch-none select-none items-center justify-end self-start rounded-small bg-surface-container px-3 py-2 text-title-small tabular-nums text-on-surface",
        disabled && "pointer-events-none text-on-surface/38",
        className,
      )}
    >
      <span className="aq-reading-slot" data-measure={readingWidth(min, max, step, unit)}>
        <RollingNumber animate={!control.dragging}>{formatValue(value, unit)}</RollingNumber>
      </span>
    </div>
  );
}
