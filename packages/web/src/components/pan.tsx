import { useDisplayValues } from "../lib/value-motion";
import { useId } from "react";
import { cn } from "../lib/cn";
import { useValueControl } from "../lib/value-control";

/**
 * A centered pan control. Zero is the middle of the track.
 */

export interface PanProps {
  label: string;
  value: number;
  onLive: (value: number) => void;
  onCommit: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  defaultValue?: number;
  disabled?: boolean;
  className?: string;
}

function panText(value: number): string {
  const rounded = Math.round(value);
  if (rounded === 0) return "center";
  return rounded < 0 ? `left ${Math.abs(rounded)}` : `right ${rounded}`;
}

export function Pan({
  label,
  value,
  onLive,
  onCommit,
  min = -100,
  max = 100,
  step,
  defaultValue = 0,
  disabled = false,
  className,
}: PanProps) {
  const labelId = useId();
  const control = useValueControl({
    value,
    onLive,
    onCommit,
    min,
    max,
    ...(step !== undefined ? { step } : {}),
    taper: "linear",
    defaultValue,
    disabled,
    orientation: "horizontal",
  });
  const { shown: [position], ...motion } = useDisplayValues<[number]>(
    [control.ratio], control.dragging, [min, max].join("/"),
  );

  return (
    <div className={cn("flex w-full min-w-40 max-w-sm flex-col gap-2", className)}>
      <span id={labelId} className="text-label-large text-on-surface">
        {label}
      </span>
      <div
        {...motion}
        {...control.props}
        aria-labelledby={labelId}
        aria-valuetext={panText(value)}
        className={cn("focus-ring relative h-11 w-full rounded-medium touch-none select-none", disabled && "pointer-events-none")}
      >
        <span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-4 -translate-y-1/2 rounded-full bg-secondary-container">
          <span className="absolute left-1/2 top-0 h-full w-1 -translate-x-1/2 bg-outline" />
        </span>
        <span aria-hidden="true" className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: `${position * 100}%` }}>
          <span className={cn("block h-11 w-1 rounded-full", disabled ? "bg-on-surface/38" : "bg-primary")} />
        </span>
      </div>
      <div aria-hidden="true" dir="ltr" className="flex justify-between text-label-small text-on-surface-variant">
        <span>L</span>
        <span>R</span>
      </div>
    </div>
  );
}
