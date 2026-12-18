import { SliderTrack } from "./slider-track";
import { formatValue, useValueControl, valueToRatio } from "../lib/value-control";
import { useDisplayValues } from "../lib/value-motion";
import { RollingNumber, stepReading } from "../lib/rolling-number";
import { useId, useRef } from "react";
import { cn } from "../lib/cn";

/**
 * A centered pan control. Zero is the middle of the track.
 */

export interface PanProps {
  label: string;
  value: number;
  onLive: (value: number) => void;
  onCommit: (value: number) => void;
  onCancel?: (original: number) => void;
  min?: number;
  max?: number;
  step?: number;
  defaultValue?: number;
  disabled?: boolean;
  className?: string;
}

function panText(value: number): string {
  const rounded = Number(formatValue(value));
  if (rounded === 0) return "center";
  return rounded < 0 ? `left ${Math.abs(rounded)}` : `right ${rounded}`;
}

export function Pan({
  label,
  value,
  onLive,
  onCommit,
  onCancel,
  min = -100,
  max = 100,
  step,
  defaultValue = 0,
  disabled = false,
  className,
}: PanProps) {
  const labelId = useId();
  const handlePress = useRef(false);
  const firstOnHandle = useRef(false);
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
    gesture: "rail",
    ...(onCancel ? { onCancel } : {}),
    orientation: "horizontal",
  });
  const { shown: [position], ...motion } = useDisplayValues<[number]>(
    [control.ratio], control.dragging, [min, max].join("/"),
  );

  const magnitude = stepReading(Math.abs(value), min, max, step);
  const reading = (Number(magnitude) === 0 ? "" : value < 0 ? "−" : "+") + magnitude;
  const startPct = position * 100;
  const origin = valueToRatio(0, min, max, "linear") * 100;
  return (
    <div className={cn("flex w-full min-w-0 max-w-sm flex-col gap-3", className)}>
      <span id={labelId} className={cn("wrap-anywhere text-label-large", disabled ? "text-on-surface/38" : "text-on-surface")}>
        {label}
      </span>
      <div
        {...motion}
        {...control.props}
        onPointerDownCapture={event => {
          handlePress.current = event.target instanceof Element && !!event.target.closest("[data-cap]");
        }}
        onClick={event => {
          if (event.detail === 1) firstOnHandle.current = handlePress.current;
        }}
        onDoubleClick={() => {
          // A rail seek moves the handle under the second click.
          if (firstOnHandle.current && value !== defaultValue) control.props.onDoubleClick();
        }}
        data-disabled={disabled || undefined}
        data-dragging={control.dragging || undefined}
        aria-labelledby={labelId}
        aria-valuetext={panText(value)}
        className={cn("aq-slider relative mx-2 h-11 touch-none select-none", disabled && "pointer-events-none")}
      >
        <span aria-hidden="true" data-cap="" className="absolute z-10 top-1/2 grid h-11 w-6 -translate-x-1/2 -translate-y-1/2 place-items-center cursor-ew-resize"
          style={{ left: `${startPct}%` }}>
          <span data-active="" className={cn("aq-handle rounded-full", disabled ? "bg-on-surface/38" : "bg-primary")} />
        </span>
        <SliderTrack startPct={startPct} origin={origin}
          activeLeft={Math.min(startPct, origin)} activeRight={Math.max(startPct, origin)} />
      </div>
      <div aria-hidden="true" dir="ltr" className={cn("flex items-baseline justify-between gap-1 text-label-small", disabled ? "text-on-surface/38" : "text-on-surface-variant")}>
        <span className="flex-1">L</span>
        <span className={cn("aq-reading-slot tabular-nums", !disabled && "text-primary")}
          data-measure={step ? "+" + stepReading(Math.max(Math.abs(min), Math.abs(max)), min, max, step) : ""}>
          <RollingNumber key={control.dragging ? "live" : "saved"} animate={!control.dragging}>{reading}</RollingNumber>
        </span>
        <span className="flex-1 text-end">R</span>
      </div>
    </div>
  );
}
