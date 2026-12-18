import { RecordStopMorph } from "@authentiq-tech/icons";
import type { HTMLAttributes } from "react";
import { cn } from "../lib/cn";

export interface RecordControlsProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Names the controls. */
  label: string;
  recording?: boolean;
  onRecordChange?: (recording: boolean) => void;
}

/** Arm and stop a recording. The record ring becomes a stop square while recording. */
export function RecordControls({ label, recording = false, onRecordChange, className, ...props }: RecordControlsProps) {
  return (
    <div role="group" aria-label={label} className={cn("inline-flex items-center gap-2 self-start", className)} {...props}>
      <button
        type="button"
        aria-label={recording ? "Stop recording" : "Record"}
        aria-pressed={recording}
        onClick={() => onRecordChange?.(!recording)}
        className="state-layer focus-ring inline-flex size-10 items-center justify-center rounded-full text-error aria-pressed:bg-error-container"
      >
        <RecordStopMorph active={recording} hover="parent" className="size-6" />
      </button>
      <span className="text-label-large text-on-surface">{recording ? "Recording" : "Ready"}</span>
    </div>
  );
}
