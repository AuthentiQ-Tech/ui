import { Button } from "./button";
import { TextField } from "./text-field";
import { useState, useRef, useImperativeHandle, type Ref } from "react";
import { Cue } from "./cue";
import {
  MarkerAnnouncementsIcon,
  MarkerBadIcon,
  MarkerGoodIcon,
  MarkerIcon,
  MarkerLeadIcon,
  MarkerNoteIcon,
  MarkerOtherIcon,
  MarkerPrayerIcon,
  MarkerSermonIcon,
  MarkerWorshipIcon,
} from "@authentiq-tech/icons";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "../lib/cn";

export type MarkerKind = "marker" | "lead" | "bad" | "good" | "worship" | "sermon" | "prayer" | "announcements" | "other" | "note";

function markerIcon(kind: MarkerKind): ReactNode {
  const className = "size-6 shrink-0";
  if (kind === "lead") return <MarkerLeadIcon className={className} hover="parent" />;
  if (kind === "bad") return <MarkerBadIcon className={className} hover="parent" />;
  if (kind === "good") return <MarkerGoodIcon className={className} hover="parent" />;
  if (kind === "worship") return <MarkerWorshipIcon className={className} hover="parent" />;
  if (kind === "sermon") return <MarkerSermonIcon className={className} hover="parent" />;
  if (kind === "prayer") return <MarkerPrayerIcon className={className} hover="parent" />;
  if (kind === "announcements") return <MarkerAnnouncementsIcon className={className} hover="parent" />;
  if (kind === "other") return <MarkerOtherIcon className={className} hover="parent" />;
  if (kind === "note") return <MarkerNoteIcon className={className} hover="parent" />;
  return <MarkerIcon className={className} hover="parent" />;
}

export interface MarkerItem {
  id: string;
  kind: MarkerKind;
  label: string;
  /** Formatted file position. */
  time?: string;
}

export interface MarkerCapture {
  canMark: boolean;
  canLead: boolean;
  noteRef?: Ref<HTMLInputElement>;
  /** Host confirmation between the kind controls and the note field. */
  feedback?: ReactNode;
  onMark: (kind: Exclude<MarkerKind, "marker">, note?: string) => void;
}

const kinds = ["lead","bad","good","worship","sermon","prayer","announcements","other"] as const;

function Capture({canMark,canLead,noteRef,onMark,feedback}: MarkerCapture) {
  const field = useRef<HTMLInputElement>(null);
  useImperativeHandle(noteRef, () => field.current!);
  const [note,setNote] = useState("");
  function submit() {
    if (!canMark || !note.trim()) return;
    onMark("note",note.trim());
    setNote("");
    field.current?.focus({preventScroll:true});
  }
  return <div role="group" aria-label="Add marker" className="grid min-w-0 gap-3 pb-2">
    <div className="flex flex-wrap gap-2">
      {kinds.map(kind => <Button key={kind} variant="tonal" size="sm" leadingIcon={markerIcon(kind)}
        disabled={!canMark || (kind === "lead" && !canLead)} onClick={() => onMark(kind)}>
        {kind[0]!.toUpperCase()+kind.slice(1)}
      </Button>)}
    </div>
    {feedback}
    <div className="flex flex-wrap items-center gap-2">
      <TextField ref={field} className="min-w-0 grow basis-44" size="compact" label="Marker note" disabled={!canMark}
        value={note} onChange={event => setNote(event.currentTarget.value)}
        onKeyDown={event => {
          if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
          event.preventDefault();
          event.stopPropagation();
          if (!event.repeat) submit();
        }}/>
      <Button variant="tonal" size="sm" disabled={!canMark || !note.trim()} onClick={submit}>Add note</Button>
    </div>
  </div>;
}

export interface MarkersProps extends Omit<ComponentPropsWithRef<"div">, "children" | "onSelect"> {
  /** Names the marker row. */
  label: string;
  markers: readonly MarkerItem[];
  /** Recording permissions are independent of file jumps. */
  capture?: MarkerCapture;
  selectedId?: string | undefined;
  disabled?: boolean;
  onSelect?: (id: string) => void;
}

/** Named jumps with a kind icon and optional time. */
export function Markers({ label, markers, capture, selectedId, disabled, onSelect, className, ...props }: MarkersProps) {
  return (
    <div role="group" aria-label={label} className={cn("grid w-full min-w-0 max-w-xl gap-2 compact:gap-1", className)} {...props}>
      {capture && <Capture {...capture}/>}
      {markers.map(marker => (
        <Cue key={marker.id} id={marker.id} label={marker.label} leading={markerIcon(marker.kind)}
          time={marker.time} selectedId={selectedId} disabled={disabled} onSelect={onSelect}/>
      ))}
    </div>
  );
}
