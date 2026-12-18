import type { CanvasTheme } from "./canvas-theme";
import { createEqResponse } from "./eq-response";
import type { SpectrumBins } from "../components/spectrum-analyzer";

export const clamp = (x: number, min: number, max: number) => Math.min(max, Math.max(min, x));
export const position = (hz: number) => Math.log10(hz / 20) / 3;
export const frequency = (ratio: number) => 20 * 1000 ** ratio;
export const inset = 22;
export const axis = 24;
export const range = 42;
export const top = (db: number) => (18 - db) / range;

export function drawEq(ctx: CanvasRenderingContext2D, theme: CanvasTheme, width: number, height: number,
  values: number[], full: boolean, handles: (HTMLDivElement | null)[], cutoff: HTMLDivElement | null, pre?: SpectrumBins, post?: SpectrumBins) {
  ctx.clearRect(0, 0, width, height);
  const left = full ? inset + axis : inset;
  const span = Math.max(1, width - left - inset);
  const travel = height - 2 * inset;
  const x = (hz: number) => left + position(hz) * span;
  const y = (db: number) => inset + top(db) * travel;
  const bands = [];
  for (let i = 1; i < values.length; i += 3) {
    const band = { frequency: frequency(values[i]!), gain: values[i+1]!, q: Math.exp(values[i+2]!) };
    const handle = handles[bands.length];
    if (handle) {
      handle.style.left = x(band.frequency) + "px";
      handle.style.top = y(band.gain) + "px";
    }
    bands.push(band);
  }
  // Compact gain-only hosts have no selector. Keep close targets reachable
  // and tether displaced caps to their true frequencies.
  if (!full) {
    const gap = Math.min(44, span / Math.max(1, bands.length - 1));
    let next = left;
    const ordered = bands.map((b,i) => ({ ...b, i })).sort((a,b) => a.frequency - b.frequency);
    ordered.forEach((b, rank) => {
      const anchor = x(b.frequency);
      const target = clamp(anchor, next, left + span - gap * (bands.length - rank - 1));
      next = target + gap;
      const handle = handles[b.i];
      if (handle && target !== anchor) {
        handle.style.left = target + "px";
        ctx.fillStyle = theme.color("outline");
        ctx.fillRect(anchor, y(b.gain), target - anchor, 1);
      }
    });
  }
  const response = createEqResponse(bands, values[0]);
  if (cutoff) {
    const hz = Math.max(20, values[0]!);
    cutoff.style.left = x(hz) + "px";
    cutoff.style.top = y(clamp(response(hz), -20, 18)) + "px";
  }
  ctx.save();
  ctx.beginPath();
  ctx.rect(left - 1, inset - 1, span + 2, travel + 2);
  ctx.clip();
  ctx.fillStyle = theme.color("on-surface-variant");
  ctx.globalAlpha = 0.09;
  for (const hz of [20, 100, 1000, 10000, 20000]) ctx.fillRect(Math.floor(x(hz)), inset, 1, travel);
  for (const db of [-12, 12]) ctx.fillRect(left, Math.floor(y(db)), span, 1);
  ctx.globalAlpha = 0.22;
  ctx.fillRect(left, Math.floor(y(0)), span, 1);

  function overlay(source: SpectrumBins | undefined, role: string) {
    if (!source) return;
    const bins = "getSnapshot" in source ? source.getSnapshot() : source;
    if (bins.length < 2) return;
    ctx.beginPath();
    ctx.moveTo(left, inset + travel);
    for (let i = 1; i < bins.length; i++) {
      const hz = i * 24000 / (bins.length - 1);
      ctx.lineTo(x(hz), inset + travel * clamp(-bins[i]! / 90, 0, 1));
      if (hz >= 20000) break;
    }
    ctx.lineTo(left + span, inset + travel);
    ctx.fillStyle = theme.color(role);
    ctx.globalAlpha = 0.18;
    ctx.fill();
  }
  overlay(pre, "on-surface-variant");
  overlay(post, "tertiary");

  // Include exact centers even when a narrow peak falls between columns.
  const centers = bands.map(b => b.frequency).sort((a,b) => a-b);
  ctx.beginPath();
  ctx.moveTo(left, y(response(20)));
  for (let i = 1; i <= Math.ceil(span); i++) {
    const hz = frequency(Math.min(1, i / span));
    while (centers.length && centers[0]! <= hz) {
      const center = centers.shift()!;
      ctx.lineTo(x(center), y(response(center)));
    }
    ctx.lineTo(x(hz), y(response(hz)));
  }
  ctx.strokeStyle = theme.color("primary");
  ctx.lineWidth = 2;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.globalAlpha = 1;
  ctx.stroke();
  ctx.lineTo(left + span, y(0));
  ctx.lineTo(left, y(0));
  ctx.fillStyle = ctx.strokeStyle;
  ctx.globalAlpha = 0.08;
  ctx.fill();
  ctx.restore();
}
