import { LoopIcon, PauseIcon, PlayIcon, SeekBackIcon, SeekForwardIcon, SkipStartIcon, StopIcon } from "@authentiq-tech/icons";
import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/cn";

export interface TransportProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Names the transport. */
  label: string;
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
    <div role="group" aria-label={label} className={cn("inline-flex items-center gap-1 self-start", className)} {...props}>
      {onSkipStart ? <TransportButton name="Skip start" onClick={onSkipStart} icon={<SkipStartIcon className="size-6" />} /> : null}
      {onSeekBack ? <TransportButton name="Seek back" onClick={onSeekBack} icon={<SeekBackIcon className="size-6" />} /> : null}
      {onPlayChange ? (
        <TransportButton
          name={playing ? "Pause" : "Play"}
          pressed={playing}
          onClick={() => onPlayChange(!playing)}
          icon={playing ? <PauseIcon animate="morph" className="size-6" /> : <PlayIcon animate="morph" className="size-6" />}
        />
      ) : null}
      {onStop ? <TransportButton name="Stop" onClick={onStop} icon={<StopIcon className="size-6" />} /> : null}
      {onSeekForward ? <TransportButton name="Seek forward" onClick={onSeekForward} icon={<SeekForwardIcon className="size-6" />} /> : null}
      {onLoopChange ? (
        <TransportButton name="Loop" pressed={looping} onClick={() => onLoopChange(!looping)} icon={<LoopIcon className="size-6" />} />
      ) : null}
    </div>
  );
}

function TransportButton({ name, pressed, onClick, icon }: { name: string; pressed?: boolean; onClick: () => void; icon: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={name}
      aria-pressed={pressed}
      onClick={onClick}
      className="state-layer focus-ring inline-flex size-10 items-center justify-center rounded-full text-on-surface-variant aria-pressed:bg-primary-container aria-pressed:text-on-primary-container"
    >
      {icon}
    </button>
  );
}
