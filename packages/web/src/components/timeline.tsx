import type { HTMLAttributes } from "react";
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

export interface TimelineProps extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "onSelect"> {
  /** Names the timeline. */
  label: string;
  clips: readonly TimelineClip[];
  /** Playhead position, from 0 to 1. */
  playhead?: number;
  onSelect?: (id: string) => void;
}

/** Lanes of clips with a playhead. Each clip is a button. */
export function Timeline({ label, clips, playhead = 0, onSelect, className, ...props }: TimelineProps) {
  const lanes = [...new Set(clips.map((clip) => clip.lane))];
  return (
    <div role="group" aria-label={label} className={cn("relative h-40 w-full max-w-xl overflow-hidden rounded-medium bg-surface-container", className)} {...props}>
      {lanes.map((lane) => (
        <div key={lane} className="text-label-small text-on-surface-variant px-2 pt-2">{lane}</div>
      ))}
      {clips.map((clip) => {
        const laneIndex = lanes.indexOf(clip.lane);
        return (
          <button
            key={clip.id}
            type="button"
            onClick={() => onSelect?.(clip.id)}
            className="state-layer focus-ring absolute flex h-8 items-center overflow-hidden rounded-small bg-primary-container px-2 text-label-medium text-on-primary-container"
            style={{ left: `${clip.start * 100}%`, width: `${Math.max(0, clip.end - clip.start) * 100}%`, top: `${laneIndex * 48 + 28}px` }}
          >
            {clip.label}
          </button>
        );
      })}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-1 bg-primary" style={{ left: `${playhead * 100}%` }} />
    </div>
  );
}
