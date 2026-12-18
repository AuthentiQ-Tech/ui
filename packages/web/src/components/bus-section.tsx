import { useLayoutEffect, useRef, type ComponentPropsWithRef } from "react";
import { watchFrame } from "../audio/frame";
import { readSignal, type LevelSource } from "../audio/read-signal";
import { BroadcastReadings, type BroadcastBus } from "./broadcast-bus";
import { cn } from "../lib/cn";
import { MeterCanvas, meterReading } from "./level-meter";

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
  buses: readonly (BusChannel | BroadcastBus)[];
}

function format(level: LevelSource) {
  const db = readSignal(level);
  return Number.isFinite(db) ? meterReading(db).toFixed(1) + " dBFS" : "No signal";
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
  const broadcast = buses.some(bus => "frame" in bus);
  return (
    <section role="group" aria-label={label} className={cn("@container grid w-full min-w-0 gap-4 rounded-large bg-surface-container-low p-4 compact:gap-3 compact:p-3", !broadcast && "max-w-xl", className)} {...props}>
      <h2 className="wrap-anywhere text-title-small text-on-surface">{label}</h2>
      <div className={cn("grid min-w-0 gap-4 compact:gap-3", broadcast && buses.length > 1 && "@xl:grid-cols-2 @xl:gap-8")}>
        {buses.map(bus => {
          if ("frame" in bus) return <BroadcastReadings key={bus.id} {...bus}/>;
          const {id, name, level, ...meter} = bus;
          return (
            <div key={id} className="grid min-w-0 gap-1">
              <div aria-hidden="true" className="flex justify-between items-end gap-2 text-end">
                <span className="wrap-anywhere text-start text-label-large text-on-surface"><bdi>{name}</bdi></span>
                <BusValue level={level}/>
              </div>
              <MeterCanvas resetOnClick={false} label={name} level={level} {...meter} orientation="horizontal" mode="both" hold className="h-5"/>
            </div>
          );
        })}
        {!buses.length && <p className="text-body-medium text-on-surface-variant">No outputs</p>}
      </div>
    </section>
  );
}
