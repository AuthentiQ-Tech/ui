import { useLayoutEffect, useRef, type ComponentPropsWithRef } from "react";
import { watchFrame } from "../audio/frame";
import { readSignal, type LevelSource } from "../audio/read-signal";
import { cn } from "../lib/cn";
import { LevelMeter } from "./level-meter";

export interface BusChannel {
  id: string;
  name: string;
  /** dBFS. Send NaN for explicit loss. */
  level: LevelSource;
  /** Independent sample peak in dBFS. */
  peak?: LevelSource;
  /** Clear only this bus's clip latch. */
  resetKey?: number;
}

export interface BusSectionProps extends Omit<ComponentPropsWithRef<"section">, "children"> {
  label: string;
  buses: readonly BusChannel[];
}

function format(level: LevelSource) {
  const db = readSignal(level);
  return Number.isFinite(db) ? db.toFixed(1) + " dBFS" : "No signal";
}

function BusValue({ level }: { level: LevelSource }) {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (typeof level === "number") return;
    return watchFrame(level, db => {
      if (ref.current) ref.current.textContent = format(db);
    });
  }, [level]);
  return (
    <span className="w-24 shrink-0 text-label-medium text-on-surface-variant tabular-nums">
      <bdi key={typeof level} dir="ltr" ref={ref}>{format(level)}</bdi>
    </span>
  );
}

export function BusSection({ label, buses, className, ...props }: BusSectionProps) {
  return (
    <section role="group" aria-label={label} className={cn("grid w-full min-w-0 max-w-xl gap-4 rounded-large bg-surface-container-low p-4 compact:gap-3 compact:p-3", className)} {...props}>
      <h2 className="wrap-anywhere text-title-small text-on-surface">{label}</h2>
      {buses.map(({id, name, level, ...meter}) => (
        <div key={id} className="grid min-w-0 gap-1">
          <div aria-hidden="true" className="flex justify-between items-end gap-2 text-end">
            <span className="wrap-anywhere text-start text-label-large text-on-surface"><bdi>{name}</bdi></span>
            <BusValue level={level}/>
          </div>
          <LevelMeter label={name} level={level} {...meter} orientation="horizontal" mode="both" hold className="h-5"/>
        </div>
      ))}
      {!buses.length && <p className="text-body-medium text-on-surface-variant">No outputs</p>}
    </section>
  );
}
