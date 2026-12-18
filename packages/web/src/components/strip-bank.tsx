import { ScrollView } from "./scroll-view";
import { type Ref, useImperativeHandle, useLayoutEffect, useEffect, useRef } from "react";
import { createCanvasTheme, observeCanvasSize, sizeCanvas } from "../audio/canvas-theme";
import { readSignal, type LevelSource } from "../audio/read-signal";
import { cn } from "../lib/cn";
import { ChannelStrip } from "./channel-strip";
import { paintLevelMeter } from "./level-meter";

/**
 * A row of channel strips. One canvas paints every meter.
 * Arrow keys on a channel name move to the next channel.
 */

export interface StripChannel {
  id: string;
  name: string;
  level: LevelSource;
  fader: number;
  pan: number;
  mute: boolean;
  solo: boolean;
}

export interface StripGroup {
  id: string;
  label: string;
  channels: StripChannel[];
}

export interface StripBankHandle {
  /** Reveal one strip without selecting it or moving focus. */
  reveal: (id: string) => void;
}

function revealChannel(node: HTMLElement | null, target?: Element | null) {
  const strip = target?.closest("[data-channel]");
  if (!node || !strip || !node.contains(strip)) return;
  const bounds = node.getBoundingClientRect();
  const box = strip.getBoundingClientRect();
  if (box.left < bounds.left) node.scrollLeft += box.left - bounds.left;
  else if (box.right > bounds.right) node.scrollLeft += box.right - bounds.right;
}

export interface StripBankProps {
  ref?: Ref<StripBankHandle>;
  /** Active inspector channel. Moving focus alone leaves selection unchanged. */
  selectedId?: string;
  label: string;
  groups: StripGroup[];
  trim?: boolean;
  onSelect?: (id: string) => void;
  size?: "default" | "touch";
  onFaderLive: (id: string, value: number) => void;
  onFaderCommit: (id: string, value: number) => void;
  onPanLive: (id: string, value: number) => void;
  onPanCommit: (id: string, value: number) => void;
  onMuteChange: (id: string, value: boolean) => void;
  onSoloChange: (id: string, value: boolean) => void;
  /** Paint time for the shared meter canvas, in milliseconds. */
  onFrame?: (ms: number) => void;
  className?: string;
}

export function StripBank({
  ref,
  selectedId,
  label,
  groups,
  trim = false,
  onSelect,
  size = "default",
  onFaderLive,
  onFaderCommit,
  onPanLive,
  onPanCommit,
  onMuteChange,
  onSoloChange,
  onFrame,
  className,
}: StripBankProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const slots = useRef(new Map<string, HTMLDivElement>());
  const names = useRef(new Map<string, HTMLButtonElement>());
  const groupsRef = useRef(groups);
  groupsRef.current = groups;
  const onFrameRef = useRef(onFrame);
  onFrameRef.current = onFrame;
  const order = groups.flatMap((group) => group.channels.map((channel) => channel.id));
  const orderKey = JSON.stringify(order);
  const clips = useRef(new Set<string>());
  const sources = useRef(new Map<string, LevelSource>());

  // Sample peaks at publication time, including pulses between canvas frames.
  useEffect(() => {
    const stops: (() => void)[] = [];
    const next = new Map<string, LevelSource>();
    for (const { channels } of groups) {
      for (const { id, level } of channels) {
        const sample = () => {
          const db = readSignal(level);
          if (Number.isFinite(db) && db >= 0) clips.current.add(id);
        };
        if (!Object.is(sources.current.get(id), level)) sample();
        if (typeof level !== "number") stops.push(level.subscribe(sample));
        next.set(id, level);
      }
    }
    for (const id of clips.current) if (!next.has(id)) clips.current.delete(id);
    sources.current = next;
    return () => stops.forEach(stop => stop());
  }, [groups]);

  const viewport = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => ({
    reveal: id => revealChannel(viewport.current, names.current.get(id)),
  }), []);
  useLayoutEffect(() => {
    const node = viewport.current;
    if (!node) return;
    const reveal = () => revealChannel(node, document.activeElement);
    node.addEventListener("focusin", reveal);
    const observer = new ResizeObserver(reveal);
    observer.observe(node);
    reveal();
    return () => {
      observer.disconnect();
      node.removeEventListener("focusin", reveal);
    };
  }, [size, orderKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const root = rootRef.current;
    if (!canvas || !root) return;
    const theme = createCanvasTheme(canvas);
    let frame = 0;
    let alive = true;
    const draw = () => {
      const box = root.getBoundingClientRect();
      const context = sizeCanvas(canvas, box.width, box.height);
      if (!context || box.width === 0 || box.height === 0) return;
      context.clearRect(0, 0, box.width, box.height);
      const colors = {
        track: theme.color("surface-container-highest"),
        success: theme.color("success"),
        warning: theme.color("warning"),
        error: theme.color("error"),
        tertiary: theme.color("tertiary"),
        scale: theme.color("on-surface-variant"),
      };
      for (const group of groupsRef.current) {
        for (const channel of group.channels) {
          const slot = slots.current.get(channel.id);
          if (!slot) continue;
          const rect = slot.getBoundingClientRect();
          const level = readSignal(channel.level);
          const clip = clips.current.has(channel.id);
          const value = Number((Number.isFinite(level) ? Math.max(-60, Math.min(0, level)) : -60).toFixed(1));
          const text = (Number.isFinite(level) ? value + " dBFS" : "No signal") + (clip ? ", clip latched" : "");
          context.save();
          context.translate(rect.left - box.left, rect.top - box.top);
          paintLevelMeter(context, rect.width, rect.height, {
            levels: [level],
            peak: level,
            reduction: 0,
            orientation: "vertical",
            mode: "rms",
            scale: false,
            clip,
            lanes: [{ clip, held: -60 }],
            clear: false,
            colors,
          });
          context.restore();
          if (slot.getAttribute("aria-valuetext") !== text) {
            slot.setAttribute("aria-valuenow", String(value));
            slot.setAttribute("aria-valuetext", text);
          }
        }
      }
    };
    const tick = () => {
      if (!alive) return;
      const started = performance.now();
      try {
        draw();
      } finally {
        onFrameRef.current?.(performance.now() - started);
        if (alive) frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    const stop = observeCanvasSize(root, () => draw());
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      theme.destroy();
      stop();
    };
  }, [orderKey]);

  function move(id: string, key: "ArrowLeft" | "ArrowRight") {
    const index = order.indexOf(id);
    const rtl = rootRef.current && getComputedStyle(rootRef.current).direction === "rtl";
    const next = order[index + ((key === "ArrowRight") !== rtl ? 1 : -1)];
    if (next) names.current.get(next)?.focus();
  }

  return (
    <ScrollView ref={viewport} axis="horizontal" role="group" aria-label={label} contentClassName="pb-6" className={cn("max-w-full", className)}>
      <div ref={rootRef} className="relative w-max">
        <div className="flex items-start gap-3">
          {groups.map((group) => (
            <div key={group.id} role="group" aria-label={group.label} className="flex flex-col gap-2">
              <span title={group.label} className="w-0 min-w-full h-5 truncate text-label-medium text-on-surface-variant">{group.label}</span>
              <div className="flex items-start gap-2">
              {group.channels.map((channel) => (
                <div key={channel.id} data-channel="" className="relative">
                  <ChannelStrip
                    name={channel.name.trim() || channel.id}
                    selected={selectedId === channel.id}
                    trim={trim}
                    onSelect={() => { clips.current.delete(channel.id); onSelect?.(channel.id); }}
                    level={channel.level}
                    fader={channel.fader}
                    pan={channel.pan}
                    mute={channel.mute}
                    solo={channel.solo}
                    size={size}
                    meter={false}
                    meterRef={(node) => {
                      if (node) slots.current.set(channel.id, node);
                      else slots.current.delete(channel.id);
                    }}
                    onFaderLive={(value) => onFaderLive(channel.id, value)}
                    onFaderCommit={(value) => onFaderCommit(channel.id, value)}
                    onPanLive={(value) => onPanLive(channel.id, value)}
                    onPanCommit={(value) => onPanCommit(channel.id, value)}
                    onMuteChange={(value) => onMuteChange(channel.id, value)}
                    onSoloChange={(value) => onSoloChange(channel.id, value)}
                    nameRef={(node) => {
                      if (node) names.current.set(channel.id, node);
                      else names.current.delete(channel.id);
                    }}
                    onNameKeyDown={(key) => move(channel.id, key)}
                  />
                </div>
              ))}
              </div>
            </div>
          ))}
        </div>
        <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
      </div>
    </ScrollView>
  );
}
