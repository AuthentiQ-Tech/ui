import { useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { watchFrame } from "../audio/frame";
import { readSignal, type LevelSource } from "../audio/read-signal";

export interface TimelineFile {
  /** Stable source identity. Changing it discards the previous view and draft. */
  id: string;
  length: number;
  sampleRate: number;
  loop?: readonly [number, number] | null;
  onSeek: (frame: number) => void;
  onLoopChange?: (loop: readonly [number, number] | null) => void;
}

function clamp(x: number, max: number) {
  return Number.isFinite(x) ? Math.max(0, Math.min(x, max)) : 0;
}

function clock(frame: number, rate: number) {
  const tenths = Math.round(frame * 10 / rate);
  return Math.floor(tenths / 600) + ":" + String(Math.floor(tenths / 10) % 60).padStart(2, "0") + "." + tenths % 10;
}

export function TimelineRuler({ file, playhead, locked }: {
  file: TimelineFile; playhead: LevelSource; locked: boolean;
}) {
  const { length, sampleRate, loop, onSeek, onLoopChange } = file;
  const [view, setView] = useState({start:0, span:length});
  const {start, span} = view;
  const root = useRef<HTMLDivElement>(null);
  const readout = useRef<HTMLSpanElement>(null);
  const scale = useRef<HTMLSpanElement>(null);
  const cursor = useRef<HTMLSpanElement>(null);
  const drag = useRef<{id:number; x:number; anchor:number; moved:boolean} | null>(null);
  const [draft, preview] = useState<readonly [number, number] | null>(null);
  const range = draft ?? loop;
  const position = (frame:number) => clamp((frame - start) / span, 1);
  const left = range ? position(range[0]) : 0;
  const right = range ? position(range[1]) : 0;

  function cancel() {
    const current = drag.current;
    drag.current = null;
    if (current && root.current?.hasPointerCapture(current.id)) root.current.releasePointerCapture(current.id);
    preview(null);
  }

  useLayoutEffect(() => {
    if (locked || (!onLoopChange && drag.current?.moved)) cancel();
  }, [locked, onLoopChange]);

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

  function at(event:PointerEvent<HTMLDivElement>) {
    const rect = scale.current!.getBoundingClientRect();
    return Math.round(start + span * clamp((event.clientX - rect.left) / rect.width, 1));
  }

  return <div className="grid min-w-0 gap-2 text-label-medium tabular-nums text-on-surface-variant" dir="ltr">
    <div className="flex justify-between gap-2"><span>{clock(start,sampleRate)}</span><span ref={readout} className="text-on-surface font-medium"/><span>{clock(start+span,sampleRate)}</span></div>
    <div role="slider" aria-label="File position" aria-valuemin={0} aria-valuemax={length}
      aria-disabled={locked || undefined} tabIndex={locked ? -1 : 0} ref={root}
      data-dragging={draft ? "" : undefined} data-disabled={locked || undefined}
      className="focus-ring state-layer relative h-12 touch-pan-y select-none rounded-medium bg-surface-container-high text-primary cursor-crosshair data-disabled:cursor-default data-disabled:text-on-surface-variant"
      onBlur={cancel} onPointerCancel={cancel} onLostPointerCapture={cancel}
      onPointerDown={event => {
        if (locked || drag.current || !event.isPrimary || event.button !== 0) return;
        event.currentTarget.focus({preventScroll:true});
        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = {id:event.pointerId,x:event.clientX,anchor:at(event),moved:false};
      }}
      onPointerMove={event => {
        const d = drag.current;
        if (!d || d.id !== event.pointerId || !onLoopChange || locked) return;
        if (Math.abs(d.x - event.clientX) > 4) d.moved = true;
        const frame = at(event);
        if (d.moved) preview([Math.min(d.anchor,frame),Math.max(d.anchor,frame)]);
      }}
      onPointerUp={event => {
        const d = drag.current;
        if (!d || d.id !== event.pointerId) return;
        const frame = at(event);
        cancel();
        if (locked) return;
        if (onLoopChange && (d.moved || Math.abs(d.x - event.clientX) > 4)) {
          if (frame !== d.anchor) onLoopChange([Math.min(d.anchor,frame),Math.max(d.anchor,frame)]);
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
      <span ref={scale} aria-hidden="true" className="absolute inset-x-1 inset-y-0 flex items-center justify-between">
        {Array.from({length:21},(_,i) => <span key={i} className={i%5 ? "h-2 w-px bg-current/40" : "h-5 w-px bg-current"}/>)}
        {right > left && <span className="absolute h-9 rounded-small bg-primary/20 border-x-2 border-primary"
          style={{left:left*100+"%",width:(right-left)*100+"%"}}/>}
        <span ref={cursor} className="absolute h-10 w-1 -translate-x-1/2 rounded-full bg-on-surface ring-2 ring-surface-container-high"/>
      </span>
    </div>
    <span className="min-h-4">{locked ? "File locked" : range ? "Loop " + clock(range[0],sampleRate) + " – " + clock(range[1],sampleRate) : "No loop"}</span>
  </div>;
}
