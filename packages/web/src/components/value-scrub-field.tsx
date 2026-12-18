import { DragHandleIcon } from "@authentiq-tech/icons";
import { readingWidth, RollingNumber, stepReading } from "../lib/rolling-number";
import { cn } from "../lib/cn";
import { useValueControl, type Taper } from "../lib/value-control";

/**
 * A number you drag. Horizontal drag changes it. The field shows the value.
 */

export interface ValueScrubFieldProps {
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

export function ValueScrubField({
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
    gesture: "dial",
    ...(onCancel ? { onCancel } : {}),
    orientation: "horizontal",
  });
  const reading = stepReading(value, min, max, step) + (unit ? " " + unit : "");
  return (
    <div
      data-disabled={disabled || undefined}
      data-dragging={control.dragging || undefined}
      {...control.props}
      aria-label={label}
      aria-valuetext={reading}
      className={cn(
        "aq-scrub state-layer focus-ring relative inline-flex shrink-0 min-h-11 min-w-24 gap-2 cursor-ew-resize touch-none select-none items-center justify-between self-start rounded-medium bg-surface-container-high px-3 py-2 text-title-small tabular-nums text-on-surface",
        disabled && "pointer-events-none text-on-surface/38",
        className,
      )}
    >
      <DragHandleIcon aria-hidden="true" className="pointer-events-none size-4 shrink-0" />
      <span className="aq-reading-slot pointer-events-none whitespace-nowrap" data-measure={readingWidth(min, max, step, unit)}>
        {/* A cancelled drag must not roll from the discarded preview. */}
        <RollingNumber key={control.dragging ? "live" : "saved"} animate={!control.dragging}>{reading}</RollingNumber>
      </span>
    </div>
  );
}
