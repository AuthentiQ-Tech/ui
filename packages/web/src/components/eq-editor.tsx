import { useEffect, useRef, type HTMLAttributes, type KeyboardEvent, type PointerEvent } from "react";
import { createCanvasTheme, sizeCanvas } from "../audio/canvas-theme";
import { cn } from "../lib/cn";

export interface EqBand {
  id: string;
  /** Hertz, from 20 to 20000. */
  frequency: number;
  /** Decibels, from −12 to 12. */
  gain: number;
}

const MIN_HZ = 20;
const MAX_HZ = 20000;
const MIN_DB = -12;
const MAX_DB = 12;

function freqRatio(hz: number): number {
  const min = Math.log(MIN_HZ);
  const max = Math.log(MAX_HZ);
  return (Math.log(Math.min(MAX_HZ, Math.max(MIN_HZ, hz))) - min) / (max - min);
}

function gainTop(db: number): number {
  const clamped = Math.min(MAX_DB, Math.max(MIN_DB, db));
  return (MAX_DB - clamped) / (MAX_DB - MIN_DB);
}

export interface EqEditorProps extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "onChange"> {
  /** Accessible name for the editor. */
  label: string;
  bands: readonly EqBand[];
  /** Called while a handle moves. */
  onBandLive?: (id: string, gain: number) => void;
  /** Called when a handle is released or keyed. */
  onBandCommit?: (id: string, gain: number) => void;
}

/** An EQ curve with one focusable handle per band. */
export function EqEditor({ label, bands, onBandLive, onBandCommit, className, ...props }: EqEditorProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bandsRef = useRef(bands);
  bandsRef.current = bands;

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    const theme = createCanvasTheme(host);
    let frame = 0;
    const paint = () => {
      const box = host.getBoundingClientRect();
      const context = sizeCanvas(canvas, box.width, box.height);
      if (context && box.height > 0) {
        context.clearRect(0, 0, box.width, box.height);
        context.strokeStyle = theme.color("primary") || "#6750a4";
        context.lineWidth = 2;
        context.beginPath();
        const ordered = [...bandsRef.current].sort((a, b) => a.frequency - b.frequency);
        const points = [{ frequency: MIN_HZ, gain: 0 }, ...ordered, { frequency: MAX_HZ, gain: 0 }];
        points.forEach((point, index) => {
          const x = freqRatio(point.frequency) * box.width;
          const y = gainTop(point.gain) * box.height;
          if (index === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        });
        context.stroke();
      }
      frame = requestAnimationFrame(paint);
    };
    frame = requestAnimationFrame(paint);
    return () => {
      cancelAnimationFrame(frame);
      theme.destroy();
    };
  }, []);

  function publish(id: string, gain: number, commit: boolean) {
    const next = Math.min(MAX_DB, Math.max(MIN_DB, gain));
    onBandLive?.(id, next);
    if (commit) onBandCommit?.(id, next);
  }

  function onKeyDown(band: EqBand, event: KeyboardEvent<HTMLDivElement>) {
    const step = event.key === "ArrowUp" ? 1 : event.key === "ArrowDown" ? -1 : 0;
    if (step === 0) return;
    event.preventDefault();
    publish(band.id, band.gain + step, true);
  }

  function onPointerDown(band: EqBand, event: PointerEvent<HTMLDivElement>) {
    const host = hostRef.current;
    const node = event.currentTarget;
    if (!host) return;
    node.setPointerCapture(event.pointerId);
    const gainAt = (clientY: number) => {
      const box = host.getBoundingClientRect();
      const ratio = box.height === 0 ? 0.5 : (clientY - box.top) / box.height;
      return MAX_DB - ratio * (MAX_DB - MIN_DB);
    };
    const move = (pointer: globalThis.PointerEvent) => {
      publish(band.id, gainAt(pointer.clientY), false);
    };
    const up = (pointer: globalThis.PointerEvent) => {
      if (node.hasPointerCapture(pointer.pointerId)) node.releasePointerCapture(pointer.pointerId);
      publish(band.id, gainAt(pointer.clientY), true);
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerup", up);
    };
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerup", up);
  }

  return (
    <div
      ref={hostRef}
      role="group"
      aria-label={label}
      className={cn("relative h-48 w-full max-w-xl rounded-medium bg-surface-container", className)}
      {...props}
    >
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
      {bands.map((band) => (
        <div
          key={band.id}
          role="slider"
          tabIndex={0}
          aria-label={band.id}
          aria-valuemin={MIN_DB}
          aria-valuemax={MAX_DB}
          aria-valuenow={band.gain}
          aria-valuetext={`${band.gain} dB`}
          className="focus-ring absolute size-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-level1"
          style={{ left: `${freqRatio(band.frequency) * 100}%`, top: `${gainTop(band.gain) * 100}%` }}
          onKeyDown={(event) => onKeyDown(band, event)}
          onPointerDown={(event) => onPointerDown(band, event)}
        />
      ))}
    </div>
  );
}
