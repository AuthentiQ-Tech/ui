import { ScrollView } from "./scroll-view";
import { useId, useLayoutEffect, useRef, type CSSProperties, type ComponentPropsWithRef } from "react";
import { cn } from "../lib/cn";
import { Choice, choiceInput } from "./choice";

// React detaches the old target before replacing a locked cell. Keep
// keyboard navigation inside the same matrix without jumping the page.
function keepGridFocus(input: HTMLInputElement | null) {
  if (!input) return;
  return () => {
    if (document.activeElement === input) {
      input.closest<HTMLElement>(".aq-scroll-viewport")?.focus({ preventScroll: true });
    }
  };
}

function revealRoute(input: HTMLInputElement, scrollPage = true) {
  const table = input.closest("table");
  const viewport = table?.closest<HTMLElement>(".aq-scroll-viewport");
  const cell = input.closest("td");
  if (!viewport || !table || !cell) return;
  if (scrollPage && table.offsetHeight <= window.innerHeight) {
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
  /** Single assigns one destination per source. The host resolves conflicts across rows. */
  selectionMode?: "multiple" | "single";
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
  selectionMode = "multiple",
  targetSize = "default",
  onToggle,
  className,
  ...props
}: RoutingMatrixProps) {
  const instance = useId();
  const table = useRef<HTMLTableElement>(null);
  const single = selectionMode === "single";
  useLayoutEffect(() => {
    const viewport = table.current?.closest<HTMLElement>(".aq-scroll-viewport");
    if (!viewport) return;
    const observer = new ResizeObserver(() => {
      const active = document.activeElement;
      if (active instanceof HTMLInputElement && viewport.contains(active)) revealRoute(active, false);
    });
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);
  const assigned = new Map<string, Set<string>>();
  for (const route of routes) {
    const row = assigned.get(route.source) ?? new Set<string>();
    if (single && row.size) continue;
    row.add(route.destination);
    assigned.set(route.source, row);
  }
  return (
    <ScrollView
      axis="horizontal"
      role="group"
      viewportClassName="scroll-ps-26"
      contentClassName="pb-6"
      className={cn("@container w-full max-w-2xl rounded-medium bg-surface-container-low", className)}
      {...props}
      aria-label={props["aria-label"] ?? label}
      dir={props.dir === "rtl" || props.dir === "ltr" ? props.dir : undefined}
    >
      <table
        ref={table}
        className="aq-route-table border-separate border-spacing-0 text-center"
        data-numbered={destinations.every((d) => /^\d{1,3}$/.test(d)) || undefined}
        style={{ "--route-count": Math.max(1, destinations.length) } as CSSProperties}
      >
        <thead>
          <tr>
            <th className="sticky start-0 z-10 bg-surface-container-low" />
            {destinations.map((destination) => (
              <th scope="col" key={destination} className="text-label-small text-on-surface-variant">
                <div className="aq-route-column wrap-anywhere px-2 pt-3 pb-1" dir="auto">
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
                const on = assigned.get(source)?.has(destination) ?? false;
                const locked = disabled || !onToggle || isDisabled?.(source, destination);
                return (
                  <td key={destination} className="py-2 compact:py-1.5">
                    <Choice
                      key={locked ? "locked" : "editable"}
                      type={single ? "radio" : "checkbox"}
                      selected={on}
                      error={false}
                      className="flex w-full justify-center"
                      targetSize={targetSize}
                      disabled={!!locked}
                      input={
                        <input
                          ref={keepGridFocus}
                          className={choiceInput}
                          type={single ? "radio" : "checkbox"}
                          name={single ? instance + "-" + source : undefined}
                          value={destination}
                          disabled={!!locked}
                          aria-label={`${source} to ${destination}`}
                          checked={on}
                          onFocus={(event) => {
                            // Pointer focus arrives before click. Moving the cell
                            // here would put the release over a different row.
                            if (event.currentTarget.matches(":focus-visible"))
                              revealRoute(event.currentTarget);
                          }}
                          onKeyDown={(event) => {
                            if (event.key === " ") revealRoute(event.currentTarget);
                          }}
                          onChange={() => onToggle?.(source, destination, single || !on)}
                        />
                      }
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
