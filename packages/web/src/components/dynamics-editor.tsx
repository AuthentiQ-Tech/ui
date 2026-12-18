import { useLayoutEffect, useRef, type HTMLAttributes } from "react";
import { compressorOutput, compressorPath } from "../audio/compressor";
import { watchFrame } from "../audio/frame";
import type { Signal } from "../audio/signal";
import { RollingNumber } from "../lib/rolling-number";
import { cn } from "../lib/cn";
import { useValueControl } from "../lib/value-control";
import { useDisplayValues } from "../lib/value-motion";
import { SliderTrack } from "./slider-track";

export interface CompressorPoint {
  inputDb: number;
  gainDb: number;
}

export interface DynamicsEditorProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Accessible name for the editor. */
  label: string;
  /** Threshold in dBFS, from −60 to 0. */
  threshold: number;
  /** Compression ratio, from 1 to 20. */
  ratio: number;
  /** Compressor knee width in dB, from 0 (hard) to 24. */
  kneeDb?: number;
  /** Measured input and applied gain. Send null on loss or channel mismatch. */
  point?: CompressorPoint | Signal<CompressorPoint | null> | null;
  /** Edit increment for both controls. Defaults to one. */
  step?: 1 | 0.1;
  /** Lock both controls while keeping the curve visible. */
  disabled?: boolean;
  onThresholdLive?: (value: number) => void;
  onThresholdCommit?: (value: number) => void;
  onThresholdCancel?: (value: number) => void;
  onRatioCancel?: (value: number) => void;
  onRatioLive?: (value: number) => void;
  onRatioCommit?: (value: number) => void;
}

const noop = () => {};

/** Compressor with independent threshold and ratio travel. */
export function DynamicsEditor({
  label, threshold, ratio, kneeDb = 0, point = null, step = 1, disabled = false,
  onThresholdCancel = noop, onRatioCancel = noop,
  onThresholdLive = noop, onThresholdCommit = noop,
  onRatioLive = noop, onRatioCommit = noop, className, ...props
}: DynamicsEditorProps) {
  const plot = useRef<HTMLDivElement>(null);
  const marker = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const dot = marker.current!;
    function paint(value: CompressorPoint | null) {
      if (!value || !Number.isFinite(value.inputDb) || !Number.isFinite(value.gainDb)) {
        dot.hidden = true;
        return;
      }
      const percent = (value: number) => Math.max(0, Math.min(100, value * 100 / 60)) + "%";
      dot.style.left = percent(value.inputDb + 60);
      dot.style.top = percent(-value.inputDb - value.gainDb);
      dot.hidden = false;
    }
    if (point && "getSnapshot" in point) return watchFrame(point, paint);
    paint(point);
  }, [point]);
  const knee = useValueControl({
    value: threshold, min: -60, max: 0, step, disabled, defaultValue: 0,
    gesture: "dial", travelRef: plot, unit: "dBFS",
    onCancel: onThresholdCancel, onLive: onThresholdLive, onCommit: onThresholdCommit,
  });
  const slope = useValueControl({
    value: ratio, min: 1, max: 20, step, disabled, defaultValue: 1,
    gesture: "rail", onCancel: onRatioCancel, onLive: onRatioLive, onCommit: onRatioCommit,
  });
  const { shown: [db, compression, width], ...motion } = useDisplayValues<[number, number, number]>(
    [threshold, ratio, kneeDb], knee.dragging || slope.dragging,
  );
  const x = 60 + db;
  const output = Math.max(-60, compressorOutput(db, db, compression, width));
  const percent = (compression - 1) * 100 / 19;
  const row = "flex justify-between gap-2 text-label-large tabular-nums";
  return <div role="group" aria-label={label} {...props} data-disabled={disabled || undefined}
    className={cn("grid w-full min-w-0 max-w-xl gap-2 text-on-surface", className)}>
    <div data-value-host="" {...motion} onPointerDownCapture={motion.onKeyDownCapture} className="grid gap-2">
      <div aria-hidden="true" className={row}>Threshold<span className="aq-reading-slot" data-measure="−60.0 dBFS"><RollingNumber animate={!knee.dragging}>{threshold.toFixed(1).replace("-", "−") + " dBFS"}</RollingNumber></span></div>
      <div dir="ltr" className="rounded-medium bg-surface-container py-6 pl-11 pr-6">
        <div ref={plot} className="relative isolate h-36">
          <div aria-hidden="true" className="pointer-events-none absolute -left-9 h-full w-5 text-label-small text-on-surface-variant tabular-nums">
            {[0, 20, 40, 60].map(db => <span key={db} className="absolute right-0 -translate-y-1/2" style={{ top: db / 60 * 100 + "%" }}>
              {db ? "−" + db : "0"}
            </span>)}
          </div>
          {/* eslint-disable-next-line @authentiq-tech/no-inline-svg -- compressor transfer chart */}
          <svg aria-hidden="true" viewBox="0 0 60 60" preserveAspectRatio="none" className="absolute size-full overflow-hidden">
            <path vectorEffect="non-scaling-stroke" className="stroke-on-surface-variant/10" fill="none"
              d="M0 60H60V0H0V60M0 40H60M0 20H60M20 0V60M40 0V60"/>
            <path vectorEffect="non-scaling-stroke" className="stroke-on-surface-variant/40" strokeDasharray="4 4" d="M0 60L60 0"/>
            <path vectorEffect="non-scaling-stroke" className={disabled ? "stroke-outline" : "stroke-primary"}
              fill="none" strokeWidth="2" strokeLinecap="round" d={compressorPath(db, compression, width)}/>
          </svg>
          <span ref={marker} aria-hidden="true" data-operating-point="" hidden
            className="pointer-events-none absolute z-10 size-2 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-none bg-tertiary ring-2 ring-surface-container"/>
          <div {...knee.props} data-disabled={disabled || undefined} aria-label="Threshold" data-dragging={knee.dragging || undefined}
            style={{left: x / 60 * 100 + "%", top: -output / 60 * 100 + "%"}}
            className={cn("aq-plot-handle absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full outline-none touch-none select-none",
              !disabled && "cursor-ew-resize")}>
            <span className="size-5 rounded-full" />
          </div>
        </div>
      </div>
      <div aria-hidden="true" dir="ltr" className="ml-11 mr-6 flex justify-between text-label-small text-on-surface-variant">
        <span className="w-0"><span className="inline-block -translate-x-1/2">−60</span></span>Input (dBFS)<span className="w-0"><span className="inline-block -translate-x-1/2">0</span></span>
      </div>
      <div aria-hidden="true" className={row}>Ratio<span dir="ltr"><span className="aq-reading-slot" data-measure="20.0"><RollingNumber animate={!slope.dragging}>{ratio.toFixed(1)}</RollingNumber></span>:1</span></div>
      <div {...slope.props} aria-label="Ratio" aria-valuetext={ratio + ":1"}
        data-disabled={disabled || undefined} data-dragging={slope.dragging || undefined}
        className="aq-slider relative mx-2 h-11 touch-none select-none">
        <span data-cap="" aria-hidden="true" style={{ left: percent + "%" }}
          className="absolute top-1/2 z-10 grid h-11 w-6 -translate-x-1/2 -translate-y-1/2 place-items-center">
          <span data-active="" className={cn("aq-handle rounded-full", disabled ? "bg-on-surface/38" : "bg-primary")}/>
        </span>
        <SliderTrack startPct={percent} origin={0} activeLeft={0} activeRight={percent}/>
      </div>
    </div>
  </div>;
}
