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
  /** Right peak marker for stereo. Defaults to levelRight. */
  peakRight?: LevelSource;
  orientation?: "horizontal" | "vertical";
  /** Fill with RMS, peak, or RMS with a separate peak line. */
  mode?: "rms" | "peak" | "both";
  /** Holds the highest peak for 1500 ms. */
  hold?: boolean;
  /** Draws a dB scale. */
  scale?: boolean;
  /** Gain reduction in dB, drawn on one shared tertiary rail. */
  reduction?: LevelSource;
  /** Touch makes the vertical meter 44 wide. */
  size?: "default" | "touch";
  /** Change to clear the clip latch without dropping the held peak. */
  resetKey?: number;
  className?: string;
}

export function meterReading(db: number) {
  return Number.isFinite(db) ? Math.max(METER_MIN, Math.min(METER_MAX, db)) : METER_MIN;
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
  peakRight,
  orientation = "vertical",
  mode = "both",
  hold = true,
  scale = false,
  reduction,
  size = "default",
  className,
  resetKey,
  resetOnClick = true,
  reductionOnly = false,
  loudness = false,
}: LevelMeterProps & { resetOnClick?: boolean; reductionOnly?: boolean; loudness?: boolean }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const history = useRef<{ source: LevelSource; value: number; until: number; clipped: boolean }[]>([]);
  const clear = () => {
    for (const lane of history.current) lane.clipped = false;
  };
  useEffect(clear, [resetKey]);

  function reading() {
    const levels = [readSignal(level)];
    if (levelRight !== undefined) levels.push(readSignal(levelRight));
    const peaks = [...levels];
    if (peak !== undefined) peaks[0] = readSignal(peak);
    if (levelRight !== undefined && peakRight !== undefined) peaks[1] = readSignal(peakRight);
    const raw = readSignal(reduction ?? 0);
    const gr = clamp(raw, 0, GR_MAX);
    const fills = mode === "peak" ? peaks : levels;
    const missing = reductionOnly ? !Number.isFinite(raw) : !fills.some(Number.isFinite);
    const db = Math.max(...fills.map(meterReading));
    const value = Number((reductionOnly ? gr : db).toFixed(1));
    const text = missing
      ? "No signal"
      : loudness
        ? Number(levels[0]!.toFixed(1)).toFixed(1) + " LUFS"
        : value + (reductionOnly ? " dB reduction" : " dBFS");
    return { levels, peaks, gr, value, text };
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return;
    let frame = 0;
    let expiry = 0;
    // Only peak events can latch a clip. Repainting a stationary zero after
    // reset, changing presentation or updating another lane is not an event.
    // LUFS and compressor readings have no peak history or reset gesture.
    const sources = loudness || reductionOnly ? [] : [peak ?? level];
    if (levelRight !== undefined) sources.push(peakRight ?? levelRight);
    history.current.length = sources.length;
    function sample(source: LevelSource, index: number) {
      const raw = readSignal(source);
      const db = clamp(raw, METER_MIN, 0);
      const prior = history.current[index];
      const clipped = db >= 0 || !!prior?.clipped;
      if (hold && Number.isFinite(raw) && prior && prior.value > db) {
        const now = performance.now();
        const until = prior.until === Infinity ? now + HOLD_MS : prior.until;
        if (until > now) {
          history.current[index] = { source, value: prior.value, until, clipped };
          return;
        }
      }
      history.current[index] = { source, value: db, until: Infinity, clipped };
    }
    sources.forEach((source, index) => {
      const lane = history.current[index];
      if (!lane || !Object.is(lane.source, source)) sample(source, index);
      else if (!hold) {
        lane.value = clamp(readSignal(source), METER_MIN, 0);
        lane.until = Infinity;
      }
    });
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const theme = createCanvasTheme(canvas, schedule);
    const style = getComputedStyle(canvas);
    const scaleFont = style.fontSize + " " + style.fontFamily;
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
      if (loudness) {
        // One continuous scale. Peak zones and clip indicators belong to dBFS.
        context.clearRect(0, 0, width, height);
        const bar = (span: number, role: string) => {
          if (span <= 0) return;
          context.fillStyle = theme.color(role);
          context.beginPath();
          context.roundRect(0, 0, span, height, shapeScale["extra-small"]);
          context.fill();
        };
        bar(width, "surface-container-highest");
        bar(width * ratio(clamp(levels[0]!, METER_MIN, 0)), "primary");
      } else {
        paintLevelMeter(context, width, height, {
          levels,
          peak: peaks[0] ?? METER_MIN,
          peakRight: peaks[1] ?? METER_MIN,
          scaleFont,
          lanes: lanes.map((l) => ({
            clip: l.clipped,
            held: hold && l.until > now ? l.value : METER_MIN,
          })),
          reduction: gr,
          reductionRail: reduction !== undefined && !reductionOnly,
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
      }
      host.setAttribute("aria-valuenow", String(value));
      host.setAttribute("aria-valuetext", text + (lanes.some((l) => l.clipped) ? ", clip latched" : ""));
    }
    const stops = [...new Set([level, levelRight, ...sources, reduction])].map((source) => {
      if (typeof source !== "object") return;
      return source.subscribe(() => {
        sources.forEach((input, index) => {
          if (source === input) sample(source, index);
        });
        schedule();
      });
    });
    const stopSize = observeCanvasSize(canvas, schedule);
    window.addEventListener("resize", schedule);
    const reset = () => {
      clear();
      schedule();
    };
    if (resetOnClick && sources.length) host.addEventListener("click", reset);
    schedule();
    return () => {
      stops.forEach((stop) => stop?.());
      window.removeEventListener("resize", schedule);
      host.removeEventListener("click", reset);
      window.clearTimeout(expiry);
      cancelAnimationFrame(frame);
      theme.destroy();
      stopSize();
    };
  }, [level, levelRight, peak, peakRight, reduction, orientation, mode, scale, hold, reductionOnly, loudness, resetKey, resetOnClick]);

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
      <canvas ref={canvasRef} aria-hidden="true" className="block h-full w-full text-label-small" />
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
    peakRight?: number;
    scaleFont?: string;
    lanes?: { clip: boolean; held: number }[];
    reductionOnly?: boolean;
    reduction: number;
    reductionRail?: boolean;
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
  const count = frame.levels.length;
  // Reserve room for a true minus and two digits, plus separation from the ink.
  // One compressor reading belongs to the pair. Keep its slot even on release.
  const rail = frame.reductionRail ? Math.min(4, breadth / 4) : 0;
  const reserved = rail ? rail + Math.min(2, rail / 2) : 0;
  const minBreadth = vertical ? (count > 1 ? 36 : 28) + reserved : 28;
  const gutter = frame.scale && breadth >= minBreadth && length >= 48 ? (vertical ? 24 : 14) : 0;
  const size = (breadth - gutter - reserved - (count - 1) * 2) / count;
  if (size <= 0 || length <= 0) return;
  const colors = frame.colors;
  const gr = (length * clamp(frame.reduction, 0, GR_MAX)) / GR_MAX;
  if (rail) {
    const origin = breadth - gutter - rail;
    function reductionBand(span: number, color: string) {
      if (!span) return;
      context.fillStyle = color;
      context.beginPath();
      if (vertical) context.roundRect(origin, 0, rail, span, rail / 2);
      else context.roundRect(length - span, origin, span, rail, rail / 2);
      context.fill();
    }
    reductionBand(length, colors.track);
    reductionBand(gr, colors.tertiary);
  }
  frame.levels.forEach((level, index) => {
    const origin = index * (size + 2);
    // Distance runs from silence to full scale in both directions.
    function band(start: number, end: number, color: string) {
      if (!(end > start)) return;
      context.fillStyle = color;
      if (vertical) context.fillRect(origin, length - end, size, end - start);
      else context.fillRect(start, origin, end - start, size);
    }
    const lane = frame.lanes?.[index];
    const peak = index === 0 ? frame.peak : (frame.peakRight ?? level);
    const at = (db: number) => Math.round(length * ratio(clamp(db, METER_MIN, 0)));
    const top = at(frame.mode === "peak" ? peak : level);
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
    band(0, length, colors.track);
    band(0, Math.min(top, at(-12)), colors.success);
    band(at(-12), Math.min(top, at(-3)), colors.warning);
    band(at(-3), top, colors.error);
    const held = lane?.held ?? METER_MIN;
    const mark = (db: number) => {
      const end = Math.min(length, Math.max(2, at(db) + 1));
      band(end - 2, end, colors.scale);
    };
    // Paint the full cap first. A held zero sits across its outer edge.
    if (lane?.clip || frame.clip) band(length - (lane ? 5 : 4), length, colors.error);
    if (frame.mode !== "rms" && at(peak) > 0) mark(peak);
    if (frame.mode !== "rms" && at(held) > at(peak)) mark(held);
    if (frame.reductionOnly) band(length - gr, length, colors.tertiary);
    context.restore();
  });
  if (gutter) {
    context.save();
    context.fillStyle = colors.scale;
    if (frame.scaleFont) context.font = frame.scaleFont;
    context.textBaseline = "middle";
    context.textAlign = vertical ? "right" : "center";
    for (const tick of length < (vertical ? 120 : 150) ? [-60, 0] : [-60, -48, -36, -24, -12, 0]) {
      const pos = ratio(tick) * length;
      const label = String(tick).replace("-", "−");
      if (vertical) context.fillText(label, width, Math.max(6, Math.min(height - 6, height - pos)));
      else context.fillText(label, Math.max(11, Math.min(width - 11, pos)), height - 6);
    }
    context.restore();
  }
}
