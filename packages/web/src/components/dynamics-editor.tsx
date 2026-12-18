import { useTravel } from "../lib/value-motion";
import { useEffect, useRef, type HTMLAttributes, type KeyboardEvent } from "react";
import { createCanvasTheme, sizeCanvas } from "../audio/canvas-theme";
import { cn } from "../lib/cn";

const MIN_DB = -60;
const MAX_DB = 0;

function dbRatio(db: number): number {
  return (Math.min(MAX_DB, Math.max(MIN_DB, db)) - MIN_DB) / (MAX_DB - MIN_DB);
}

function outputFor(input: number, threshold: number, ratio: number): number {
  if (input <= threshold) return input;
  return threshold + (input - threshold) / Math.max(1, ratio);
}

export interface DynamicsEditorProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Accessible name for the editor. */
  label: string;
  /** Threshold in dBFS, from −60 to 0. */
  threshold: number;
  /** Compression ratio, from 1 to 20. */
  ratio: number;
  onThresholdLive?: (value: number) => void;
  onThresholdCommit?: (value: number) => void;
  onRatioLive?: (value: number) => void;
  onRatioCommit?: (value: number) => void;
}

/** A dynamics transfer curve with focusable threshold and ratio handles. */
export function DynamicsEditor({
  label,
  threshold,
  ratio,
  onThresholdLive,
  onThresholdCommit,
  onRatioLive,
  onRatioCommit,
  className,
  ...props
}: DynamicsEditorProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const thresholdHandle = useRef<HTMLDivElement>(null);
  const ratioHandle = useRef<HTMLDivElement>(null);
  const { sample, direct } = useTravel<[number, number]>(hostRef, [threshold, ratio]);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    const theme = createCanvasTheme(host);
    let frame = 0;
    const paint = () => {
      const box = host.getBoundingClientRect();
      const context = sizeCanvas(canvas, box.width, box.height);
      if (context && box.width > 0) {
        const [currentThreshold, currentRatio] = sample();
        const left = dbRatio(currentThreshold) * 100;
        if (thresholdHandle.current) thresholdHandle.current.style.left = left + "%";
        if (ratioHandle.current) {
          ratioHandle.current.style.left = left + "%";
          ratioHandle.current.style.top = 100 - left + "%";
        }
        context.clearRect(0, 0, box.width, box.height);
        context.strokeStyle = theme.color("tertiary") || "#7d5260";
        context.lineWidth = 2;
        context.beginPath();
        for (let step = 0; step <= 60; step += 1) {
          const input = MIN_DB + step;
          const output = outputFor(input, currentThreshold, currentRatio);
          const x = dbRatio(input) * box.width;
          const y = (1 - dbRatio(output)) * box.height;
          if (step === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.stroke();
      }
      frame = requestAnimationFrame(paint);
    };
    frame = requestAnimationFrame(paint);
    return () => {
      cancelAnimationFrame(frame);
      theme.destroy();
    };
  }, [sample]);

  function onThresholdKey(event: KeyboardEvent<HTMLDivElement>) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (step === 0) return;
    event.preventDefault();
    direct();
    const next = Math.min(MAX_DB, Math.max(MIN_DB, threshold + step));
    onThresholdLive?.(next);
    onThresholdCommit?.(next);
  }

  function onRatioKey(event: KeyboardEvent<HTMLDivElement>) {
    const step = event.key === "ArrowUp" ? 1 : event.key === "ArrowDown" ? -1 : 0;
    if (step === 0) return;
    event.preventDefault();
    direct();
    const next = Math.min(20, Math.max(1, ratio + step));
    onRatioLive?.(next);
    onRatioCommit?.(next);
  }

  const kneeTop = (1 - dbRatio(threshold)) * 100;

  return (
    <div
      ref={hostRef}
      role="group"
      aria-label={label}
      className={cn("relative h-48 w-full max-w-xl rounded-medium bg-surface-container", className)}
      {...props}
    >
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
      <div
        role="slider"
        tabIndex={0}
        ref={thresholdHandle}
        aria-label="Threshold"
        aria-valuemin={MIN_DB}
        aria-valuemax={MAX_DB}
        aria-valuenow={threshold}
        aria-valuetext={`${threshold} dB`}
        className="focus-ring absolute top-2 size-6 -translate-x-1/2 rounded-full bg-tertiary shadow-level1"
        style={{ left: `${dbRatio(threshold) * 100}%` }}
        onKeyDown={onThresholdKey}
      />
      <div
        role="slider"
        tabIndex={0}
        ref={ratioHandle}
        aria-label="Ratio"
        aria-valuemin={1}
        aria-valuemax={20}
        aria-valuenow={ratio}
        aria-valuetext={`${ratio}:1`}
        className="focus-ring absolute size-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-level1"
        style={{ left: `${dbRatio(threshold) * 100}%`, top: `${kneeTop}%` }}
        onKeyDown={onRatioKey}
      />
    </div>
  );
}
