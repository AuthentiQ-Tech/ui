import { useTravel } from "../lib/value-motion";
import { useLayoutEffect, useRef, useState, type HTMLAttributes } from "react";
import { createCanvasTheme, observeCanvasSize, sizeCanvas } from "../audio/canvas-theme";
import { drawEq, position, top, clamp } from "../audio/eq-plot";
import { EqHandle } from "./eq-handle";
import type { SpectrumBins } from "./spectrum-analyzer";
import { Button } from "./button";
import { NumberField } from "./number-field";
import { useValueControl } from "../lib/value-control";
import { cn } from "../lib/cn";

export interface EqBand {
  id: string;
  /** Hertz, from 20 to 20000. */
  frequency: number;
  /** Decibels, from −12 to 12. */
  gain: number;
  /** Quality factor, 0.1–10. Defaults to 1. */
  q?: number;
}

export interface EqEditorProps extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "onChange"> {
  /** Accessible name for the editor. */
  label: string;
  bands: readonly EqBand[];
  /** Band currently described by the host readout. */
  activeId?: string;
  /** Select a band by its stable ID. */
  onActiveChange?: (id: string) => void;
  /** Preview a complete peaking band. Enables frequency and Q editing. */
  onEditLive?: (band: EqBand) => void;
  /** Finish one gesture or numeric edit. */
  onEditCommit?: (band: EqBand) => void;
  /** Discard a restored preview. */
  onEditCancel?: (band: EqBand) => void;
  /** Optional 48 kHz Butterworth high-pass cutoff, zero bypasses. */
  highPassHz?: number;
  /** Enable the square high-pass control and preview its cutoff. */
  onHighPassLive?: (hz: number) => void;
  /** Store the cutoff after a completed edit. */
  onHighPassCommit?: (hz: number) => void;
  /** Discard the cutoff preview after cancellation. */
  onHighPassCancel?: (hz: number) => void;
  /** Pre-filter FFT magnitudes, DC through Nyquist, in dBFS. */
  pre?: SpectrumBins;
  /** Post-filter FFT magnitudes, DC through Nyquist, in dBFS. */
  post?: SpectrumBins;
  disabled?: boolean;
  /** Called while a handle moves. */
  onBandLive?: (id: string, gain: number) => void;
  /** Called after restoring the starting gain on a cancelled drag. */
  onBandCancel?: (id: string, gain: number) => void;
  /** Called when a handle is released or keyed. */
  onBandCommit?: (id: string, gain: number) => void;
}

/** An EQ curve with one focusable handle per band. */
export function EqEditor({ label, bands, activeId, onActiveChange, onEditLive, onEditCommit, onEditCancel,
  highPassHz = 0, onHighPassLive, onHighPassCommit, onHighPassCancel, pre, post, onBandLive, onBandCancel, onBandCommit, disabled = false, className, ...props }: EqEditorProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const full = !!onEditLive;
  const [local, select] = useState("");
  const current = bands.find(b => b.id === (activeId ?? local)) ?? (full ? bands[0] : undefined);
  const handles = useRef<Array<HTMLDivElement | null>>([]);
  const { sample, direct, moving } = useTravel(hostRef,
    [highPassHz, ...bands.flatMap(b => [position(clamp(b.frequency, 20, 20000)), clamp(b.gain, -12, 12), Math.log(clamp(b.q ?? 1, 0.1, 10))])],
    false, JSON.stringify(bands.map(band => band.id)),
  );

  const cutoff = useRef<HTMLDivElement>(null);
  const travelRef = useRef<HTMLDivElement>(null);
  const highPass = useValueControl({
    value: highPassHz, min: 10, max: 2000, step: 1, defaultValue: 80, unit: "Hz",
    taper: "log", gesture: "rail", travelRef, disabled: disabled || !onHighPassLive || !highPassHz,
    onLive: hz => { direct(); onHighPassLive?.(hz); },
    onCommit: hz => onHighPassCommit?.(hz),
    onCancel: hz => onHighPassCancel?.(hz),
  });
  const requestPaint = useRef<(() => void) | null>(null);
  useLayoutEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    let frame = 0;
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const theme = createCanvasTheme(host, schedule);
    const paint = () => {
      frame = 0;
      const box = host.getBoundingClientRect();
      const context = sizeCanvas(canvas, box.width, box.height);
      if (context && box.height > 0) {
        drawEq(context, theme, box.width, box.height, sample(), full, handles.current, cutoff.current, pre, post);
        if (moving()) schedule();
      }
    };
    // A direct edit or reduced-motion recall must paint before the next frame.
    requestPaint.current = () => {
      cancelAnimationFrame(frame);
      paint();
    };
    const subscriptions = [pre, post].map(source => source && "subscribe" in source ? source.subscribe(schedule) : undefined);
    const stopSize = observeCanvasSize(canvas, schedule);
    window.addEventListener("resize", schedule);
    return () => {
      requestPaint.current = null;
      subscriptions.forEach(stop => stop?.());
      stopSize();
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      theme.destroy();
    };
  }, [moving, sample, pre, post, full]);
  useLayoutEffect(() => { requestPaint.current?.(); });

  function activate(id: string) {
    select(id);
    onActiveChange?.(id);
  }
  function preview(b: EqBand) {
    direct();
    if (onEditLive) onEditLive(b);
    else onBandLive?.(b.id, b.gain);
  }
  function commit(b: EqBand) {
    if (full) onEditCommit?.(b);
    else onBandCommit?.(b.id, b.gain);
  }
  function field(key: "frequency" | "gain" | "q", name: string, min: number, max: number, step: number, unit = "") {
    const value = current ? current[key] ?? 1 : null;
    return <NumberField label={name} unit={unit} size="compact" value={value} emptyValue={value ?? 0}
      min={min} max={max} step={step} disabled={disabled || !current}
      onCommit={n => {
        if (!current || n === null || n === value) return;
        const next = { ...current, [key]: n };
        preview(next);
        commit(next);
      }}/>;
  }
  return (
    <div role="group" aria-label={label} className={cn(full ? "@container grid w-full min-w-0 gap-3" : "w-full max-w-xl", className)} {...props}>
      <div ref={hostRef} className={cn("relative isolate overflow-clip rounded-medium bg-surface-container", full ? "h-64" : "h-48")}>
        <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
        {full && <div aria-hidden="true" className="pointer-events-none absolute left-11.5 right-5.5 inset-y-0 text-label-small text-on-surface-variant tabular-nums">
          {[20, 100, 1000, 10000, 20000].map(f => <span key={f} style={{ left: position(f) * 100 + "%" }}
            className={cn("absolute bottom-1 -translate-x-1/2", f === 10000 && "hidden @md:block")}>{f >= 1000 ? f / 1000 + "k" : f}</span>)}
          <div className="absolute -left-10 inset-y-5.5 w-5 text-right">
            {[12, 0, -12, -24].map(db => <span key={db} className="absolute right-0 -translate-y-1/2" style={{ top: top(db) * 100 + "%" }}>
              {db > 0 ? "+" + db : db}
            </span>)}
          </div>
          <span className="absolute -left-9 top-1">dB</span>
        </div>}
        {full && highPassHz > 0 && onHighPassLive && <>
          <div aria-hidden="true" className="pointer-events-none absolute left-11.5 right-5.5">
            <div ref={travelRef} style={{ width: (position(2000) - position(10)) * 100 + "%" }}/>
          </div>
          <div {...highPass.props} ref={cutoff} aria-label="High-pass cutoff" data-cap=""
            data-dragging={highPass.dragging || undefined} data-disabled={disabled || undefined}
            className="aq-eq-band aq-plot-handle absolute grid size-11 -ml-5.5 -mt-5.5 touch-none select-none place-items-center rounded-full">
            <span className="size-4 rounded-extra-small" />
          </div>
        </>}
        {bands.map((band, index) => (
          <EqHandle key={band.id} band={band} full={full} active={band.id === current?.id} disabled={disabled}
            register={node => { handles.current[index] = node; }}
            select={() => activate(band.id)} live={preview} commit={commit}
            cancel={b => full ? onEditCancel?.(b) : onBandCancel?.(b.id, b.gain)} />
        ))}
      </div>
      {full && <>
        <div className="flex min-h-10 flex-wrap gap-1 @sm:gap-2">
          {bands.map((b, i) => <Button type="button" size="sm" variant="tonal" key={b.id} disabled={disabled}
            className="min-w-11" aria-label={"Select " + b.id} selected={b.id === current?.id}
            onClick={() => activate(b.id)}>{i + 1}</Button>)}
          <span className="min-w-0 flex-1 self-center truncate text-right text-label-large">{current?.id ?? "No bands"}</span>
        </div>
        <div key={current?.id} className="aq-eq-fields min-w-0 gap-2">
          {field("frequency", "Frequency", 20, 20000, 1, "Hz")}
          {field("gain", "Gain", -12, 12, 0.1, "dB")}
          {field("q", "Q", 0.1, 10, 0.01)}
        </div>
      </>}
    </div>
  );
}
