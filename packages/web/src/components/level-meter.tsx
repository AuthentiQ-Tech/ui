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
  /** Peak marker. Falls back to `level` in peak mode. */
  peak?: LevelSource;
  orientation?: "horizontal" | "vertical";
  /** rms fills the bar, peak draws a line, both draws the fill and the line. */
  mode?: "rms" | "peak" | "both";
  /** Holds the highest peak and lets it fall. */
  hold?: boolean;
  /** Draws a dB scale. */
  scale?: boolean;
  /** Gain reduction in dB, drawn in tertiary over the bar. */
  reduction?: LevelSource;
  /** Touch makes the vertical meter 44 wide. */
  size?: "default" | "touch";
  className?: string;
}

function ratio(db: number): number {
  return Math.min(1, Math.max(0, (db - METER_MIN) / (METER_MAX - METER_MIN)));
}

export function LevelMeter({
  label,
  level,
  levelRight,
  peak,
  orientation = "vertical",
  mode = "both",
  hold = true,
  scale = false,
  reduction,
  size = "default",
  className,
}: LevelMeterProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const propsRef = useRef({ level, levelRight, peak, orientation, mode, hold, scale, reduction, label });
  propsRef.current = { level, levelRight, peak, orientation, mode, hold, scale, reduction, label };
  const holdRef = useRef(METER_MIN);
  const clipRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return;
    let frame = 0;
    let last = performance.now();
    const draw = () => {
      const box = canvas.getBoundingClientRect();
      const context = sizeCanvas(canvas, box.width, box.height);
      if (!context || box.width === 0 || box.height === 0) return;
      const props = propsRef.current;
      const theme = paintTheme;
      const levels = [readSignal(props.level)];
      if (props.levelRight) levels.push(readSignal(props.levelRight));
      const peakValue = props.peak ? readSignal(props.peak) : Math.max(...levels);
      const now = performance.now();
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (props.hold) {
        holdRef.current = peakValue >= holdRef.current ? peakValue : holdRef.current - dt * 12;
      }
      if (Math.max(...levels, peakValue) >= 0) clipRef.current = true;
      const reductionValue = props.reduction ? readSignal(props.reduction) : 0;
      paintLevelMeter(context, box.width, box.height, {
        levels,
        peak: peakValue,
        ...(props.hold ? { hold: holdRef.current } : {}),
        reduction: reductionValue,
        orientation: props.orientation,
        mode: props.mode,
        scale: props.scale,
        clip: clipRef.current,
        colors: theme,
      });
      const shown = Math.round(Math.max(...levels));
      host.setAttribute("aria-valuenow", String(shown));
      host.setAttribute("aria-valuetext", clipRef.current ? `${shown} dB, clipping` : `${shown} dB`);
    };
    const paintTheme = {
      track: "",
      success: "",
      warning: "",
      error: "",
      tertiary: "",
      scale: "",
    };
    const theme = createCanvasTheme(canvas, () => {
      paintTheme.track = theme.color("surface-container-highest");
      paintTheme.success = theme.color("success");
      paintTheme.warning = theme.color("warning");
      paintTheme.error = theme.color("error");
      paintTheme.tertiary = theme.color("tertiary");
      paintTheme.scale = theme.color("on-surface-variant");
      draw();
    });
    paintTheme.track = theme.color("surface-container-highest");
    paintTheme.success = theme.color("success");
    paintTheme.warning = theme.color("warning");
    paintTheme.error = theme.color("error");
    paintTheme.tertiary = theme.color("tertiary");
    paintTheme.scale = theme.color("on-surface-variant");
    const stopSize = observeCanvasSize(canvas, () => draw());
    const tick = () => {
      draw();
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      theme.destroy();
      stopSize();
    };
  }, []);

  const vertical = orientation === "vertical";
  return (
    <div
      ref={hostRef}
      role="meter"
      aria-label={label}
      aria-valuemin={METER_MIN}
      aria-valuemax={METER_MAX}
      aria-valuenow={Math.round(readSignal(level))}
      aria-valuetext={`${Math.round(readSignal(level))} dB`}
      className={cn(vertical ? (size === "touch" ? "h-64 w-11" : "h-48 w-8") : "h-8 w-full", className)}
      onClick={() => {
        clipRef.current = false;
      }}
    >
      <canvas ref={canvasRef} aria-hidden="true" className="h-full w-full" />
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
    hold?: number;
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
  const count = frame.levels.length;
  const gap = 2;
  const slot = (vertical ? width : height) / count;
  frame.levels.forEach((level, index) => {
    const origin = index * slot;
    const size = slot - gap;
    context.fillStyle = frame.colors.track || "#ccc";
    if (vertical) context.fillRect(origin, 0, size, height);
    else context.fillRect(0, origin, width, size);
    const shown = frame.mode === "peak" ? frame.peak : level;
    fillZone(context, -60, -12, shown, frame.colors.success, vertical, origin, size, width, height);
    fillZone(context, -12, -3, shown, frame.colors.warning, vertical, origin, size, width, height);
    fillZone(context, -3, 0, shown, frame.colors.error, vertical, origin, size, width, height);
    if (frame.mode !== "rms") mark(context, frame.peak, frame.colors.error, vertical, origin, size, width, height);
    if (frame.hold !== undefined) mark(context, frame.hold, frame.colors.scale, vertical, origin, size, width, height);
    if (frame.reduction > 0) {
      context.save();
      context.globalAlpha = 0.45;
      fillZone(context, -frame.reduction, 0, 0, frame.colors.tertiary, vertical, origin, size, width, height);
      context.restore();
    }
  });
  if (frame.clip) {
    context.fillStyle = frame.colors.error;
    if (vertical) context.fillRect(0, 0, width, 4);
    else context.fillRect(width - 4, 0, 4, height);
  }
  if (frame.scale) {
    context.fillStyle = frame.colors.scale;
    context.font = "10px sans-serif";
    for (const tick of [0, -12, -24, -48]) {
      const at = ratio(tick);
      const text = String(tick);
      if (vertical) context.fillText(text, 0, height * (1 - at));
      else context.fillText(text, width * at, height);
    }
  }
}

function fillZone(
  context: CanvasRenderingContext2D,
  from: number,
  to: number,
  level: number,
  color: string,
  vertical: boolean,
  origin: number,
  size: number,
  width: number,
  height: number,
) {
  const top = Math.min(to, level);
  if (top <= from) return;
  const start = ratio(from);
  const end = ratio(top);
  context.fillStyle = color || "#888";
  if (vertical) {
    const y = height * (1 - end);
    context.fillRect(origin, y, size, height * (end - start));
  } else {
    context.fillRect(width * start, origin, width * (end - start), size);
  }
}

function mark(
  context: CanvasRenderingContext2D,
  db: number,
  color: string,
  vertical: boolean,
  origin: number,
  size: number,
  width: number,
  height: number,
) {
  const at = ratio(db);
  context.fillStyle = color || "#111";
  if (vertical) context.fillRect(origin, height * (1 - at), size, 2);
  else context.fillRect(width * at, origin, 2, size);
}
