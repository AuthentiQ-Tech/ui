import { ScrollView } from "./scroll-view";
import type { HTMLAttributes } from "react";
import { cn } from "../lib/cn";
import { Checkbox } from "./checkbox";

export interface RoutePoint {
  source: string;
  destination: string;
}

export interface RoutingMatrixProps extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "onToggle"> {
  /** Names the matrix. */
  label: string;
  sources: readonly string[];
  destinations: readonly string[];
  routes: readonly RoutePoint[];
  onToggle?: (source: string, destination: string, routed: boolean) => void;
}

/** A grid of source-to-destination routes. */
export function RoutingMatrix({ label, sources, destinations, routes, onToggle, className, ...props }: RoutingMatrixProps) {
  const routed = (source: string, destination: string) => routes.some((route) => route.source === source && route.destination === destination);
  return (
    <ScrollView axis="horizontal" role="group" contentClassName="pb-6" className={cn("max-w-xl", className)}
      {...props} aria-label={props["aria-label"] ?? label} dir={props.dir === "rtl" || props.dir === "ltr" ? props.dir : undefined}>
      <table className="border-separate border-spacing-2">
        <thead>
          <tr>
            <th className="text-label-small text-on-surface-variant" />
            {destinations.map((destination) => (
              <th key={destination} className="text-label-small text-on-surface-variant">{destination}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sources.map((source) => (
            <tr key={source}>
              <th className="text-label-medium text-start text-on-surface">{source}</th>
              {destinations.map((destination) => {
                const on = routed(source, destination);
                return (
                  <td key={destination}>
                    <Checkbox
                      aria-label={`${source} to ${destination}`}
                      checked={on}
                      onChange={() => onToggle?.(source, destination, !on)}
                    />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </ScrollView>
  );
}
