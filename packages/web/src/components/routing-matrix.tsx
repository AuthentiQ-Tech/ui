import { ScrollView } from "./scroll-view";
import type { ComponentPropsWithRef } from "react";
import { cn } from "../lib/cn";
import { Checkbox } from "./checkbox";

function revealRoute(input: HTMLInputElement) {
  const table = input.closest("table");
  const viewport = table?.closest<HTMLElement>(".aq-scroll-viewport");
  const cell = input.closest("td");
  if (!viewport || !table || !cell) return;
  if (table.offsetHeight <= window.innerHeight) {
    table.scrollIntoView?.({ block: "nearest", inline: "nearest" });
  }
  // Native Tab scrolling does not account for the pinned source in every engine.
  const bounds = viewport.getBoundingClientRect();
  const label = cell.parentElement!.firstElementChild!.getBoundingClientRect();
  const rect = cell.getBoundingClientRect();
  const rtl = getComputedStyle(viewport).direction === "rtl";
  const start = rtl ? bounds.left : label.right;
  const end = rtl ? label.left : bounds.right;
  if (rect.left < start) viewport.scrollLeft += rect.left - start;
  else if (rect.right > end) viewport.scrollLeft += rect.right - end;
}

export interface RoutePoint {
  source: string;
  destination: string;
}

export interface RoutingMatrixProps extends Omit<ComponentPropsWithRef<"div">, "children" | "onToggle"> {
  /** Names the matrix. */
  label: string;
  sources: readonly string[];
  destinations: readonly string[];
  routes: readonly RoutePoint[];
  /** Lock all routes while retaining the scroll position. */
  disabled?: boolean;
  /** Reserve individual destinations for another source. */
  isDisabled?: (source: string, destination: string) => boolean;
  targetSize?: "default" | "touch";
  onToggle?: (source: string, destination: string, routed: boolean) => void;
}

/** A grid of source-to-destination routes. */
export function RoutingMatrix({
  label,
  sources,
  destinations,
  routes,
  disabled,
  isDisabled,
  targetSize = "default",
  onToggle,
  className,
  ...props
}: RoutingMatrixProps) {
  const routed = (source: string, destination: string) =>
    routes.some((route) => route.source === source && route.destination === destination);
  return (
    <ScrollView
      axis="horizontal"
      role="group"
      viewportClassName="scroll-ps-28 scroll-pe-2"
      contentClassName="pb-6"
      className={cn("w-full max-w-2xl rounded-medium bg-surface-container-low", className)}
      {...props}
      aria-label={props["aria-label"] ?? label}
      dir={props.dir === "rtl" || props.dir === "ltr" ? props.dir : undefined}
    >
      <table className="border-separate border-spacing-0 text-center">
        <thead>
          <tr>
            <th className="sticky start-0 z-10 bg-surface-container-low" />
            {destinations.map((destination) => (
              <th scope="col" key={destination} className="text-label-small text-on-surface-variant">
                <div className="w-20 wrap-anywhere px-2 pt-3 pb-1" dir="auto">
                  {destination}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sources.map((source) => (
            <tr key={source}>
              <th
                scope="row"
                className="sticky start-0 z-10 bg-surface-container-low text-label-medium text-start text-on-surface"
              >
                <div className="w-26 wrap-anywhere px-2">{source}</div>
              </th>
              {destinations.map((destination) => {
                const on = routed(source, destination);
                const locked = disabled || !onToggle || isDisabled?.(source, destination);
                return (
                  <td key={destination} className="py-2 compact:py-1.5">
                    <Checkbox
                      key={locked ? "locked" : "editable"}
                      className="flex w-full justify-center"
                      targetSize={targetSize}
                      disabled={!!locked}
                      aria-label={`${source} to ${destination}`}
                      checked={on}
                      onFocus={(event) => revealRoute(event.currentTarget)}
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
