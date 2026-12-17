import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

/**
 * Shared contract for sliders, faders, knobs, and other dragged values.
 * Tapers: linear, log (Hz), and fader (0 dB at 75% travel, −60 dB floor).
 */

export type Taper = "linear" | "log" | "fader";

const FADER_ZERO = 0.75;
const FADER_FLOOR = -60;

export interface ValueControlOptions {
  value: number;
  onLive: (value: number) => void;
  onCommit: (value: number) => void;
  defaultValue: number;
  min: number;
  max: number;
  step?: number;
  taper?: Taper;
  /** Spoken after the number, for example dB or Hz. */
  unit?: string;
  disabled?: boolean;
  orientation?: "horizontal" | "vertical";
}

export function snapValue(value: number, min: number, max: number, step: number | undefined): number {
  const clamped = Math.min(max, Math.max(min, value));
  if (step === undefined || step <= 0) return clamped;
  const steps = Math.round((clamped - min) / step);
  return Math.min(max, Math.max(min, min + steps * step));
}

function faderFloor(min: number): number {
  return min < 0 ? Math.max(min, FADER_FLOOR) : min;
}

/** Maps a value onto 0–1 travel. */
export function valueToRatio(value: number, min: number, max: number, taper: Taper = "linear"): number {
  if (taper === "log") {
    const safeMin = Math.max(min, Number.MIN_VALUE);
    const safeMax = Math.max(max, safeMin * 1.000001);
    const safe = Math.min(safeMax, Math.max(safeMin, value));
    return Math.log(safe / safeMin) / Math.log(safeMax / safeMin);
  }
  if (taper === "fader") {
    const floor = faderFloor(min);
    const clamped = Math.min(max, Math.max(floor, value));
    if (clamped <= 0) {
      const span = 0 - floor;
      return span === 0 ? 0 : FADER_ZERO * ((clamped - floor) / span);
    }
    const top = Math.max(max, 0);
    return top === 0 ? FADER_ZERO : FADER_ZERO + (1 - FADER_ZERO) * (clamped / top);
  }
  if (max === min) return 0;
  return (Math.min(max, Math.max(min, value)) - min) / (max - min);
}

/** Maps 0–1 travel back to a value. */
export function ratioToValue(ratio: number, min: number, max: number, taper: Taper = "linear"): number {
  const travel = Math.min(1, Math.max(0, ratio));
  if (taper === "log") {
    const safeMin = Math.max(min, Number.MIN_VALUE);
    const safeMax = Math.max(max, safeMin * 1.000001);
    return safeMin * (safeMax / safeMin) ** travel;
  }
  if (taper === "fader") {
    const floor = faderFloor(min);
    if (travel <= FADER_ZERO) return floor + (travel / FADER_ZERO) * (0 - floor);
    const top = Math.max(max, 0);
    return ((travel - FADER_ZERO) / (1 - FADER_ZERO)) * top;
  }
  return min + travel * (max - min);
}

export function formatValue(value: number, unit?: string): string {
  const rounded = Math.round(value * 1000) / 1000;
  return unit ? `${rounded} ${unit}` : String(rounded);
}

export function useValueControl(options: ValueControlOptions) {
  const optionsRef = useRef(options);
  optionsRef.current = options;
  const [dragging, setDragging] = useState(false);
  const origin = useRef(0);
  const taper = options.taper ?? "linear";
  const orientation = options.orientation ?? "horizontal";

  function apply(ratio: number, shift: boolean, commit: boolean) {
    const current = optionsRef.current;
    const scaled = origin.current + (ratio - origin.current) * (shift ? 0.1 : 1);
    const next = snapValue(ratioToValue(scaled, current.min, current.max, current.taper ?? "linear"), current.min, current.max, current.step);
    current.onLive(next);
    if (commit) current.onCommit(next);
  }

  function ratioFrom(event: PointerEvent<HTMLElement>): number {
    const rect = event.currentTarget.getBoundingClientRect();
    if ((optionsRef.current.orientation ?? "horizontal") === "vertical") {
      const height = rect.height || 1;
      return 1 - (event.clientY - rect.top) / height;
    }
    const width = rect.width || 1;
    return (event.clientX - rect.left) / width;
  }

  function reset() {
    const current = optionsRef.current;
    current.onLive(current.defaultValue);
    current.onCommit(current.defaultValue);
  }

  return {
    dragging,
    ratio: valueToRatio(options.value, options.min, options.max, taper),
    props: {
      role: "slider" as const,
      tabIndex: options.disabled ? -1 : 0,
      "aria-valuenow": options.value,
      "aria-valuemin": options.min,
      "aria-valuemax": options.max,
      "aria-valuetext": formatValue(options.value, options.unit),
      "aria-orientation": orientation,
      "aria-disabled": options.disabled || undefined,
      onPointerDown(event: PointerEvent<HTMLElement>) {
        const current = optionsRef.current;
        if (current.disabled) return;
        if (event.altKey) {
          event.preventDefault();
          reset();
          return;
        }
        event.currentTarget.setPointerCapture(event.pointerId);
        const ratio = ratioFrom(event);
        origin.current = ratio;
        setDragging(true);
        apply(ratio, event.shiftKey, false);
      },
      onPointerMove(event: PointerEvent<HTMLElement>) {
        if (!dragging || optionsRef.current.disabled) return;
        apply(ratioFrom(event), event.shiftKey, false);
      },
      onPointerUp(event: PointerEvent<HTMLElement>) {
        if (!dragging) return;
        setDragging(false);
        apply(ratioFrom(event), event.shiftKey, true);
      },
      onPointerCancel(event: PointerEvent<HTMLElement>) {
        if (!dragging) return;
        setDragging(false);
        apply(ratioFrom(event), event.shiftKey, true);
      },
      onDoubleClick() {
        if (!optionsRef.current.disabled) reset();
      },
      onKeyDown(event: KeyboardEvent<HTMLElement>) {
        const current = optionsRef.current;
        if (current.disabled) return;
        const delta = current.step && current.step > 0 ? current.step : (current.max - current.min) / 100;
        let next = current.value;
        if (event.key === "ArrowRight" || event.key === "ArrowUp") next += delta;
        else if (event.key === "ArrowLeft" || event.key === "ArrowDown") next -= delta;
        else if (event.key === "PageUp") next += delta * 10;
        else if (event.key === "PageDown") next -= delta * 10;
        else if (event.key === "Home") next = current.min;
        else if (event.key === "End") next = current.max;
        else return;
        event.preventDefault();
        const snapped = snapValue(next, current.min, current.max, current.step);
        current.onLive(snapped);
        current.onCommit(snapped);
      },
    },
  };
}
