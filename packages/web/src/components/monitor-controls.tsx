import { SpeakerMuteMorph } from "@authentiq-tech/icons";
import type { ComponentPropsWithRef } from "react";
import { Button } from "./button";
import { IconButton } from "./icon-button";
import { cn } from "../lib/cn";
import { ValueScrubField } from "./value-scrub-field";

export interface MonitorControlsProps extends Omit<ComponentPropsWithRef<"div">, "children"> {
  /** Names the monitor controls. */
  label: string;
  level: number;
  disabled?: boolean;
  maxLevel?: number;
  levelStep?: number;
  defaultLevel?: number;
  onLevelCancel?: (original: number) => void;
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
  disabled = false,
  maxLevel = 0,
  levelStep = 1,
  defaultLevel = 0,
  onLevelCancel,
  muted = false,
  onLevelLive,
  onLevelCommit,
  onMutedChange,
  onCalibrate,
  className,
  ...props
}: MonitorControlsProps) {
  return (
    <div role="group" aria-label={label} className={cn("flex w-full max-w-xl flex-wrap items-center gap-3 compact:gap-2", className)} {...props}>
      <div className="flex flex-wrap items-center gap-3 compact:gap-2">
        <ValueScrubField label="Monitor level" min={-60} max={maxLevel} step={levelStep} defaultValue={defaultLevel}
          unit="dB" value={level} disabled={disabled}
          onLive={value => onLevelLive?.(value)} onCommit={value => onLevelCommit?.(value)}
          {...(onLevelCancel && { onCancel: onLevelCancel })}/>
        {onMutedChange && (
          <IconButton aria-label={muted ? "Unmute monitor" : "Mute monitor"} selected={muted}
            disabled={disabled} onClick={() => onMutedChange(!muted)}
            className="data-selected:bg-error-container data-selected:text-on-error-container"
            icon={<SpeakerMuteMorph active={muted} hover="parent" className="size-6" />}/>
        )}
      </div>
      {onCalibrate && <Button variant="tonal" disabled={disabled} onClick={onCalibrate}>Calibrate</Button>}
    </div>
  );
}
