import { MuteIcon, SpeakerIcon } from "@authentiq-tech/icons";
import type { HTMLAttributes } from "react";
import { cn } from "../lib/cn";
import { ValueScrubField } from "./value-scrub-field";

export interface MonitorControlsProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Names the monitor controls. */
  label: string;
  level: number;
  muted?: boolean;
  onLevelLive?: (value: number) => void;
  onLevelCommit?: (value: number) => void;
  onMutedChange?: (muted: boolean) => void;
  onCalibrate?: () => void;
}

/** Monitor level, mute, and calibrate. */
export function MonitorControls({
  label,
  level,
  muted = false,
  onLevelLive,
  onLevelCommit,
  onMutedChange,
  onCalibrate,
  className,
  ...props
}: MonitorControlsProps) {
  return (
    <div role="group" aria-label={label} className={cn("inline-flex max-w-xl items-center gap-3 self-start", className)} {...props}>
      <ValueScrubField label="Monitor level" min={-60} max={0} step={1} unit="dB" value={level} onLive={(value) => onLevelLive?.(value)} onCommit={(value) => onLevelCommit?.(value)} />
      {onMutedChange ? (
        <button
          type="button"
          aria-label={muted ? "Unmute monitor" : "Mute monitor"}
          aria-pressed={muted}
          onClick={() => onMutedChange(!muted)}
          className="state-layer focus-ring inline-flex size-10 items-center justify-center rounded-full text-on-surface-variant aria-pressed:bg-error-container aria-pressed:text-on-error-container"
        >
          {muted ? <MuteIcon animate="morph" className="size-6" /> : <SpeakerIcon animate="morph" className="size-6" />}
        </button>
      ) : null}
      {onCalibrate ? (
        <button type="button" onClick={onCalibrate} className="state-layer focus-ring inline-flex h-10 items-center rounded-full bg-secondary-container px-4 text-label-large text-on-secondary-container">
          Calibrate
        </button>
      ) : null}
    </div>
  );
}
