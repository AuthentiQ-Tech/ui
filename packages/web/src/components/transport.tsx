import { CommandIconButton, IconButton } from "./icon-button";
import { LoopIcon, PlayPauseMorph, SeekBackIcon, SeekForwardIcon, SkipStartIcon, StopIcon } from "@authentiq-tech/icons";
import type { ComponentPropsWithRef } from "react";
import { cn } from "../lib/cn";

export interface TransportProps extends Omit<ComponentPropsWithRef<"div">, "children"> {
  /** Names the transport. */
  label: string;
  disabled?: boolean;
  playing?: boolean;
  looping?: boolean;
  onPlayChange?: (playing: boolean) => void;
  onStop?: () => void;
  onLoopChange?: (looping: boolean) => void;
  onSeekBack?: () => void;
  onSeekForward?: () => void;
  onSkipStart?: () => void;
}

/** Play, pause, stop, loop, and seek. Play and pause swap with a morph. */
export function Transport({
  label,
  disabled,
  playing = false,
  looping = false,
  onPlayChange,
  onStop,
  onLoopChange,
  onSeekBack,
  onSeekForward,
  onSkipStart,
  className,
  ...props
}: TransportProps) {
  return (
    <div role="group" aria-label={label} className={cn("inline-flex max-w-full flex-wrap items-center gap-3 compact:gap-2 self-start", className)} {...props}>
      {(onPlayChange || onStop || onLoopChange) && (
        <div className="flex max-w-full flex-wrap gap-3 compact:gap-2">
          {onPlayChange ? (
            <CommandIconButton disabled={disabled}
              aria-label={playing ? "Pause" : "Play"}
              active={playing}
              onClick={() => onPlayChange(!playing)}
              className="aq-playback-action" variant="filled" icon={<PlayPauseMorph active={playing} />}
            />
          ) : null}
          {onStop ? <IconButton disabled={disabled} aria-label="Stop" onClick={onStop} icon={<StopIcon className="size-6" />} /> : null}
          {onLoopChange ? (
            <IconButton disabled={disabled} className="aq-playback-action" variant="tonal" aria-label="Loop" selected={looping} onClick={() => onLoopChange(!looping)} icon={<LoopIcon className="size-6" />} />
          ) : null}
        </div>
      )}
      {(onSkipStart || onSeekBack || onSeekForward) && (
        <div className="flex max-w-full flex-wrap gap-3 compact:gap-2">
          {onSkipStart ? <IconButton disabled={disabled} aria-label="Skip start" onClick={onSkipStart} icon={<SkipStartIcon className="size-6" />} /> : null}
          {onSeekBack ? <IconButton disabled={disabled} aria-label="Seek back" onClick={onSeekBack} icon={<SeekBackIcon className="size-6" />} /> : null}
          {onSeekForward ? <IconButton disabled={disabled} aria-label="Seek forward" onClick={onSeekForward} icon={<SeekForwardIcon className="size-6" />} /> : null}
        </div>
      )}
    </div>
  );
}
