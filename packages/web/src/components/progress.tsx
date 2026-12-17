/* The arc and wave are the indicator geometry, not icons. */
/* eslint-disable @authentiq-tech/no-inline-svg */
import { useId } from "react";
import { cn } from "../lib/cn";

/**
 * Linear and circular progress. LinearProgressIndicatorTokens and
 * CircularProgressIndicatorTokens: track 4, large linear track 10,
 * circular 40 and large 48. The wave is amplitude 3 and wavelength 40
 * on the line, and amplitude 1.6 on the circle.
 */

const WAVE = buildWave();

function buildWave() {
  const parts: string[] = [];
  for (let x = 0; x <= 240; x += 4) {
    const y = 8 + Math.sin((x / 40) * Math.PI * 2) * 3;
    parts.push(`${x === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return parts.join(" ");
}

function circularWave(portion: number) {
  const parts: string[] = [];
  const steps = Math.max(2, Math.round(72 * portion));
  for (let step = 0; step <= steps; step += 1) {
    const angle = (step / 72) * Math.PI * 2 - Math.PI / 2;
    const arc = (step / 72) * Math.PI * 2 * 16;
    const radius = 16 + Math.sin((arc / 15) * Math.PI * 2) * 1.6;
    const x = 20 + Math.cos(angle) * radius;
    const y = 20 + Math.sin(angle) * radius;
    parts.push(`${step === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return parts.join(" ");
}

export interface ProgressProps {
  /** What is progressing. */
  label: string;
  /** 0 to 100. Omit while the duration is unknown. */
  value?: number;
  /** Line or circle. */
  shape?: "linear" | "circular";
  /** Draws the active indicator as a wave. */
  wavy?: boolean;
  /** Large track: 10 on a line, 48 on a circle. */
  size?: "default" | "large";
  className?: string;
}

export function Progress({ label, value, shape = "linear", wavy = false, size = "default", className }: ProgressProps) {
  const labelId = useId();
  const determinate = value !== undefined;
  const clamped = determinate ? Math.min(100, Math.max(0, value)) : undefined;
  const circular = shape === "circular";
  return (
    <div className={cn("flex w-full flex-col gap-1", className)}>
      <div className="flex items-center justify-between gap-3 text-label-large text-on-surface">
        <span id={labelId}>{label}</span>
        {clamped !== undefined && !circular ? <span>{Math.round(clamped)}%</span> : null}
      </div>
      <div
        role="progressbar"
        aria-labelledby={labelId}
        aria-valuemin={0}
        aria-valuemax={100}
        {...(clamped !== undefined ? { "aria-valuenow": Math.round(clamped) } : {})}
        className={cn(
          "overflow-hidden",
          circular ? (size === "large" ? "size-12 self-start" : "size-10 self-start") : size === "large" || wavy ? "h-2.5 rounded-full bg-secondary-container" : "h-1 rounded-full bg-secondary-container",
          circular && !determinate ? "aq-progress-spin" : undefined,
        )}
      >
        {circular ? <Circular value={clamped} wavy={wavy} /> : <Linear value={clamped} wavy={wavy} />}
      </div>
    </div>
  );
}

function Linear({ value, wavy }: { value: number | undefined; wavy: boolean }) {
  const indeterminate = value === undefined;
  if (wavy) {
    return (
      <svg viewBox="0 0 240 16" className={cn("h-2.5 text-primary", indeterminate ? "aq-progress-slide w-full" : "w-full")} style={indeterminate ? undefined : { clipPath: `inset(0 ${100 - value}% 0 0)` }} aria-hidden="true">
        <path d={WAVE} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }
  return <div className={cn("h-full rounded-full bg-primary", indeterminate ? "aq-progress-slide w-1/3" : undefined)} style={indeterminate ? undefined : { width: `${value}%` }} />;
}

function Circular({ value, wavy }: { value: number | undefined; wavy: boolean }) {
  const portion = value === undefined ? 0.35 : value / 100;
  if (wavy) {
    return (
      <svg viewBox="0 0 40 40" className="size-full text-primary" aria-hidden="true">
        <circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" strokeWidth="4" className="text-secondary-container" />
        <path d={circularWave(portion)} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }
  const length = 2 * Math.PI * 16;
  const offset = length * (1 - portion);
  return (
    <svg viewBox="0 0 40 40" className="size-full -rotate-90" aria-hidden="true">
      <circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" strokeWidth="4" className="text-secondary-container" />
      <circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" className="text-primary" strokeDasharray={length} strokeDashoffset={offset} />
    </svg>
  );
}
