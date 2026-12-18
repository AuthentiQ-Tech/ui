import { useDisplayValues } from "../lib/value-motion";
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
  const { shown: [position], ...motion } = useDisplayValues<[number]>(
    [control.ratio], control.dragging, [min, max, taper].join("/"),
  );

  return (
    <div
      {...motion}
      {...control.props}
      aria-label={label}
      className={cn(
        "focus-ring inline-flex min-w-24 cursor-ew-resize touch-none select-none items-center justify-end self-start rounded-small bg-surface-container px-3 py-2 text-title-small text-on-surface",
        disabled && "pointer-events-none text-on-surface/38",
        className,
      )}
    >
      <span style={{ opacity: `calc(1 - var(--md-sys-state-dragged-opacity) * ${Math.min(1, Math.abs(position - control.ratio) * 4)})` }}>
        {formatValue(value, unit)}
      </span>
    </div>
  );
}
