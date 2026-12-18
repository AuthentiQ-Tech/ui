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

function circularWave(portion: number) {
  const parts: string[] = [];
  const steps = Math.max(1, Math.ceil(112 * portion));
  for (let step = 0; step <= steps; step += 1) {
    const angle = (step / steps) * portion * Math.PI * 2 - Math.PI / 2;
    // Seven whole periods close the seam at twelve o’clock.
    const radius = 16 + Math.sin((angle + Math.PI / 2) * 7) * 1.6;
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
  value?: number | undefined;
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
  const determinate = value !== undefined && Number.isFinite(value);
  const clamped = determinate ? Math.min(100, Math.max(0, value)) : undefined;
  const circular = shape === "circular";
  return (
    <div className={cn("flex min-w-0 w-full flex-col gap-1", className)}>
      <div className="flex items-center justify-between gap-3 text-label-large text-on-surface">
        <span className="wrap-anywhere" id={labelId}>{label}</span>
        {clamped !== undefined && !circular ? <span className="tabular-nums">{Math.round(clamped)}%</span> : null}
      </div>
      <div
        role="progressbar"
        aria-labelledby={labelId}
        aria-valuemin={0}
        aria-valuemax={100}
        {...(clamped !== undefined ? { "aria-valuenow": Math.round(clamped) } : {})}
        className={cn(
          "shrink-0",
          circular ? (size === "large" ? "size-12 self-start" : "size-10 self-start") : "relative overflow-hidden",
          circular && !determinate && "aq-progress-spin",
        )}
      >
        {circular ? <Circular value={clamped} wavy={wavy} /> : <Linear value={clamped} wavy={wavy} large={size === "large"} />}
      </div>
    </div>
  );
}

type Mark = { value: number | undefined; wavy: boolean };

function Linear({ value, wavy, large }: Mark & { large: boolean }) {
  const id = useId();
  const stroke = large && !wavy ? 10 : 4;
  const height = stroke + (wavy ? 6 : 0);
  const period = value === undefined ? 20 : 40;
  return (
    <div aria-hidden="true" style={{ height }} className="flex items-center rtl:flex-row-reverse rtl:-scale-x-100">
      {value !== undefined && value < 100 && (
        <div className="absolute right-0 flex items-center justify-end overflow-hidden rounded-full bg-secondary-container"
          style={{ height: stroke, left: value ? `calc(${value}% + 4px)` : 0 }}>
          <span className="size-1 shrink-0 rounded-full bg-primary" />
        </div>
      )}
      <div className={cn("relative h-full", !wavy && "rounded-full bg-primary", value === undefined && "aq-progress-slide w-1/3")}
        style={value === undefined ? undefined : { width: value + "%" }}>
        {value === undefined && <>
          {/* Both sides ride with the active segment, including its still frame. */}
          <span className="absolute right-full top-1/2 mr-1 -translate-y-1/2 rounded-full bg-secondary-container" style={{height:stroke, width:"200%"}} />
          <span className="absolute left-full top-1/2 ml-1 -translate-y-1/2 rounded-full bg-secondary-container" style={{height:stroke, width:"200%"}} />
        </>}
        {wavy && <svg className="size-full text-primary">
          <pattern id={id} width={period} height={height} patternUnits="userSpaceOnUse">
            <path d={period === 40 ? "M0 2 C8 2 12 8 20 8 S32 2 40 2" : "M0 2 C4 2 6 8 10 8 S16 2 20 2"} fill="none" stroke="currentColor" strokeWidth={stroke} />
          </pattern>
          <rect width="100%" height="100%" fill={`url(#${id})`} />
        </svg>}
      </div>
    </div>
  );
}

function Circular({ value, wavy }: Mark) {
  const portion = value === undefined ? 0.35 : value / 100;
  const length = 2 * Math.PI * 16;
  const active = portion * length;
  const gap = portion ? 8 : 0;
  return (
    <svg viewBox="0 0 40 40" className="size-full text-primary" aria-hidden="true"
      fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
      {active + 2 * gap < length && <circle cx="20" cy="20" r="16" className="text-secondary-container"
        transform="rotate(-90 20 20)" strokeDasharray={`${length - active - 2 * gap} ${length}`} strokeDashoffset={-active - gap} />}
      {portion > 0 && (wavy ? <path d={circularWave(portion)} /> :
        <circle cx="20" cy="20" r="16" transform="rotate(-90 20 20)" strokeDasharray={`${active} ${length}`} />)}
    </svg>
  );
}
