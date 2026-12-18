import { useLayoutEffect, useRef } from "react";
import { readSignal, type LevelSource } from "../audio/read-signal";
import { Cue } from "./cue";
import type { ComponentPropsWithRef } from "react";
import { cn } from "../lib/cn";

export interface TimelineClip {
  id: string;
  lane: string;
  label: string;
  /** Start, from 0 to 1. */
  start: number;
  /** End, from 0 to 1. */
  end: number;
}

export interface TimelineProps extends Omit<ComponentPropsWithRef<"div">, "children" | "onSelect"> {
  /** Names the timeline. */
  label: string;
  clips: readonly TimelineClip[];
  /** Playhead position, from 0 to 1. */
  playhead?: LevelSource;
  selectedId?: string | undefined;
  disabled?: boolean;
  onSelect?: (id: string) => void;
}

function fraction(value: number) {
  return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0;
}

/** One full target per clip, including short or overlapping intervals. */
export function Timeline({ label, clips, playhead = 0, selectedId, disabled, onSelect, className, ...props }: TimelineProps) {
  const tracks = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    let frame = 0;
    function paint() {
      frame = 0;
      tracks.current?.style.setProperty("--cue-position", fraction(readSignal(playhead)).toString());
    }
    paint();
    if (typeof playhead === "number") return;
    const unsubscribe = playhead.subscribe(() => {
      if (!frame) frame = requestAnimationFrame(paint);
    });
    return () => { unsubscribe(); cancelAnimationFrame(frame); };
  }, [playhead]);

  const lanes = [...new Set(clips.map(clip => clip.lane))];
  return (
    <div role="group" aria-label={label} className={cn("w-full min-w-0 max-w-xl", className)} {...props}>
      <div ref={tracks} className="grid gap-4 compact:gap-3">
        {lanes.map(lane => (
          <div key={lane} role="group" aria-label={lane} className="grid min-w-0 gap-2 compact:gap-1">
            <span className="wrap-anywhere text-label-medium text-on-surface-variant">{lane}</span>
            {clips.filter(clip => clip.lane === lane).map(clip => {
              const start = fraction(clip.start);
              return (
                <Cue key={clip.id} id={clip.id} label={clip.label} selectedId={selectedId}
                  disabled={disabled} onSelect={onSelect} track={
                    <span aria-hidden="true" dir="ltr" className="relative my-1 block h-2 rounded-full bg-surface-container-highest">
                      <span className="absolute inset-y-0 rounded-full bg-primary"
                        style={{left: start * 100 + "%", width: Math.max(0, fraction(clip.end) - start) * 100 + "%"}}/>
                      <span className="absolute -inset-y-1 w-1 rounded-full bg-on-surface ring-2 ring-surface-container"
                        style={{left: "calc((100% - 0.25rem) * var(--cue-position))"}}/>
                    </span>
                  }/>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
