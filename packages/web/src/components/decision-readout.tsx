import { useLayoutEffect, useRef, type HTMLAttributes } from "react";
import type { Signal } from "../audio/signal";
import { watchFrame } from "../audio/frame";
import { cn } from "../lib/cn";

export interface DecisionFrame {
  speechActive: boolean;
  duckDepth: number;
  vocalRideDb: number;
}

export interface DecisionReadoutProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Names the readout. */
  label: string;
  /** Optional complete frame or stream. Pass null for explicit loss. Takes precedence over text. */
  frame?: DecisionFrame | Signal<DecisionFrame | null> | null;
  /** Place the readings side by side when space permits. */
  layout?: "stacked" | "inline";
  speech?: string;
  duck?: string;
  ride?: string;
}

function readings(frame: DecisionFrame | null) {
  if (!frame) return ["No data", "No data", "No data"];
  const db = frame.vocalRideDb;
  const ride = !Number.isFinite(db) || db <= -100 ? "−∞" : (db > 0 ? "+" : "") + db.toFixed(1);
  return [frame.speechActive ? "Active" : "Idle", Number.isFinite(frame.duckDepth) ? frame.duckDepth.toFixed(2) : "No data", ride + " dB"];
}

/** Speech, duck depth and ride gain stay in the same slots during loss. */
export function DecisionReadout({ label, speech, duck, ride, frame, layout = "stacked", className, ...props }: DecisionReadoutProps) {
  const nodes = useRef<(HTMLElement | null)[]>([]);
  const stream = frame && "getSnapshot" in frame ? frame : null;
  const text = frame === undefined ? [speech, duck, ride].map(s => s?.trim() || "No data")
    : readings(frame && "getSnapshot" in frame ? frame.getSnapshot() : frame);
  useLayoutEffect(() => {
    if (stream) return watchFrame(stream, value => {
      readings(value).forEach((next, i) => {
        const node = nodes.current[i];
        if (node && node.textContent !== next) node.textContent = next;
      });
    });
  }, [stream]);
  const inline = layout === "inline";
  return (
    <div role="status" aria-label={label} aria-live={stream ? "off" : "polite"}
      className={cn("@container w-full min-w-0 rounded-medium bg-surface-container p-4 text-body-medium text-on-surface",
        !inline && "max-w-sm", className)} {...props}>
      <div className={cn("grid gap-3 compact:gap-2", inline && "@md:grid-cols-3 @md:gap-6")}>
        {["Speech", "Duck", "Ride"].map((name, i) =>
          <p key={name} className="flex min-w-0 items-baseline justify-between gap-3">
            <span className="text-label-medium text-on-surface-variant">{name}</span>{" "}
            <bdi key={stream ? "stream" : "snapshot"} ref={node => { nodes.current[i] = node; }}
              dir={frame !== undefined && i > 0 ? "ltr" : "auto"}
              className="min-w-0 text-end text-title-small tabular-nums wrap-anywhere">{text[i]}</bdi>
          </p>
        )}
      </div>
    </div>
  );
}
