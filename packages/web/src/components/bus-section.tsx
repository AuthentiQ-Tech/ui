import type { HTMLAttributes } from "react";
import { cn } from "../lib/cn";
import { LevelMeter } from "./level-meter";

export interface BusChannel {
  id: string;
  name: string;
  /** Level in dBFS. */
  level: number;
}

export interface BusSectionProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  /** Names the section. */
  label: string;
  buses: readonly BusChannel[];
}

/** A labeled row of bus meters. */
export function BusSection({ label, buses, className, ...props }: BusSectionProps) {
  return (
    <section role="group" aria-label={label} className={cn("flex w-full max-w-xl flex-col gap-3 rounded-medium bg-surface-container-low p-3", className)} {...props}>
      <h2 className="text-title-small text-on-surface">{label}</h2>
      <div className="flex items-end gap-3">
        {buses.map((bus) => (
          <div key={bus.id} className="flex flex-col items-center gap-1">
            <LevelMeter label={bus.name} level={bus.level} />
            <span className="text-label-small text-on-surface-variant">{bus.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
