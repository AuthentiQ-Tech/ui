import { readingWidth, RollingNumber } from "../lib/rolling-number";
import { useDisplayValues } from "../lib/value-motion";
import { useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { cn } from "../lib/cn";
import { formatValue, snapValue, useValueControl, valueToRatio, type Taper } from "../lib/value-control";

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
  const thumbs = useRef<Array<HTMLSpanElement | null>>([]);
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
    return snapValue(min + Math.min(1, Math.max(0, ratio)) * (max - min), min, max, step);
  }

  function move(next: number, commit: boolean, thumb = activeThumb) {
    if (!props.range) return;
    const pair: [number, number] = thumb === 0 ? [Math.min(next, end), end] : [start, Math.max(start, next)];
    props.onValueChange(pair);
    if (commit) props.onCommit?.(pair);
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (disabled) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const next = fromPointer(event);
    const upper = start === end ? next > end : Math.abs(next - start) > Math.abs(next - end);
    const thumb = upper ? 1 : 0;
    thumbs.current[thumb]?.focus({ preventScroll: true });
    setActiveThumb(thumb);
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

  function onKeyDown(event: KeyboardEvent<HTMLSpanElement>, thumb: 0 | 1) {
    if (disabled) return;
    const delta = step && step > 0 ? step : (max - min) / 100;
    const current = thumb === 1 ? end : start;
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
    move(snapValue(next, min, max, step), true, thumb);
  }

  const dragging = range ? rangeDragging : control.dragging;
  const { shown: [startPct, endPct], ...motion } = useDisplayValues<[number, number]>(
    [percent(start), percent(end)], dragging, [orientation, range, min, max, taper].join("/"),
  );
  const origin = centered && !range ? 50 : 0;
  const activeLeft = range ? startPct : Math.min(startPct, origin);
  const activeRight = range ? endPct : Math.max(startPct, origin);
  // Extend the two caps past the travel endpoints. Every stop sits inside the paint.
  const cuts = [0, ...new Set([startPct, endPct, origin].filter(n => n > 0 && n < 100).sort((a,b)=>a-b)), 100];
  const isThumb = (n: number) => n === startPct || n === endPct;
  const offset = (n: number) => isThumb(n) ? "var(--clearance)" : n === 0 || n === 100 ? "var(--cap-offset)" : "0px";
  const stopCount = marks && step && step > 0 ? Math.ceil((max - min) / step) : 0;
  const shownPct = range && activeThumb === 1 ? endPct : startPct;
  const shown = range && activeThumb === 1 ? end : start;

  return (
    <div className={cn("flex w-full min-w-0 flex-col gap-2 compact:gap-1", vertical && "items-center", showValue && !vertical && "pb-9", className)}>
      <span className={cn("text-label-large wrap-anywhere", disabled ? "text-on-surface/38" : "text-on-surface")} id={labelId}>
        {label}
      </span>
      <div
        {...motion}
        data-disabled={disabled || undefined}
        data-dragging={dragging || undefined}
        data-vertical={vertical || undefined}
        aria-labelledby={labelId}
        className={cn(
          "aq-slider relative touch-none select-none rounded-full",
          vertical ? "h-48 w-11 my-2" : "h-11 mx-2",
          disabled && "pointer-events-none",
        )}
        {...(range
          ? {
              role: "group" as const,
              onPointerDown,
              onPointerMove,
              onPointerUp,
              onPointerCancel: onPointerUp,
            }
          : control.props)}
      >
        {cuts.slice(1).map((to, i) => {
          const from = cuts[i] ?? 0;
          const low = `calc(${from}% + ${offset(from)})`;
          const high = `calc(${100 - to}% + ${offset(to)})`;
          return <span key={i} aria-hidden="true" className="aq-track"
            data-filled={(from >= activeLeft && to <= activeRight) || undefined}
            data-start={from === 0 && !isThumb(from) || undefined}
            data-end={to === 100 && !isThumb(to) || undefined}
            style={vertical ? {bottom:low, top:high} : {left:low, right:high}}/>;
        })}
        {stopCount > 0
          ? Array.from({ length: stopCount + 1 }, (_, index) => {
              const at = percent(Math.min(max, min + index * (step ?? 0)));
              if (isThumb(at)) return null;
              const active = at >= activeLeft && at <= activeRight;
              return (
                <span
                  key={at}
                  aria-hidden="true"
                  className={cn("aq-stop absolute -translate-x-1/2 -translate-y-1/2 rounded-full",
                    disabled ? "bg-on-surface/38" : active ? "bg-on-primary" : "bg-on-secondary-container")}
                  style={vertical ? { top: `${100 - at}%`, left: "50%" } : { left: `${at}%`, top: "50%" }}
                />
              );
            })
          : null}
        {([0, 1] as const).slice(0, range ? 2 : 1).map(index => {
          const at = index === 0 ? startPct : endPct;
          return <span key={index}
            ref={node => { thumbs.current[index] = node; }}
            {...(range ? {
              role: "slider", tabIndex: disabled ? -1 : 0,
              "aria-label": label + (index ? " maximum" : " minimum"),
              "aria-valuemin": index ? start : min, "aria-valuemax": index ? max : end,
              "aria-valuenow": index ? end : start,
              "aria-valuetext": formatValue(index ? end : start, unit),
              "aria-orientation": orientation, "aria-disabled": disabled || undefined,
              onFocus: () => setActiveThumb(index),
              onKeyDown: (event: KeyboardEvent<HTMLSpanElement>) => onKeyDown(event, index),
            } : { "aria-hidden": true })}
            data-active={(!range || activeThumb === index) || undefined}
            className={cn("aq-handle focus-ring absolute -translate-x-1/2 -translate-y-1/2 rounded-full",
              disabled ? "bg-on-surface/38" : "bg-primary")}
            style={vertical ? {top: `${100-at}%`, left:"50%"} : {left:`${at}%`, top:"50%"}} />;
        })}
        {showValue && !disabled && (
          <span aria-hidden="true"
            className={cn("aq-value pointer-events-none absolute z-10 rounded-full bg-inverse-surface px-2 py-1 text-label-large whitespace-nowrap text-inverse-on-surface",
              vertical ? "left-full ml-2 -translate-y-1/2" : "top-full mt-2 -translate-x-1/2")}
            style={vertical ? {top:`${100-shownPct}%`} : {left:`clamp(5ch, ${shownPct}%, 100% - 5ch)`}}>
            <span className="aq-reading-slot" data-measure={readingWidth(min, max, step, unit)}>
              <RollingNumber animate={!dragging}>{formatValue(shown, unit)}</RollingNumber>
            </span>
          </span>
        )}
      </div>
    </div>
  );
}
