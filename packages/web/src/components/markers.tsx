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
import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/cn";

export type MarkerKind = "marker" | "lead" | "bad" | "good" | "worship" | "sermon" | "prayer" | "announcements" | "other" | "note";

function markerIcon(kind: MarkerKind): ReactNode {
  const className = "size-6";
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
}

export interface MarkersProps extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "onSelect"> {
  /** Names the marker row. */
  label: string;
  markers: readonly MarkerItem[];
  onSelect?: (id: string) => void;
}

/** A row of marker jumps. Each kind uses its own icon. */
export function Markers({ label, markers, onSelect, className, ...props }: MarkersProps) {
  return (
    <div role="group" aria-label={label} className={cn("inline-flex max-w-xl flex-wrap items-center gap-1 self-start", className)} {...props}>
      {markers.map((marker) => (
        <button
          key={marker.id}
          type="button"
          onClick={() => onSelect?.(marker.id)}
          className="state-layer focus-ring inline-flex h-10 items-center gap-2 rounded-full bg-surface-container px-3 text-label-large text-on-surface"
        >
          {markerIcon(marker.kind)}
          {marker.label}
        </button>
      ))}
    </div>
  );
}
