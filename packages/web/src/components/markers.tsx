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

export interface MarkersProps extends Omit<ComponentPropsWithRef<"div">, "children" | "onSelect"> {
  /** Names the marker row. */
  label: string;
  markers: readonly MarkerItem[];
  selectedId?: string | undefined;
  disabled?: boolean;
  onSelect?: (id: string) => void;
}

/** Named jumps with a kind icon and optional time. */
export function Markers({ label, markers, selectedId, disabled, onSelect, className, ...props }: MarkersProps) {
  return (
    <div role="group" aria-label={label} className={cn("grid w-full min-w-0 max-w-xl gap-2 compact:gap-1", className)} {...props}>
      {markers.map(marker => (
        <Cue key={marker.id} id={marker.id} label={marker.label} leading={markerIcon(marker.kind)}
          time={marker.time} selectedId={selectedId} disabled={disabled} onSelect={onSelect}/>
      ))}
    </div>
  );
}
