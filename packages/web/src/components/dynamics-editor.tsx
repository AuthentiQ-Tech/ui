import { useRef, type HTMLAttributes } from "react";
import { cn } from "../lib/cn";
import { useValueControl } from "../lib/value-control";
import { useDisplayValues } from "../lib/value-motion";
import { SliderTrack } from "./slider-track";

export interface DynamicsEditorProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Accessible name for the editor. */
  label: string;
  /** Threshold in dBFS, from −60 to 0. */
  threshold: number;
  /** Compression ratio, from 1 to 20. */
  ratio: number;
  /** Edit increment for both controls. Defaults to one. */
  step?: 1 | 0.1;
  /** Lock both controls while keeping the curve visible. */
  disabled?: boolean;
  onThresholdLive?: (value: number) => void;
  onThresholdCommit?: (value: number) => void;
  onRatioLive?: (value: number) => void;
  onRatioCommit?: (value: number) => void;
}

const noop = () => {};

/** Hard-knee compressor with independent threshold and ratio travel. */
export function DynamicsEditor({
  label, threshold, ratio, step = 1, disabled = false,
  onThresholdLive = noop, onThresholdCommit = noop,
  onRatioLive = noop, onRatioCommit = noop, className, ...props
}: DynamicsEditorProps) {
  const plot = useRef<HTMLDivElement>(null);
  const knee = useValueControl({
    value: threshold, min: -60, max: 0, step, disabled, defaultValue: 0,
    gesture: "dial", travelRef: plot, unit: "dBFS",
    onLive: onThresholdLive, onCommit: onThresholdCommit,
  });
  const slope = useValueControl({
    value: ratio, min: 1, max: 20, step, disabled, defaultValue: 1,
    gesture: "rail", onLive: onRatioLive, onCommit: onRatioCommit,
  });
  const { shown: [db, compression], ...motion } = useDisplayValues<[number, number]>(
    [threshold, ratio], knee.dragging || slope.dragging,
  );
  const x = 60 + db;
  const percent = (compression - 1) * 100 / 19;
  const row = "flex justify-between gap-2 text-label-large tabular-nums";
  return <div role="group" aria-label={label} {...props} data-disabled={disabled || undefined}
    className={cn("grid w-full min-w-0 max-w-xl gap-2 text-on-surface", className)}>
    <div {...motion} onPointerDownCapture={motion.onKeyDownCapture} className="grid gap-2">
      <div aria-hidden="true" className={row}>Threshold<bdi>{threshold.toFixed(1)} dBFS</bdi></div>
      <div className="rounded-medium bg-surface-container p-6">
        <div ref={plot} className="relative h-36">
          {/* eslint-disable-next-line @authentiq-tech/no-inline-svg -- compressor transfer chart */}
          <svg aria-hidden="true" viewBox="0 0 60 60" preserveAspectRatio="none" className="absolute size-full overflow-visible">
            <path vectorEffect="non-scaling-stroke" className="stroke-outline-variant/50" fill="none"
              d="M0 60H60V0M0 40H60M0 20H60M20 0V60M40 0V60"/>
            <path vectorEffect="non-scaling-stroke" className="stroke-outline" strokeDasharray="4 4" d="M0 60L60 0"/>
            <path vectorEffect="non-scaling-stroke" className={disabled ? "stroke-outline" : "stroke-primary"}
              fill="none" strokeWidth="2" strokeLinecap="round" d={`M0 60L${x} ${-db}L60 ${-db * (1 - 1 / compression)}`}/>
          </svg>
          <div {...knee.props} aria-label="Threshold" data-dragging={knee.dragging || undefined}
            style={{left: x / 60 * 100 + "%", top: -db / 60 * 100 + "%"}}
            className={cn("group absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full outline-none touch-none select-none",
              !disabled && "cursor-ew-resize hover:bg-primary/10 active:bg-primary/15")}>
            <span className={cn("size-5 rounded-full ring-4 ring-surface-container group-focus-visible:outline-2 group-focus-visible:outline-offset-4 group-focus-visible:outline-primary", disabled ? "bg-outline" : "bg-primary")} />
          </div>
        </div>
      </div>
      <div aria-hidden="true" dir="ltr" className="mx-6 flex justify-between text-label-small text-on-surface-variant">
        <span className="w-0"><span className="inline-block -translate-x-1/2">−60</span></span>Input (dBFS)<span className="w-0"><span className="inline-block -translate-x-1/2">0</span></span>
      </div>
      <div aria-hidden="true" className={row}>Ratio<bdi>{ratio.toFixed(1)}:1</bdi></div>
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
