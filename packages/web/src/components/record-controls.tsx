import { CommandIconButton } from "./icon-button";
import { RecordStopMorph } from "@authentiq-tech/icons";
import type { ComponentPropsWithRef } from "react";
import { cn } from "../lib/cn";

export interface RecordControlsProps extends Omit<ComponentPropsWithRef<"div">, "children"> {
  /** Names the controls. */
  label: string;
  disabled?: boolean;
  /** Lock repeat requests while retaining keyboard focus. */
  pending?: boolean;
  recording?: boolean;
  onRecordChange?: (recording: boolean) => void;
}

/** Start and stop a recording. The record ring becomes a stop square while recording. */
export function RecordControls({ label, disabled, pending, recording = false, onRecordChange, className, ...props }: RecordControlsProps) {
  return (
    <div role="group" aria-label={label} className={cn("inline-flex items-center gap-3 compact:gap-2 self-start", className)} {...props}>
      <CommandIconButton
        aria-label={recording ? "Stop recording" : "Record"}
        active={recording}
        disabled={disabled || !onRecordChange}
        aria-disabled={pending || undefined}
        onClick={() => { if (!pending) onRecordChange?.(!recording); }}
        className="aq-playback-action text-error data-selected:bg-error-container data-selected:text-on-error-container"
        icon={<RecordStopMorph active={recording} hover="parent" />}
      />
      <span role="status" className="grid text-label-large text-on-surface">
        <span aria-hidden="true" className="invisible col-start-1 row-start-1">Recording</span>
        <span className="col-start-1 row-start-1">{pending ? (recording ? "Stopping" : "Starting") : recording ? "Recording" : disabled || !onRecordChange ? "Locked" : "Ready"}</span>
      </span>
    </div>
  );
}
