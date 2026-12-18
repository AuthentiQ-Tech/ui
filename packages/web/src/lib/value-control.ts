import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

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
  /** Stationary travel bounds for a moving pointer target. */
  travelRef?: React.RefObject<HTMLElement | null>;
  gesture?: "rail" | "dial";
  onCancel?: (original: number) => void;
  orientation?: "horizontal" | "vertical";
}

function decimalPlaces(value: number) {
  const [mantissa = "", exponent = "0"] = String(value).split("e");
  const places = mantissa.split(".")[1]?.length ?? 0;
  return Math.max(0, places - Number(exponent));
}

export function snapValue(value: number, min: number, max: number, step: number | undefined): number {
  const clamped = Math.min(max, Math.max(min, value));
  if (step === undefined || step <= 0) return clamped;
  const steps = Math.round((clamped - min) / step);
  // Rounding significant figures leaves cancellation noise near zero, e.g. −60 + 599 × 0.1.
  const places = Math.min(100, Math.max(decimalPlaces(min), decimalPlaces(step)));
  const snapped = Number((min + steps * step).toFixed(places));
  return Math.min(max, Math.max(min, snapped === 0 ? 0 : snapped));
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
  const active = useRef<{
    id: number;
    value: number;
    ratio: number;
    position: number;
    target: HTMLElement;
    moved: boolean;
    relative: boolean;
  } | null>(null);
  const taper = options.taper ?? "linear";
  const orientation = options.orientation ?? "horizontal";

  function cancel() {
    const drag = active.current;
    if (!drag) return;
    active.current = null;
    setDragging(false);
    if (drag.target.hasPointerCapture(drag.id)) drag.target.releasePointerCapture(drag.id);
    const { onLive, onCancel } = optionsRef.current;
    onLive(drag.value);
    onCancel?.(drag.value);
  }

  useEffect(() => {
    if (!options.gesture) return;
    if (options.disabled) cancel();
    window.addEventListener("blur", cancel);
    return () => window.removeEventListener("blur", cancel);
  }, [options.disabled, options.gesture]);

  function ratioFrom(event: PointerEvent<HTMLElement>): number {
    const target = event.currentTarget;
    const rail = optionsRef.current.gesture === "rail" && target.querySelector("[data-travel]");
    const rect = (optionsRef.current.travelRef?.current || rail || target).getBoundingClientRect();
    return orientation === "vertical"
      ? 1 - (event.clientY - rect.top) / (rect.height || 1)
      : (event.clientX - rect.left) / (rect.width || 1);
  }

  function apply(event: PointerEvent<HTMLElement>, commit: boolean) {
    const drag = active.current;
    if (!drag || drag.id !== event.pointerId) return;
    const current = optionsRef.current;
    if (current.disabled) return cancel();
    if (commit) {
      active.current = null;
      setDragging(false);
    }
    const position = ratioFrom(event);
    const delta = position - drag.position;
    if (delta !== 0) drag.moved = true;
    if (!drag.moved && drag.relative) return;
    const ratio = drag.ratio + delta * (event.shiftKey ? 0.1 : 1);
    // Releasing Shift must not rescale distance already previewed.
    if (current.gesture) {
      // A relative control must respond on the first movement back from a limit.
      // An absolute seek still tracks the actual pointer outside its rail.
      drag.ratio = drag.relative ? Math.max(0, Math.min(1, ratio)) : ratio;
      drag.position = position;
    }
    const next = snapValue(ratioToValue(ratio, current.min, current.max, current.taper), current.min, current.max, current.step);
    current.onLive(next);
    if (commit) current.onCommit(next);
  }

  function reset() {
    const current = optionsRef.current;
    const value = current.gesture
      ? snapValue(current.defaultValue, current.min, current.max, current.step)
      : current.defaultValue;
    current.onLive(value);
    current.onCommit(value);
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
        if (current.disabled || active.current || event.button !== 0) return;
        if (event.altKey) {
          event.preventDefault();
          reset();
          return;
        }
        const target = event.currentTarget;
        if (current.gesture) {
          // WebKit can move focus back to the text on Shift-press, cancelling capture.
          event.preventDefault();
          target.focus({ preventScroll: true });
        }
        target.setPointerCapture(event.pointerId);
        const position = ratioFrom(event);
        const relative = current.gesture === "dial" || (current.gesture === "rail" &&
          (event.shiftKey || (event.target instanceof Element && event.target.closest("[data-cap]") !== null)));
        const start = relative ? valueToRatio(current.value, current.min, current.max, taper) : position;
        active.current = { id: event.pointerId, value: current.value, ratio: start, position, target, relative, moved: false };
        setDragging(true);
        if (!relative) apply(event, false);
      },
      onPointerMove(event: PointerEvent<HTMLElement>) {
        apply(event, false);
      },
      onPointerUp(event: PointerEvent<HTMLElement>) {
        apply(event, true);
      },
      onPointerCancel(event: PointerEvent<HTMLElement>) {
        if (options.gesture) {
          if (active.current?.id === event.pointerId) cancel();
        } else apply(event, true);
      },
      onLostPointerCapture(event: PointerEvent<HTMLElement>) {
        if (options.gesture && active.current?.id === event.pointerId) cancel();
      },
      onBlur: options.gesture ? cancel : undefined,
      onDoubleClick() {
        if (!optionsRef.current.disabled) reset();
      },
      onKeyDown(event: KeyboardEvent<HTMLElement>) {
        const current = optionsRef.current;
        if (current.disabled) return;
        if (current.gesture && active.current) {
          if (event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
            cancel();
          }
          return;
        }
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
        if (snapped === current.value) return;
        current.onLive(snapped);
        current.onCommit(snapped);
      },
    },
  };
}
