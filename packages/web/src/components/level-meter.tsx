import { shapeScale } from "@authentiq-tech/tokens";
import { useEffect, useRef } from "react";
import { createCanvasTheme, observeCanvasSize, sizeCanvas } from "../audio/canvas-theme";
import { readSignal, type LevelSource } from "../audio/read-signal";
import { cn } from "../lib/cn";

/**
 * Peak and RMS level meter. The bar paints on one animation frame.
 * Zones: success below −12 dB, warning to −3 dB, error above that. Clip latches at 0 dBFS.
 */

const METER_MIN = -60;
const METER_MAX = 0;

export interface LevelMeterProps {
  /** Names the meter. */
  label: string;
  /** dBFS. A number or a signal. */
  level: LevelSource;
  /** Second channel. Draws a stereo pair when set. */
  levelRight?: LevelSource;
  /** Left peak marker. Falls back to `level` in peak mode. */
  peak?: LevelSource;
  orientation?: "horizontal" | "vertical";
  /** Fill with RMS, peak, or RMS with a separate peak line. */
  mode?: "rms" | "peak" | "both";
  /** Holds the highest peak for 1500 ms. */
  hold?: boolean;
  /** Draws a dB scale. */
  scale?: boolean;
  /** Gain reduction in dB, drawn in tertiary over the bar. */
  reduction?: LevelSource;
  /** Touch makes the vertical meter 44 wide. */
  size?: "default" | "touch";
  /** Change to clear the clip latch without dropping the held peak. */
  resetKey?: number;
  className?: string;
}

function ratio(db: number): number {
  return Math.min(1, Math.max(0, (db - METER_MIN) / (METER_MAX - METER_MIN)));
}

const GR_MAX = 24;
const HOLD_MS = 1500;
const clamp = (value: number, min: number, max: number) =>
  Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : min;

export function LevelMeter(props: LevelMeterProps) {
  return <MeterCanvas {...props} />;
}

export function MeterCanvas({
  label,
  level,
  levelRight,
  peak,
  orientation = "vertical",
  mode = "both",
  hold = true,
  scale = false,
  reduction = 0,
  size = "default",
  className,
  resetKey,
  reductionOnly = false,
}: LevelMeterProps & { reductionOnly?: boolean }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const history = useRef<{ value: number; until: number; clipped: boolean }[]>([]);
  const clear = () => {
    for (const lane of history.current) lane.clipped = false;
  };
  useEffect(clear, [resetKey]);

  function reading() {
    const levels = [readSignal(level)];
    if (levelRight !== undefined) levels.push(readSignal(levelRight));
    const peaks = [...levels];
    if (peak !== undefined) peaks[0] = readSignal(peak);
    const gr = clamp(readSignal(reduction), 0, GR_MAX);
    const db = Math.max(...(mode === "peak" ? peaks : levels).map((v) => clamp(v, METER_MIN, 0)));
    const value = Number((reductionOnly ? gr : db).toFixed(1));
    return { levels, peaks, gr, value, text: reductionOnly ? value + " dB reduction" : value + " dBFS" };
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return;
    let frame = 0;
    let expiry = 0;
    function sample() {
      const { peaks } = reading();
      const now = performance.now();
      history.current = peaks.map((v, i) => {
        const db = clamp(v, METER_MIN, 0);
        const prior = history.current[i];
        const clipped = db >= 0 || !!prior?.clipped;
        if (hold && prior && prior.value > db) {
          const until = prior.until === Infinity ? now + HOLD_MS : prior.until;
          if (until > now) return { value: prior.value, until, clipped };
        }
        return { value: db, until: Infinity, clipped };
      });
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const theme = createCanvasTheme(canvas, schedule);
    function draw() {
      frame = 0;
      if (!canvas || !host) return;
      const { width, height } = canvas.getBoundingClientRect();
      if (!width || !height) return;
      const context = sizeCanvas(canvas, width, height);
      if (!context) return;
      const { levels, peaks, gr, value, text } = reading();
      const now = performance.now();
      const lanes = history.current;
      // A steady signal need not publish another sample when the hold expires.
      lanes.forEach((lane, index) => {
        if (lane.until <= now) {
          lane.value = clamp(peaks[index] ?? METER_MIN, METER_MIN, 0);
          lane.until = Infinity;
        }
      });
      const active = lanes.filter((lane) => Number.isFinite(lane.until) && lane.until > now);
      window.clearTimeout(expiry);
      if (hold && active.length) {
        expiry = window.setTimeout(schedule, Math.ceil(Math.min(...active.map((l) => l.until)) - now));
      }
      paintLevelMeter(context, width, height, {
        levels,
        peak: peaks[0] ?? METER_MIN,
        lanes: lanes.map((l) => ({
          clip: l.clipped,
          held: hold && l.until > now ? l.value : METER_MIN,
        })),
        reduction: gr,
        reductionOnly,
        orientation,
        mode,
        scale,
        clip: false,
        colors: {
          track: theme.color("surface-container-highest"),
          success: theme.color("success"),
          warning: theme.color("warning"),
          error: theme.color("error"),
          tertiary: theme.color("tertiary"),
          scale: theme.color("on-surface"),
        },
      });
      host.setAttribute("aria-valuenow", String(value));
      host.setAttribute("aria-valuetext", text + (lanes.some((l) => l.clipped) ? ", clip latched" : ""));
    }
    const update = () => {
      sample();
      schedule();
    };
    const stops = [level, levelRight, peak, reduction].map((source) =>
      typeof source === "object" ? source.subscribe(update) : undefined,
    );
    const stopSize = observeCanvasSize(canvas, schedule);
    window.addEventListener("resize", schedule);
    const reset = () => {
      clear();
      schedule();
    };
    if (!reductionOnly) host.addEventListener("click", reset);
    update();
    return () => {
      stops.forEach((stop) => stop?.());
      window.removeEventListener("resize", schedule);
      host.removeEventListener("click", reset);
      window.clearTimeout(expiry);
      cancelAnimationFrame(frame);
      theme.destroy();
      stopSize();
    };
  }, [level, levelRight, peak, reduction, orientation, mode, scale, hold, reductionOnly, resetKey]);

  const initial = reading();
  return (
    <div
      ref={hostRef}
      role="meter"
      aria-label={label}
      aria-valuemin={reductionOnly ? 0 : METER_MIN}
      aria-valuemax={reductionOnly ? GR_MAX : 0}
      aria-valuenow={initial.value}
      aria-valuetext={initial.text}
      className={cn(
        orientation === "vertical" ? (size === "touch" ? "h-64 w-11" : "h-48 w-8") : "h-8 w-full",
        className,
      )}
    >
      <canvas ref={canvasRef} aria-hidden="true" className="block h-full w-full" />
    </div>
  );
}

export function paintLevelMeter(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  frame: {
    levels: number[];
    peak: number;
    lanes?: { clip: boolean; held: number }[];
    reductionOnly?: boolean;
    reduction: number;
    orientation: "horizontal" | "vertical";
    mode: "rms" | "peak" | "both";
    scale: boolean;
    clip: boolean;
    clear?: boolean;
    colors: { track: string; success: string; warning: string; error: string; tertiary: string; scale: string };
  },
) {
  if (frame.clear !== false) context.clearRect(0, 0, width, height);
  const vertical = frame.orientation === "vertical";
  const length = vertical ? height : width;
  const breadth = vertical ? width : height;
  const gutter = frame.scale && breadth >= 28 ? (vertical ? 20 : 14) : 0;
  const count = frame.levels.length;
  const size = (breadth - gutter - (count - 1) * 2) / count;
  const colors = frame.colors;
  frame.levels.forEach((level, index) => {
    const origin = index * (size + 2);
    // Distance runs from silence to full scale in both directions.
    function band(start: number, end: number, color: string, offset = 0, span = size) {
      if (!(end > start)) return;
      context.fillStyle = color;
      if (vertical) context.fillRect(origin + offset, length - end, span, end - start);
      else context.fillRect(start, origin + offset, end - start, span);
    }
    const lane = frame.lanes?.[index];
    const peak = index === 0 ? frame.peak : level;
    const at = (db: number) => Math.round(length * ratio(clamp(db, METER_MIN, 0)));
    const top = at(frame.mode === "peak" ? peak : level);
    if (frame.clear !== false) {
      context.save();
      context.beginPath();
      context.roundRect(
        vertical ? origin : 0,
        vertical ? 0 : origin,
        vertical ? size : length,
        vertical ? length : size,
        shapeScale["extra-small"],
      );
      context.clip();
    }
    band(0, length, colors.track);
    band(0, Math.min(top, at(-12)), colors.success);
    band(at(-12), Math.min(top, at(-3)), colors.warning);
    band(at(-3), top, colors.error);
    const held = lane?.held ?? METER_MIN;
    const mark = (db: number) => {
      const end = Math.min(length, Math.max(2, at(db) + 1));
      band(end - 2, end, colors.scale);
    };
    if (frame.mode !== "rms" && at(peak) > 0) mark(peak);
    if (at(held) > at(peak)) mark(held);
    if (lane?.clip || frame.clip) {
      // Leave the other half of the zero line visible until hold expires.
      band(length - 4, length, colors.error, 0, lane ? size / 2 : size);
    }
    const gr = (length * clamp(frame.reduction, 0, GR_MAX)) / GR_MAX;
    if (frame.reductionOnly) band(length - gr, length, colors.tertiary);
    else if (gr) band(length - gr, length, colors.tertiary, size - 3, 3);
    if (frame.clear !== false) context.restore();
  });
  if (gutter) {
    context.save();
    context.fillStyle = colors.scale;
    context.font = "10px sans-serif";
    context.textBaseline = "middle";
    context.textAlign = vertical ? "right" : "center";
    for (const tick of length < 120 ? [-60, 0] : [-60, -48, -36, -24, -12, 0]) {
      const pos = ratio(tick) * length;
      if (vertical) context.fillText(String(tick), width, Math.max(6, Math.min(height - 6, height - pos)));
      else context.fillText(String(tick), Math.max(9, Math.min(width - 9, pos)), height - 6);
    }
    context.restore();
  }
}
