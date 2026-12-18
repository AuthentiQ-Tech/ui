import { useLayoutEffect, useRef, useState, type RefCallback } from "react";
import { axis, clamp, frequency, inset, position, range } from "../audio/eq-plot";
import type { EqBand } from "./eq-editor";

const gain = (n: number) => Math.round(clamp(n, -12, 12) * 10) / 10;
const quality = (n: number) => Math.round(clamp(n, 0.1, 10) * 100) / 100;
const hz = (n: number) => Math.round(clamp(n, 20, 20000));
const same = (a: EqBand, b: EqBand) => a.frequency === b.frequency && a.gain === b.gain && (a.q ?? 1) === (b.q ?? 1);

interface Gesture {
  start: EqBand;
  last: EqBand;
  pointer?: { id: number; x: number; y: number; log: number; db: number; q: number };
  timeout?: number;
}

export function EqHandle({ band, full, active, disabled, select, register, live, cancel, commit }: {
  band: EqBand;
  full: boolean;
  active: boolean;
  disabled: boolean;
  select: () => void;
  register: RefCallback<HTMLDivElement>;
  live: (value: EqBand) => void;
  cancel: (value: EqBand) => void;
  commit: (value: EqBand) => void;
}) {
  const node = useRef<HTMLDivElement>(null);
  const gesture = useRef<Gesture | null>(null);
  const [dragging, drag] = useState(false);
  function finish(restore = false) {
    const g = gesture.current;
    if (!g) return;
    gesture.current = null;
    window.clearTimeout(g.timeout);
    if (g.pointer && node.current?.hasPointerCapture(g.pointer.id)) node.current.releasePointerCapture(g.pointer.id);
    drag(false);
    if (restore || same(g.start, g.last)) {
      if (g.last !== g.start) {
        live(g.start);
        cancel(g.start);
      }
    } else commit(g.last);
  }
  function step(next: EqBand) {
    if (same(next, band)) return;
    live(next);
    commit(next);
  }
  useLayoutEffect(() => {
    const el = node.current!;
    if (disabled) finish(true);
    function wheel(event: WheelEvent) {
      if (disabled || !full || !event.deltaY || event.ctrlKey || gesture.current?.pointer) return;
      event.preventDefault();
      el.focus({ preventScroll: true });
      const g: Gesture = gesture.current ?? { start: band, last: band };
      const q = quality((g.last.q ?? 1) * (event.deltaY < 0 ? 1.1 : 1 / 1.1));
      if (q === (g.last.q ?? 1)) return;
      gesture.current = g;
      g.last = { ...g.last, q };
      window.clearTimeout(g.timeout);
      g.timeout = window.setTimeout(() => finish(), 250);
      live(g.last);
    }
    const blur = () => finish(!!gesture.current?.pointer);
    el.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("blur", blur);
    return () => {
      el.removeEventListener("wheel", wheel);
      window.removeEventListener("blur", blur);
    };
  });
  useLayoutEffect(() => () => window.clearTimeout(gesture.current?.timeout), []);

  return <div ref={el => { node.current = el; register(el); }} role="slider" tabIndex={disabled ? -1 : 0}
    aria-valuemin={-12} aria-valuemax={12} aria-orientation="vertical" aria-valuenow={band.gain}
    aria-valuetext={band.gain + " dB"} aria-disabled={disabled} aria-label={band.id}
    aria-description={band.frequency + " Hz" + (full ? ", Q " + (band.q ?? 1) + ". Left and right change frequency. Page up and down change Q." : "")}
    data-cap="" data-dragging={dragging || undefined} data-selected={active || undefined}
    data-disabled={disabled || undefined} data-parametric={full || undefined}
    className="aq-eq-band aq-plot-handle absolute grid size-11 -ml-5.5 -mt-5.5 touch-none select-none place-items-center rounded-full"
    onFocus={() => { if (!disabled) select(); }}
    onBlur={() => finish(!!gesture.current?.pointer)}
    onPointerDown={e => {
      if (disabled || e.button !== 0 || !e.isPrimary || gesture.current?.pointer) return;
      e.preventDefault();
      finish();
      e.currentTarget.focus({ preventScroll: true });
      if (!full && e.altKey) return step({ ...band, gain: 0 });
      e.currentTarget.setPointerCapture(e.pointerId);
      gesture.current = { start: band, last: band, pointer: { id: e.pointerId, x: e.clientX, y: e.clientY,
        log: position(band.frequency), db: band.gain, q: band.q ?? 1 } };
      drag(true);
    }}
    onPointerMove={e => {
      const g = gesture.current;
      const p = g?.pointer;
      if (!g || !p || p.id !== e.pointerId || disabled) return;
      const box = e.currentTarget.parentElement!.getBoundingClientRect();
      const speed = e.shiftKey ? 0.1 : 1;
      const dx = (e.clientX - p.x) * speed;
      const dy = (p.y - e.clientY) * speed;
      p.x = e.clientX;
      p.y = e.clientY;
      if (full && e.altKey) p.q = clamp(p.q * 2 ** (dy / 80), 0.1, 10);
      else {
        if (full) p.log = clamp(p.log + dx / Math.max(1, box.width - inset * 2 - axis), 0, 1);
        p.db = clamp(p.db + dy * range / (box.height - inset * 2), -12, 12);
      }
      const next = { ...band, gain: gain(p.db), ...(full && { frequency: hz(frequency(p.log)), q: quality(p.q) }) };
      if (same(next, g.last)) return;
      g.last = next;
      live(next);
    }}
    onPointerUp={e => { if (gesture.current?.pointer?.id === e.pointerId) finish(); }}
    onPointerCancel={() => finish(true)}
    onLostPointerCapture={() => { if (gesture.current?.pointer) finish(true); }}
    onDoubleClick={() => { if (!disabled) step({ ...band, gain: 0 }); }}
    onKeyDown={e => {
      if (disabled) return;
      if (e.key === "Escape") {
        if (gesture.current) { e.preventDefault(); e.stopPropagation(); finish(true); }
        return;
      }
      if (gesture.current?.pointer) return;
      const next = { ...band };
      const direction = ["ArrowUp", "ArrowRight", "PageUp"].includes(e.key) ? 1 : -1;
      if (e.key === "Home" || e.key === "End") next.gain = e.key === "Home" ? -12 : 12;
      else if (full && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
        next.frequency = hz(band.frequency + direction * (e.shiftKey ? 1 : Math.max(1, Math.round(band.frequency * 0.05))));
      } else if (full && (e.key === "PageUp" || e.key === "PageDown")) {
        next.q = quality((band.q ?? 1) + direction * (e.shiftKey ? 0.01 : 0.1));
      } else if (e.key === "PageUp" || e.key === "PageDown") next.gain = gain(band.gain + direction);
      else if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        next.gain = gain(band.gain + direction * (e.shiftKey ? 0.1 : 1));
      } else return;
      e.preventDefault();
      finish();
      step(next);
    }}>
    <span className="size-5 rounded-full" />
  </div>;
}
