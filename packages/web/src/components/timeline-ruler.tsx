import { dragLoop, moveLoop, type LoopDrag } from "../audio/loop-drag";
import { PeakEnvelope } from "../audio/peak-envelope";
import { NumberField } from "./number-field";
import { Button } from "./button";
import { cn } from "../lib/cn";
import { useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { watchFrame } from "../audio/frame";
import { readSignal, type LevelSource } from "../audio/read-signal";

export interface TimelineFile {
  /** Stable source identity. Changing it discards the previous view and draft. */
  id: string;
  length: number;
  sampleRate: number;
  /** Signed normalized peaks, equally spaced across the whole file. */
  peaks?: readonly number[];
  loop?: readonly [number, number] | null;
  onSeek: (frame: number) => void;
  onLoopChange?: (loop: readonly [number, number] | null) => void;
}

function clamp(x: number, max: number) {
  return Number.isFinite(x) ? Math.max(0, Math.min(x, max)) : 0;
}

function clock(frame: number, rate: number, decimals = 1) {
  const scale = 10 ** decimals;
  const units = Math.round(frame * scale / rate);
  const seconds = Math.floor(units / scale);
  return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0") +
    "." + String(units % scale).padStart(decimals, "0");
}

export function TimelineRuler({ file, playhead, locked }: {
  file: TimelineFile; playhead: LevelSource; locked: boolean;
}) {
  const { length, sampleRate, peaks, loop, onSeek, onLoopChange } = file;
  const [view, setView] = useState({start:0, span:length});
  const {start, span} = view;
  const root = useRef<HTMLDivElement>(null);
  const readout = useRef<HTMLSpanElement>(null);
  const scale = useRef<HTMLSpanElement>(null);
  const cursor = useRef<HTMLSpanElement>(null);
  const drag = useRef<LoopDrag | null>(null);
  const [width, measure] = useState(0);
  const waveform = peaks !== undefined;
  const editable = waveform && !!onLoopChange && !locked;
  useLayoutEffect(() => {
    if (!waveform || !window.ResizeObserver) return;
    const observer = new ResizeObserver(([box]) => {
      if (box) measure(box.contentRect.width);
    });
    observer.observe(scale.current!);
    return () => observer.disconnect();
  }, [waveform]);
  const [draft, preview] = useState<readonly [number, number] | null>(null);
  const [invalid, warn] = useState(false);
  const range = draft ?? loop;
  const position = (frame:number) => clamp((frame - start) / span, 1);
  const left = range ? position(range[0]) : 0;
  const right = range ? position(range[1]) : 0;

  const short = (right - left) * width < 64;

  function edit(edge: 0 | 1, seconds: number | null) {
    if (seconds === null || locked || !onLoopChange) return;
    const next: [number, number] = loop ? [...loop] : [0, length];
    next[edge] = Math.round(seconds * sampleRate);
    const rejected = next[0] < 0 || next[0] >= next[1] || next[1] > length;
    warn(rejected);
    if (rejected || next[edge] === loop?.[edge]) return;
    onLoopChange(next);
  }

  function cancel() {
    const current = drag.current;
    drag.current = null;
    if (current && root.current?.hasPointerCapture(current.id)) root.current.releasePointerCapture(current.id);
    preview(null);
  }

  useLayoutEffect(() => {
    if (locked || !onLoopChange) warn(false);
    const d = drag.current;
    if (locked || (d && (d.editable !== !!onLoopChange || d.width !== width ||
        d.original?.[0] !== loop?.[0] || d.original?.[1] !== loop?.[1]))) cancel();
  }, [locked, onLoopChange, loop, width]);

  useLayoutEffect(() => {
    window.addEventListener("blur", cancel);
    return () => window.removeEventListener("blur", cancel);
  }, []);

  useLayoutEffect(() => {
    function paint(value:number) {
      const frame = Math.round(clamp(value, 1) * length);
      if (readout.current) readout.current.textContent = clock(frame, sampleRate);
      const x = (frame - start) / span;
      root.current?.setAttribute("aria-valuenow", String(frame));
      root.current?.setAttribute("aria-valuetext", clock(frame, sampleRate) + " · " + frame + " frames");
      if (cursor.current) {
        cursor.current.hidden = x < 0 || x > 1;
        cursor.current.style.left = clamp(x, 1) * 100 + "%";
      }
    }
    if (typeof playhead !== "number") return watchFrame(playhead, paint);
    paint(playhead);
  }, [playhead, length, sampleRate, start, span]);

  function zoom(factor:number, ratio:number) {
    setView(v => {
      const next = Math.min(length, Math.max(sampleRate, v.span * factor));
      return {start:clamp(v.start + ratio * (v.span - next), length - next), span:next};
    });
  }

  function pan(delta:number) {
    setView(v => ({...v, start:clamp(v.start + delta * v.span, length - v.span)}));
  }

  useLayoutEffect(() => {
    const node = root.current!;
    function wheel(event:WheelEvent) {
      if (locked || drag.current || document.activeElement !== node || event.ctrlKey || event.metaKey || !event.deltaY) return;
      event.preventDefault();
      const rect = scale.current!.getBoundingClientRect();
      if (event.shiftKey) pan(event.deltaY / rect.width);
      else zoom(event.deltaY > 0 ? 1.15 : 1 / 1.15, clamp((event.clientX - rect.left) / rect.width, 1));
    }
    node.addEventListener("wheel", wheel, {passive:false});
    return () => node.removeEventListener("wheel", wheel);
  }, [locked, length, sampleRate]);

  function at(event:PointerEvent<HTMLDivElement>, relative = false) {
    const rect = scale.current!.getBoundingClientRect();
    const ratio = (event.clientX - rect.left) / (rect.width || 1);
    return Math.round(start + span * (relative ? ratio : clamp(ratio, 1)));
  }

  return <div className="grid min-w-0 gap-2 text-label-medium tabular-nums text-on-surface-variant" dir="ltr">
    <div className="flex justify-between gap-2"><span>{clock(start,sampleRate)}</span><span ref={readout} className="text-on-surface font-medium"/><span>{clock(start+span,sampleRate)}</span></div>
    <div role="slider" aria-label="File position" aria-valuemin={0} aria-valuemax={length}
      aria-disabled={locked || undefined} tabIndex={locked ? -1 : 0} ref={root}
      data-dragging={draft ? "" : undefined} data-disabled={locked || undefined}
      className={cn(waveform ? "h-20 overflow-hidden" : "h-12", "focus-ring state-layer relative touch-pan-y select-none rounded-medium bg-surface-container-high text-primary cursor-crosshair data-disabled:cursor-default data-disabled:text-on-surface-variant")}
      aria-keyshortcuts={editable ? ", ." : undefined}
      onBlur={cancel}
      onPointerCancel={event => { if (event.pointerId === drag.current?.id) cancel(); }}
      onLostPointerCapture={event => { if (event.pointerId === drag.current?.id) cancel(); }}
      onPointerDown={event => {
        if (locked || drag.current || !event.isPrimary || event.button !== 0) return;
        warn(false);
        event.currentTarget.focus({preventScroll:true});
        event.currentTarget.setPointerCapture(event.pointerId);
        const target = event.target instanceof Element ? event.target.closest("[data-loop-part]") : null;
        const part = target?.getAttribute("data-loop-part");
        const mode = editable && loop && (part === "move" || part === "start" || part === "end") ? part : "draw";
        drag.current = {id:event.pointerId, x:event.clientX, anchor:at(event, mode !== "draw"),
          mode, width, original:loop ?? null, editable:!!onLoopChange, moved:false};
      }}
      onPointerMove={event => {
        const d = drag.current;
        if (!d || d.id !== event.pointerId || !onLoopChange || locked) return;
        if (Math.abs(d.x - event.clientX) > 4) d.moved = true;
        if (d.moved) preview(dragLoop(d, at(event, d.mode !== "draw"), length));
      }}
      onPointerUp={event => {
        const d = drag.current;
        if (!d || d.id !== event.pointerId) return;
        const frame = at(event);
        cancel();
        if (locked) return;
        if (onLoopChange && (d.moved || Math.abs(d.x - event.clientX) > 4)) {
          const next = dragLoop(d, at(event, d.mode !== "draw"), length);
          if (next[0] !== next[1] && (next[0] !== loop?.[0] || next[1] !== loop?.[1])) onLoopChange(next);
        } else onSeek(frame);
      }}
      onKeyDown={event => {
        if (locked || event.ctrlKey || event.metaKey || event.altKey) return;
        if (drag.current) {
          if (event.key === "Escape") { event.preventDefault(); cancel(); }
          return;
        }
        const frame = Math.round(clamp(readSignal(playhead),1)*length);
        const step = Math.max(1,Math.round(sampleRate));
        const key = event.key;
        if (key === "+" || key === "=" || key === "-") zoom(key === "-" ? 1.15 : 1/1.15,position(frame));
        else if (key === "PageDown" || key === "PageUp") pan(key === "PageDown" ? 0.5 : -0.5);
        else if ((key === "," || key === ".") && editable && loop) {
          const delta = Math.max(1, Math.round(sampleRate / 100)) * (key === "," ? -1 : 1);
          const next = moveLoop(loop, delta, length);
          if (next[0] !== loop[0]) onLoopChange(next);
        }
        else if (key === "Delete" && onLoopChange) onLoopChange(null);
        else {
          const next = key === "Home" ? 0 : key === "End" ? length :
            key === "ArrowLeft" || key === "ArrowDown" ? Math.max(0,frame-step) :
            key === "ArrowRight" || key === "ArrowUp" ? Math.min(length,frame+step) : null;
          if (next === null) return;
          if (event.shiftKey && onLoopChange) {
            if (next !== frame) onLoopChange([Math.min(frame,next),Math.max(frame,next)]);
          } else onSeek(next);
          if (next < start || next > start+span) setView({start:clamp(next-span/2,length-span), span});
        }
        event.preventDefault();
      }}>
      <span ref={scale} aria-hidden="true" className="aq-file-scale absolute inset-x-1 inset-y-0 flex items-center justify-between">
        {peaks?.length ? <PeakEnvelope peaks={peaks} from={start/length} span={span/length}/> :
          Array.from({length:21},(_,i) => <span key={i} className={i%5 ? "h-2 w-px bg-current/40" : "h-5 w-px bg-current"}/>)}
        {right > left && <span data-loop-part={editable ? "move" : undefined}
          className={cn("absolute bg-primary/20", waveform ? "inset-y-1" : "h-9",
            editable ? "cursor-grab active:cursor-grabbing" : "rounded-small border-x-2 border-primary")}
          style={{left:left*100+"%",width:(right-left)*100+"%"}}/>}
        <span ref={cursor} className={cn(waveform ? "inset-y-1" : "h-10", "pointer-events-none absolute w-1 -translate-x-1/2 rounded-full bg-on-surface ring-2 ring-surface-container-high")}/>
        {editable && range && right > left && <>
          {short && <span data-loop-part="move" className="absolute inset-y-0 w-8 cursor-grab -translate-x-1/2 active:cursor-grabbing"
            style={{left:"clamp(1rem, " + (left+right)*50 + "%, 100% - 1rem)"}}/>}
          {([0,1] as const).map(edge => {
            const value = range[edge];
            if (value < start || value > start + span) return null;
            const x = position(value)*100 + "%";
            return <span key={edge} className="pointer-events-none absolute inset-y-1 w-0.5 -translate-x-1/2 bg-primary"
              style={{left:x}}/>;
          })}
          {([0,1] as const).map(edge => {
            const value = range[edge];
            if (value < start || value > start + span) return null;
            const x = position(value)*100 + "%";
            return <span key={edge} data-loop-part={edge ? "end" : "start"}
              className={cn("group absolute flex w-8 -translate-x-1/2 cursor-ew-resize items-center justify-center",
                short ? edge ? "bottom-0 h-7" : "top-0 h-7" : "inset-y-0")}
              style={{left:"clamp(0.5rem, " + x + ", 100% - 0.5rem)"}}>
              <span className={cn("flex w-4 items-center justify-center rounded-full bg-primary text-on-primary ring-2 ring-surface-container-high group-hover:bg-on-surface group-hover:text-surface",
                short ? "h-6" : "h-10")}>
                <span className="h-3 w-1 rounded-full bg-current"/>
              </span>
            </span>;
          })}
        </>}
      </span>
    </div>
    {/* Blur can happen between press and release on the next action. Keep its hit target still. */}
    <span className="min-h-4">{invalid && !locked ?
      <span role="alert" className="text-error">Invalid time. Value restored.</span> :
      locked ? "File locked" : range ? "Loop " + clock(range[0],sampleRate,waveform ? 3 : 1) + " – " + clock(range[1],sampleRate,waveform ? 3 : 1) : "No loop"}</span>
    {peaks && <>
      {onLoopChange && <span className="text-body-small">Drag the selection to move it, either handle to resize, or outside to select again.</span>}
      {!peaks.length && <span role="status">Peaks unavailable. Use the time ruler.</span>}
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="tonal" disabled={locked || span <= sampleRate}
          onClick={()=>zoom(0.5,position(readSignal(playhead)*length))}>Zoom in</Button>
        <Button type="button" variant="tonal" disabled={locked || span >= length}
          onClick={()=>zoom(2,position(readSignal(playhead)*length))}>Zoom out</Button>
        <Button type="button" variant="text" disabled={locked || start <= 0} onClick={()=>pan(-0.5)}>Earlier</Button>
        <Button type="button" variant="text" disabled={locked || start+span >= length} onClick={()=>pan(0.5)}>Later</Button>
      </div>
      {onLoopChange && <div className="grid gap-3 pt-2" style={{gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,9rem),1fr))"}}>
        {([0,1] as const).map(edge => <NumberField key={edge + "-" + locked}
          label={edge ? "Loop end" : "Loop start"} unit="s" disabled={locked}
          value={Number(((range?.[edge] ?? (edge ? length : 0))/sampleRate).toFixed(6))}
          onInput={()=>warn(false)} step={0.01} snapOnCommit={false} onCommit={value=>edit(edge,value)}/>)}
      </div>}
    </>}
  </div>;
}
