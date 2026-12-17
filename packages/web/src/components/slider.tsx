import { useId, useState, type KeyboardEvent, type PointerEvent } from "react";
import { cn } from "../lib/cn";
import { useValueControl, valueToRatio, type Taper } from "../lib/value-control";

/**
 * M3 expressive slider. SliderTokens: 16dp track, 4×44 handle, primary active
 * track, secondary-container inactive track, inverse value indicator.
 */

interface SliderBase {
  /** Name of the control. */
  label: string;
  /** Lowest value. */
  min?: number;
  /** Highest value. */
  max?: number;
  /** Snap size. Omit it for a continuous slider. */
  step?: number;
  /** Draws a stop at each step. */
  marks?: boolean;
  /** Active track grows from the middle. */
  centered?: boolean;
  /** Shows the value while the control is focused or dragged. */
  showValue?: boolean;
  /** Vertical travel. */
  orientation?: "horizontal" | "vertical";
  /** linear, log for Hz, or fader for dB. Range sliders stay linear. */
  taper?: Taper;
  /** Spoken with the value. */
  unit?: string;
  /** Double-click and Alt+click restore this value. */
  defaultValue?: number;
  /** Blocks the pointer and the keyboard. */
  disabled?: boolean;
  className?: string;
}

export type SliderProps = SliderBase &
  (
    | {
        /** One thumb. */
        range?: false;
        value: number;
        onValueChange: (value: number) => void;
        onCommit?: (value: number) => void;
      }
    | {
        /** Two thumbs. */
        range: true;
        value: readonly [number, number];
        onValueChange: (value: [number, number]) => void;
        onCommit?: (value: [number, number]) => void;
      }
  );

function snap(value: number, min: number, max: number, step: number | undefined) {
  const clamped = Math.min(max, Math.max(min, value));
  if (step === undefined || step <= 0) return clamped;
  const steps = Math.round((clamped - min) / step);
  return Math.min(max, Math.max(min, min + steps * step));
}

export function Slider(props: SliderProps) {
  const {
    label,
    min = 0,
    max = 100,
    step,
    marks = false,
    centered = false,
    showValue = false,
    orientation = "horizontal",
    taper = "linear",
    unit,
    defaultValue,
    disabled = false,
    className,
  } = props;
  const vertical = orientation === "vertical";
  const range = props.range === true;
  const start = range ? props.value[0] : props.value;
  const end = range ? props.value[1] : props.value;
  const labelId = useId();
  const [activeThumb, setActiveThumb] = useState<0 | 1>(0);
  const [rangeDragging, setRangeDragging] = useState(false);
  const control = useValueControl({
    value: start,
    min,
    max,
    ...(step !== undefined ? { step } : {}),
    taper: range ? "linear" : taper,
    ...(unit !== undefined ? { unit } : {}),
    defaultValue: defaultValue ?? min,
    disabled,
    orientation,
    onLive: (next) => {
      if (props.range === true) return;
      props.onValueChange(next);
    },
    onCommit: (next) => {
      if (props.range === true) return;
      props.onCommit?.(next);
    },
  });

  function percent(value: number) {
    if (range || taper === "linear") {
      if (max === min) return 0;
      return ((value - min) / (max - min)) * 100;
    }
    return valueToRatio(value, min, max, taper) * 100;
  }

  function fromPointer(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = vertical
      ? 1 - (event.clientY - rect.top) / rect.height
      : (event.clientX - rect.left) / rect.width;
    return snap(min + Math.min(1, Math.max(0, ratio)) * (max - min), min, max, step);
  }

  function commitPair(nextStart: number, nextEnd: number, commit: boolean) {
    if (!range) {
      props.onValueChange(nextStart);
      if (commit) props.onCommit?.(nextStart);
      return;
    }
    const pair: [number, number] = nextStart <= nextEnd ? [nextStart, nextEnd] : [nextEnd, nextStart];
    props.onValueChange(pair);
    if (commit) props.onCommit?.(pair);
  }

  function move(next: number, commit: boolean, thumb: 0 | 1 = activeThumb) {
    if (range) {
      if (thumb === 0) commitPair(next, end, commit);
      else commitPair(start, next, commit);
      return;
    }
    commitPair(next, next, commit);
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (disabled) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const next = fromPointer(event);
    const thumb: 0 | 1 = range && Math.abs(next - start) > Math.abs(next - end) ? 1 : 0;
    if (range) setActiveThumb(thumb);
    setRangeDragging(true);
    move(next, false, thumb);
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!rangeDragging || disabled) return;
    move(fromPointer(event), false);
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    if (!rangeDragging) return;
    setRangeDragging(false);
    move(fromPointer(event), true);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (disabled) return;
    const delta = step && step > 0 ? step : (max - min) / 100;
    const current = range && activeThumb === 1 ? end : start;
    const key = event.key;
    let next = current;
    if (key === "ArrowRight" || key === "ArrowUp") next = current + delta;
    else if (key === "ArrowLeft" || key === "ArrowDown") next = current - delta;
    else if (key === "PageUp") next = current + delta * 10;
    else if (key === "PageDown") next = current - delta * 10;
    else if (key === "Home") next = min;
    else if (key === "End") next = max;
    else return;
    event.preventDefault();
    move(snap(next, min, max, step), true);
  }

  const startPct = percent(start);
  const endPct = percent(end);
  const activeLeft = range ? Math.min(startPct, endPct) : centered ? Math.min(startPct, 50) : 0;
  const activeWidth = range ? Math.abs(endPct - startPct) : centered ? Math.abs(startPct - 50) : startPct;
  const stopCount = step && step > 0 ? Math.round((max - min) / step) : 0;
  const shown = range && activeThumb === 1 ? end : start;
  const dragging = range ? rangeDragging : control.dragging;

  return (
    <div className={cn("flex w-full min-w-40 flex-col gap-1", vertical && "h-48 w-11", className)}>
      <span className="text-label-large text-on-surface" id={labelId}>
        {label}
      </span>
      <div
        aria-labelledby={labelId}
        className={cn(
          "focus-ring relative touch-none select-none",
          vertical ? "h-full w-11" : "h-11 w-full",
          disabled && "pointer-events-none",
        )}
        {...(range
          ? {
              role: "slider" as const,
              tabIndex: disabled ? -1 : 0,
              "aria-valuemin": min,
              "aria-valuemax": max,
              "aria-valuenow": shown,
              "aria-valuetext": `${start} to ${end}`,
              "aria-orientation": vertical ? ("vertical" as const) : ("horizontal" as const),
              ...(disabled ? { "aria-disabled": true as const } : {}),
              onPointerDown,
              onPointerMove,
              onPointerUp,
              onPointerCancel: onPointerUp,
              onKeyDown,
            }
          : control.props)}
      >
        <span
          aria-hidden="true"
          className={cn(
            "absolute rounded-full",
            vertical ? "inset-y-0 left-1/2 w-4 -translate-x-1/2" : "inset-x-0 top-1/2 h-4 -translate-y-1/2",
            disabled ? "bg-on-surface/12" : "bg-secondary-container",
          )}
        >
          <span
            className={cn("absolute rounded-full", disabled ? "bg-on-surface/38" : "bg-primary", vertical ? "w-full" : "h-full")}
            style={vertical ? { bottom: `${activeLeft}%`, height: `${activeWidth}%` } : { left: `${activeLeft}%`, width: `${activeWidth}%` }}
          />
        </span>
        {marks && stopCount > 0
          ? Array.from({ length: stopCount + 1 }, (_, index) => {
              const at = (index / stopCount) * 100;
              return (
                <span
                  key={at}
                  aria-hidden="true"
                  className="absolute size-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-on-secondary-container"
                  style={vertical ? { bottom: `${at}%`, left: "50%" } : { left: `${at}%`, top: "50%" }}
                />
              );
            })
          : null}
        <Thumb percent={startPct} vertical={vertical} disabled={disabled} />
        {range ? <Thumb percent={endPct} vertical={vertical} disabled={disabled} /> : null}
        {showValue && dragging ? (
          <span
            className="absolute -translate-x-1/2 rounded-extra-small bg-inverse-surface px-2 py-1 text-label-large text-inverse-on-surface"
            style={vertical ? { bottom: `${percent(shown)}%`, left: "100%" } : { left: `${percent(shown)}%`, bottom: "100%" }}
          >
            {shown}
          </span>
        ) : null}
      </div>
    </div>
  );
}

function Thumb({ percent, vertical, disabled }: { percent: number; vertical: boolean; disabled: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute h-11 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full",
        disabled ? "bg-on-surface/38" : "bg-primary",
      )}
      style={vertical ? { bottom: `${percent}%`, left: "50%", transform: "translate(-50%, 50%)" } : { left: `${percent}%`, top: "50%" }}
    />
  );
}
