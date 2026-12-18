import { useEffect, useRef, type HTMLAttributes } from "react";
import { createCanvasTheme, sizeCanvas, type CanvasTheme } from "../audio/canvas-theme";
import type { Signal } from "../audio/signal";
import { cn } from "../lib/cn";

export type SpectrumBins = readonly number[] | Signal<readonly number[]>;

function readBins(source: SpectrumBins): readonly number[] {
  return "getSnapshot" in source ? source.getSnapshot() : source;
}

export interface SpectrumAnalyzerProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Accessible name for the analyzer. */
  label: string;
  /** Magnitudes in dBFS, one value per bin, from −60 to 0. */
  bins: SpectrumBins;
}

/** A bar spectrum drawn on one canvas. Bin updates do not re-render React. */
export function SpectrumAnalyzer({ label, bins, className, ...props }: SpectrumAnalyzerProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const binsRef = useRef(bins);
  binsRef.current = bins;

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    const theme = createCanvasTheme(host);
    let frame = 0;
    const paint = () => {
      const box = host.getBoundingClientRect();
      const context = sizeCanvas(canvas, box.width, box.height);
      if (context && box.height > 0) drawSpectrum(context, box.width, box.height, readBins(binsRef.current), theme);
      frame = requestAnimationFrame(paint);
    };
    frame = requestAnimationFrame(paint);
    return () => {
      cancelAnimationFrame(frame);
      theme.destroy();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      role="img"
      aria-label={label}
      className={cn("relative h-48 w-full max-w-xl overflow-hidden rounded-medium bg-surface-container", className)}
      {...props}
    >
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
    </div>
  );
}

function drawSpectrum(context: CanvasRenderingContext2D, width: number, height: number, bins: readonly number[], theme: CanvasTheme) {
  context.clearRect(0, 0, width, height);
  if (bins.length === 0) return;
  context.fillStyle = theme.color("primary") || "#6750a4";
  // Keep both ends inside the rounded corners, including single-bin peaks.
  const span = Math.round(width) - 24;
  if (span < 1) return;
  const count = Math.min(bins.length, Math.max(1, Math.floor((span + 2) / 5)));
  for (let i = 0; i < count; i++) {
    let peak = -60;
    const end = Math.floor((i + 1) * bins.length / count);
    for (let j = Math.floor(i * bins.length / count); j < end; j++) {
      const value = bins[j]!;
      if (Number.isFinite(value)) peak = Math.max(peak, value);
    }
    const x = Math.round(i * (span + 2) / count);
    const right = Math.round((i + 1) * (span + 2) / count) - 2;
    const barHeight = ((Math.min(0, peak) + 60) / 60) * (height - 24);
    context.fillRect(12 + x, height - 12 - barHeight, right - x, barHeight);
  }
}
