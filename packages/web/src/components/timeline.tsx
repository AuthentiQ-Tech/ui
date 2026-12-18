import { TimelineRuler, type TimelineFile } from "./timeline-ruler";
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
  /** Optional file ruler for frame seeks and loop editing. */
  file?: TimelineFile;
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
export function Timeline({ label, clips, file, playhead = 0, selectedId, disabled, onSelect, className, ...props }: TimelineProps) {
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
        {file && Number.isSafeInteger(file.length) && file.length > 0 && Number.isFinite(file.sampleRate) && file.sampleRate > 0 &&
          <TimelineRuler key={JSON.stringify([file.id,file.length,file.sampleRate])} file={file} playhead={playhead} locked={!!disabled}/>}
        {lanes.map(lane => (
          <div key={lane} role="group" aria-label={lane} className="grid min-w-0 gap-2 compact:gap-1">
            <span className="wrap-anywhere text-label-medium text-on-surface-variant">{lane}</span>
            {clips.filter(clip => clip.lane === lane).map(clip => {
              const start = fraction(clip.start);
              const extent = fraction(clip.end) - start;
              // Center a minimum-size dot on short positive intervals. Keep
              // the full cap inside the track even on the first or last frame.
              const width = "max(0.5rem, " + extent * 100 + "%)";
              const center = (start + extent / 2) * 100 + "%";
              return (
                <Cue key={clip.id} id={clip.id} label={clip.label} selectedId={selectedId}
                  disabled={disabled} onSelect={onSelect} track={
                    <span aria-hidden="true" dir="ltr" className="relative my-1 block h-2 rounded-full bg-surface-container-highest">
                      {extent > 0 && <span data-part="interval" className="absolute inset-y-0 rounded-full bg-primary"
                        style={{width, left: "clamp(0%, calc(" + center + " - " + width + " / 2), calc(100% - " + width + "))"}}/>}
                      <span data-signal={typeof playhead !== "number" || undefined} className="aq-cue-head absolute -inset-y-1 w-1 rounded-full bg-on-surface ring-1 ring-surface-container"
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
