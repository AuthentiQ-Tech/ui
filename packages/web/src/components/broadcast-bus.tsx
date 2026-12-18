import { useLayoutEffect, useRef } from "react";
import { watchFrame } from "../audio/frame";
import type { Signal } from "../audio/signal";

/** The fields shown in Lab's output inspector, in their native units. */
export interface BusFrame {
  momentary: number;
  shortTerm: number;
  integrated: number;
  truePeak: number;
  loudness: number;
  limiter: number;
  lra: number;
  correlation: number;
}

export interface BroadcastBus {
  id: string;
  name: string;
  /** A complete output frame. Publish null on explicit loss. */
  frame: BusFrame | Signal<BusFrame | null> | null;
  /** Independent health reading. Missing latency is not zero. */
  latencyMs?: number | null;
  /** Short-term LUFS, oldest first, one sample per second. Nonfinite entries break the trace. */
  history?: readonly number[] | Signal<readonly number[]>;
  /** Integrated target for the ±1 LU history band. */
  targetLufs?: number;
}

const metrics = [
  ["shortTerm", "Short-term", "LUFS"],
  ["momentary", "Momentary", "LUFS"],
  ["integrated", "Integrated", "LUFS"],
  ["truePeak", "True peak", "dBTP"],
  ["loudness", "Gain", "dB"],
  ["limiter", "Reduction", "dB"],
  ["lra", "Range", "LU"],
  ["correlation", "Correlation", ""],
] as const;

function reading(frame: BusFrame | null, index: number) {
  const [key, , unit] = metrics[index]!;
  const value = frame?.[key];
  if (value == null || !Number.isFinite(value)) return index === 0 ? "No signal" : "—";
  const text = value.toFixed(key === "correlation" ? 2 : 1).replace(/^-0\.0+$/, match => match.slice(1));
  return text.replace("-", "−") + (unit ? " " + unit : "");
}

function scale(db: number) {
  return Math.min(32, Math.max(0, -8 - db));
}

function trace(samples: readonly number[]) {
  const start = Math.max(0, samples.length - 600);
  let path = "";
  let connected = false;
  for (let i = start; i < samples.length; i++) {
    const db = samples[i]!;
    if (Number.isFinite(db)) {
      const x = 600 - samples.length + i;
      path += (connected ? "L" : "M") + x + " " + scale(db);
      // A move alone paints nothing. Give an isolated second a round cap.
      if (!connected && !Number.isFinite(samples[i + 1])) path += "l0 0";
    }
    connected = Number.isFinite(db);
  }
  return path;
}

function History({ history, target }: { history: NonNullable<BroadcastBus["history"]>; target?: number | undefined }) {
  const path = useRef<SVGPathElement>(null);
  const stream = "getSnapshot" in history ? history : null;
  useLayoutEffect(() => {
    if (stream) return watchFrame(stream, values => path.current?.setAttribute("d", trace(values)));
  }, [stream]);
  return <div className="grid gap-2 text-label-small text-on-surface-variant">
    <div className="flex flex-wrap justify-between gap-1">
      <span>Last 10 min</span>
      {target !== undefined && <bdi>Target {String(target).replace("-", "−")} LUFS</bdi>}
    </div>
    <div className="rounded-small bg-surface-container p-1">
    {/* eslint-disable-next-line @authentiq-tech/no-inline-svg -- short-term loudness telemetry */}
    <svg role="img" aria-label="Short-term loudness history, −40 to −8 LUFS" viewBox="0 0 599 32"
      preserveAspectRatio="none" className="block h-14 w-full overflow-visible">
      {target !== undefined && <rect width="599" y={scale(target + 1)} height={scale(target - 1) - scale(target + 1)} className="fill-primary/15"/>}
      <path ref={path} key={stream ? "live" : "static"} d={trace("getSnapshot" in history ? history.getSnapshot() : history)}
        vectorEffect="non-scaling-stroke" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" fill="none" className="stroke-primary"/>
    </svg>
    </div>
  </div>;
}

export function BroadcastReadings({ name, frame, latencyMs, history, targetLufs }: BroadcastBus) {
  const cells = useRef<(HTMLElement | null)[]>([]);
  const marker = useRef<HTMLSpanElement>(null);
  const stream = frame && "getSnapshot" in frame ? frame : null;
  const initial = frame && "getSnapshot" in frame ? frame.getSnapshot() : frame;
  useLayoutEffect(() => {
    function paint(value: BusFrame | null) {
      cells.current.forEach((cell, i) => {
        const text = reading(value, i);
        if (cell && cell.textContent !== text) cell.textContent = text;
      });
      const dot = marker.current!;
      if (value && Number.isFinite(value.correlation)) {
        dot.style.left = 50 * (1 + Math.max(-1, Math.min(1, value.correlation))) + "%";
        dot.hidden = false;
      } else dot.hidden = true;
    }
    if (frame && "getSnapshot" in frame) return watchFrame(frame, paint);
    paint(frame);
  }, [frame]);
  return <section aria-label={name} className="grid min-w-0 content-start gap-3 text-on-surface tabular-nums">
    <div className="flex items-baseline justify-between gap-2">
      <h3 className="min-w-0 wrap-anywhere text-title-medium"><bdi>{name}</bdi></h3>
      <bdi className="w-20 shrink-0 text-end text-label-medium text-on-surface-variant">
        {latencyMs != null && Number.isFinite(latencyMs) ? Math.round(latencyMs) + " ms" : "—"}
      </bdi>
    </div>
    <dl className="grid min-w-0 gap-2 compact:gap-1">
      {metrics.map(([,label], i) => <div key={label} className="flex items-baseline justify-between gap-1">
        <dt className="min-w-0 wrap-anywhere text-label-medium text-on-surface-variant">{label}</dt>
        <dd className="w-24 shrink-0 text-end text-title-small">
          <bdi dir="ltr" key={stream ? "live" : "static"} ref={el => { cells.current[i] = el; }}>{reading(initial, i)}</bdi>
        </dd>
      </div>)}
    </dl>
    <div aria-hidden="true" className="rounded-full bg-surface-container-highest px-1">
      <div className="relative h-2">
        <span className="absolute left-1/2 h-full w-px bg-outline"/>
        <span ref={marker} hidden className="absolute top-1/2 h-4 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary"/>
      </div>
    </div>
    {history && <History history={history} target={targetLufs}/>}
  </section>;
}
