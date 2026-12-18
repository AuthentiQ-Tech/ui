import { useTravel } from "../lib/value-motion";
import { useLayoutEffect, useRef, type HTMLAttributes, type RefObject, type Ref } from "react";
import { createCanvasTheme, observeCanvasSize, sizeCanvas } from "../audio/canvas-theme";
import { useValueControl } from "../lib/value-control";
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
  /** Band currently described by the host readout. */
  activeId?: string;
  disabled?: boolean;
  /** Called while a handle moves. */
  onBandLive?: (id: string, gain: number) => void;
  /** Called after restoring the starting gain on a cancelled drag. */
  onBandCancel?: (id: string, gain: number) => void;
  /** Called when a handle is released or keyed. */
  onBandCommit?: (id: string, gain: number) => void;
}

/** An EQ curve with one focusable handle per band. */
export function EqEditor({ label, bands, activeId, onBandLive, onBandCancel, onBandCommit, disabled = false, className, ...props }: EqEditorProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const travel = useRef<HTMLDivElement>(null);
  const handles = useRef<Array<HTMLDivElement | null>>([]);
  const { sample, direct, moving } = useTravel(hostRef,
    bands.flatMap(band => [freqRatio(band.frequency), gainTop(band.gain)]),
    false, JSON.stringify(bands.map(band => band.id)),
  );

  const requestPaint = useRef<(() => void) | null>(null);
  useLayoutEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    let frame = 0;
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const theme = createCanvasTheme(host, schedule);
    const paint = () => {
      frame = 0;
      const box = host.getBoundingClientRect();
      const context = sizeCanvas(canvas, box.width, box.height);
      if (context && box.height > 0) {
        context.clearRect(0, 0, box.width, box.height);
        const zero = box.height / 2;
        context.fillStyle = theme.color("on-surface-variant");
        context.globalAlpha = 0.14;
        context.fillRect(0, Math.floor(zero), box.width, 1);
        context.globalAlpha = 1;
        context.strokeStyle = theme.color("primary");
        context.lineWidth = 2;
        context.beginPath();
        const values = sample();
        const points = [];
        for (let i = 0; i < values.length; i += 2) {
          points.push({ index: i / 2, left: values[i]!, top: values[i + 1]! });
        }
        points.sort((a, b) => a.left - b.left);
        // Reserve a target for every remaining band before placing this one.
        const span = Math.max(0, box.width - 44);
        const gap = Math.min(44, span / Math.max(1, points.length - 1));
        let next = 22;
        // Horizontal tangents keep each segment inside its endpoint gains.
        let previousX = 0;
        let previousY = zero;
        context.moveTo(0, zero);
        const join = (x: number, y: number) => {
          const middle = (previousX + x) / 2;
          context.bezierCurveTo(middle, previousY, middle, y, x, y);
          previousX = x;
          previousY = y;
        };
        points.forEach(({ index, left, top }, rank) => {
          const last = box.width - 22 - gap * (points.length - rank - 1);
          const x = Math.max(next, Math.min(last, 22 + left * span));
          const y = 22 + top * (box.height - 44);
          next = x + gap;
          const handle = handles.current[index];
          if (handle) {
            handle.style.left = x + "px";
            handle.style.top = y + "px";
          }
          join(x, y);
        });
        join(box.width, zero);
        context.fillStyle = context.strokeStyle;
        context.globalAlpha = 0.08;
        context.fill();
        context.globalAlpha = 1;
        context.stroke();
        if (moving()) schedule();
      }
    };
    // A direct edit or reduced-motion recall must paint before the next frame.
    requestPaint.current = () => {
      cancelAnimationFrame(frame);
      paint();
    };
    const stopSize = observeCanvasSize(canvas, schedule);
    window.addEventListener("resize", schedule);
    return () => {
      requestPaint.current = null;
      stopSize();
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      theme.destroy();
    };
  }, [moving, sample]);
  useLayoutEffect(() => { requestPaint.current?.(); });

  return (
    <div
      ref={hostRef}
      role="group"
      aria-label={label}
      className={cn("relative h-48 w-full max-w-xl overflow-clip rounded-medium bg-surface-container", className)}
      {...props}
    >
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
      <div ref={travel} aria-hidden="true" className="pointer-events-none absolute inset-y-5.5" />
      {bands.map((band, index) => (
        <BandHandle key={band.id} band={band} active={band.id === activeId} travel={travel} disabled={disabled}
          ref={node => { handles.current[index] = node; }}
          live={gain => { direct(); onBandLive?.(band.id, gain); }}
          cancel={gain => onBandCancel?.(band.id, gain)}
          commit={gain => onBandCommit?.(band.id, gain)} />
      ))}
    </div>
  );
}

function BandHandle({ band, active, travel, ref, disabled = false, live, cancel, commit }: {
  band: EqBand;
  active: boolean;
  travel: RefObject<HTMLDivElement | null>;
  ref: Ref<HTMLDivElement>;
  disabled?: boolean;
  live: (gain: number) => void;
  cancel: (gain: number) => void;
  commit: (gain: number) => void;
}) {
  const control = useValueControl({
    value: band.gain, min: MIN_DB, max: MAX_DB, defaultValue: 0, step: 0.1, unit: "dB",
    orientation: "vertical", gesture: "rail", travelRef: travel, disabled, onLive: live, onCancel: cancel, onCommit: commit,
  });
  return <div {...control.props} ref={ref} data-cap="" data-dragging={control.dragging || undefined}
    data-selected={active || undefined} data-disabled={disabled || undefined} aria-label={band.id} aria-description={band.frequency + " Hz"}
    className="aq-eq-band absolute grid size-11 -translate-x-1/2 -translate-y-1/2 touch-none select-none place-items-center rounded-full"
    onKeyDown={event => {
      const direction = event.key === "ArrowUp" || event.key === "ArrowRight" ? 1 :
        event.key === "ArrowDown" || event.key === "ArrowLeft" ? -1 : 0;
      if (!direction || disabled || control.dragging || event.shiftKey) return control.props.onKeyDown(event);
      event.preventDefault();
      const gain = Math.max(MIN_DB, Math.min(MAX_DB, Math.round((band.gain + direction) * 10) / 10));
      if (gain === band.gain) return;
      live(gain);
      commit(gain);
    }}>
    <span className="size-5 rounded-full" />
  </div>;
}
