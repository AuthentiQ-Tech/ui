/* The arc and wave are the indicator geometry, not icons. */
/* eslint-disable @authentiq-tech/no-inline-svg */
import { type ComponentPropsWithRef, type CSSProperties, useId } from "react";
import { cn } from "../lib/cn";

/**
 * Linear and circular progress. LinearProgressIndicatorTokens and
 * CircularProgressIndicatorTokens: track 4, large linear track 10,
 * circular 40 and large 48. The wave is amplitude 3 and wavelength 40
 * on the line, and amplitude 1.6 on the circle.
 */

function circularWave() {
  const parts: string[] = [];
  const steps = 112;
  for (let step = 0; step <= steps; step += 1) {
    const angle = (step / steps) * Math.PI * 2 - Math.PI / 2;
    // Seven whole periods close the seam at twelve o’clock.
    const radius = 16 + Math.sin((angle + Math.PI / 2) * 7) * 1.6;
    const x = 20 + Math.cos(angle) * radius;
    const y = 20 + Math.sin(angle) * radius;
    parts.push(`${step === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return parts.join(" ") + " Z";
}

const ringWave = circularWave();

export interface ProgressProps extends Omit<ComponentPropsWithRef<"div">, "children"> {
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

export function Progress({ label, value, shape = "linear", wavy = false, size = "default", className, ...rest }: ProgressProps) {
  const labelId = useId();
  const determinate = value !== undefined && Number.isFinite(value);
  const clamped = determinate ? Math.min(100, Math.max(0, value)) : undefined;
  const circular = shape === "circular";
  return (
    <div {...rest} className={cn("flex min-w-0 w-full flex-col gap-1", className)}>
      <div className="flex items-center justify-between gap-3 text-label-large text-on-surface">
        <span className="wrap-anywhere" id={labelId}>{label}</span>
        {clamped !== undefined && !circular ? <bdi dir="ltr" className="shrink-0 tabular-nums">{Math.round(clamped)}%</bdi> : null}
      </div>
      <div
        role="progressbar"
        aria-labelledby={labelId}
        aria-valuemin={0}
        aria-valuemax={100}
        {...(clamped !== undefined ? { "aria-valuenow": Math.round(clamped) } : {})}
        className={cn("shrink-0", circular && (size === "large" ? "size-12 self-start" : "size-10 self-start"))}
      >
        {/* The waiting arc is decorative. Never interpolate a first reading from its 35% span. */}
        <div
          key={determinate ? "measured" : "waiting"}
          style={{ "--aq-progress-value": clamped ?? 35 } as CSSProperties}
          data-running={(clamped !== 0 && clamped !== 100) || undefined}
          className={cn(
            determinate && "aq-progress-measured",
            circular ? "size-full" : "relative overflow-hidden",
            circular && !determinate && "aq-progress-spin",
          )}
        >
          {circular ? <Circular wavy={wavy} /> : <Linear value={clamped} wavy={wavy} large={size === "large"} />}
        </div>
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
      {value !== undefined && (
        <div dir="ltr" className="absolute right-0 flex items-center justify-end overflow-hidden rounded-full bg-secondary-container"
          style={{ height: stroke, left: "calc(var(--aq-progress-value) * 1% + clamp(0px, var(--aq-progress-value) * 4px, 4px))" }}>
          <span className="aq-progress-stop size-1 shrink-0 rounded-full bg-primary" />
        </div>
      )}
      <div className={cn("relative h-full", !wavy && "rounded-full bg-primary", value === undefined && "aq-progress-slide w-1/3")}
        style={value === undefined ? undefined : { width: "calc(var(--aq-progress-value) * 1%)" }}>
        {value === undefined && <>
          {/* Both sides ride with the active segment, including its still frame. */}
          <span className="absolute right-full top-1/2 mr-1 -translate-y-1/2 rounded-full bg-secondary-container" style={{height:stroke, width:"200%"}} />
          <span className="absolute left-full top-1/2 ml-1 -translate-y-1/2 rounded-full bg-secondary-container" style={{height:stroke, width:"200%"}} />
        </>}
        {wavy && <svg className="size-full text-primary">
          <pattern id={id} width={period} height={height} patternUnits="userSpaceOnUse">
            <path d={period === 40 ? "M0 2 C8 2 12 8 20 8 S32 2 40 2" : "M0 2 C4 2 6 8 10 8 S16 2 20 2"} fill="none" stroke="currentColor" strokeWidth={stroke} />
          </pattern>
          <rect className="aq-progress-flow" x="-40" style={{ width: "calc(100% + 40px)" }} height="100%" fill={`url(#${id})`} />
        </svg>}
      </div>
    </div>
  );
}

function Circular({ wavy }: { wavy: boolean }) {
  const id = useId();
  // The mask fixes both ends while the seven crests travel through the arc.
  const active = "var(--aq-progress-value) 100";
  return (
    <svg viewBox="0 0 40 40" className="size-full text-primary" aria-hidden="true"
      fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
      <circle cx="20" cy="20" r="16" pathLength="100" className="aq-progress-track text-secondary-container"
        transform="rotate(-90 20 20)" />
      {wavy ? <>
        <mask id={id}>
          <circle cx="20" cy="20" r="16" pathLength="100" transform="rotate(-90 20 20)"
            stroke="white" strokeWidth="10" strokeLinecap="butt" style={{ strokeDasharray: active }} />
        </mask>
        <g mask={`url(#${id})`}>
          <path d={ringWave} className="aq-progress-ripple" />
        </g>
      </> : <circle cx="20" cy="20" r="16" pathLength="100" transform="rotate(-90 20 20)"
        style={{ strokeDasharray: active, opacity: "var(--aq-progress-value)" }} />}
    </svg>
  );
}
