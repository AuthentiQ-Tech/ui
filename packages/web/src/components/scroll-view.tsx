import * as Area from "@radix-ui/react-scroll-area";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { useLayoutEffect, useRef, useState, type ComponentPropsWithRef, type ReactElement } from "react";
import { cn } from "../lib/cn";

export interface ScrollViewProps extends Omit<ComponentPropsWithRef<"div">, "dir"> {
  /** Name for the keyboard-scrollable region. */
  "aria-label": string;
  /** Which dimensions may scroll. Defaults to vertical. */
  axis?: "vertical" | "horizontal" | "both";
  /** A quiet idle cue, a persistent thumb or no visible bars. */
  bars?: "auto" | "always" | "hidden";
  /** Stop user scrolling while keeping content and offsets mounted. */
  disabled?: boolean;
  /** Direction for content and rails. Defaults to the parent direction. */
  dir?: "ltr" | "rtl" | undefined;
  /** Layout classes for the contents inside the viewport. */
  contentClassName?: string;
  /** Classes on the native scrolling element, for scroll chaining or focus styling. */
  viewportClassName?: string;
}

const rail = cva("aq-scroll-rail z-20 flex touch-none select-none", {
  variants: {
    orientation: {
      vertical: "w-6 flex-col py-2",
      horizontal: "h-6 flex-row px-2",
    },
  },
});

function Rail({ orientation }: { orientation: "vertical" | "horizontal" }) {
  const [dragging, setDragging] = useState(false);
  return (
    <Area.Scrollbar
      orientation={orientation}
      aria-hidden="true"
      className={rail({ orientation })}
      data-dragging={dragging || undefined}
      onPointerDown={event => { if (event.button === 0) setDragging(true); }}
      onLostPointerCapture={() => setDragging(false)}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={event => {
        // Radix restores document selection and the viewport's scroll behavior on up.
        event.target.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, pointerId: event.pointerId }));
        setDragging(false);
      }}
    >
      <Area.Thumb className="aq-scroll-thumb relative"/>
    </Area.Scrollbar>
  );
}

/** className sizes the frame. The ref, events and other DOM props address the native viewport. */
export function ScrollView({
  axis = "vertical", bars = "auto", disabled = false, dir, className, contentClassName,
  children, tabIndex, onKeyDown, viewportClassName, ...viewport
}: ScrollViewProps) {
  const frame = useRef<HTMLDivElement>(null);
  const [direction, setDirection] = useState<"ltr" | "rtl">("ltr");
  const [overflow, setOverflow] = useState(true);
  // Radix defaults to LTR. Resolve the surrounding theme before positioning rails.
  useLayoutEffect(() => {
    const parent = frame.current?.parentElement;
    if (!dir && parent) {
      const inherited = getComputedStyle(parent).direction === "rtl" ? "rtl" : "ltr";
      if (direction !== inherited) setDirection(inherited);
    }
  });
  useLayoutEffect(() => {
    const node = frame.current?.querySelector<HTMLElement>(":scope > .aq-scroll-viewport");
    if (!node || tabIndex !== undefined) return;
    const observer = new ResizeObserver(() => {
      setOverflow((axis !== "vertical" && node.scrollWidth > node.clientWidth) ||
        (axis !== "horizontal" && node.scrollHeight > node.clientHeight));
    });
    observer.observe(node);
    if (node.firstElementChild) observer.observe(node.firstElementChild);
    return () => observer.disconnect();
  }, [axis, tabIndex]);
  return (
    <Area.Root ref={frame} type="auto" dir={dir ?? direction} data-bars={bars} data-disabled={disabled || undefined}
      className={cn("aq-scroll-view isolate grid min-h-0 min-w-0 grid-cols-1 grid-rows-1", className)}>
      <Area.Viewport disableImplicitContentElement role="region" {...viewport}
        onKeyDown={event => {
          onKeyDown?.(event);
          // WebKit can route boundary keys to a scrolling ancestor after a resize.
          // Only claim keys on the viewport itself. Composite children own theirs.
          if (disabled || event.defaultPrevented || event.target !== event.currentTarget ||
              event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
          const node = event.currentTarget;
          if (event.key === "Home" || event.key === "End") {
            const end = event.key === "End";
            if (axis !== "horizontal" && node.scrollHeight > node.clientHeight) {
              node.scrollTop = end ? node.scrollHeight : 0;
            } else if (axis !== "vertical" && node.scrollWidth > node.clientWidth) {
              node.scrollLeft = end ? node.scrollWidth * (getComputedStyle(node).direction === "rtl" ? -1 : 1) : 0;
            } else return;
            event.preventDefault();
            return;
          }
          if (axis === "vertical") return;
          const step = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
          if (!step) return;
          event.preventDefault();
          node.scrollLeft += step * node.clientWidth / 10;
        }}
        tabIndex={disabled ? -1 : tabIndex ?? (overflow ? 0 : -1)} aria-disabled={disabled || undefined}
        className={cn("aq-scroll-viewport focus-ring min-h-0 min-w-0", viewportClassName)}>
        <Area.Content style={{ display: undefined }}
          className={cn("flow-root", axis === "vertical" ? "w-full" : "w-max", contentClassName)}>{children}</Area.Content>
      </Area.Viewport>
      {axis !== "horizontal" && <Rail orientation="vertical"/>}
      {axis !== "vertical" && <Rail orientation="horizontal"/>}
      {axis === "both" && <Area.Corner className="pointer-events-none"/>}
    </Area.Root>
  );
}

/** Hidden-bar viewport for composite controls whose children own focus and
 * arrow keys. Keep the semantic host, direct children and measurement refs. */
ScrollView.Viewport = function ScrollViewport({ axis, children }: {
  axis: "horizontal" | "vertical";
  children: ReactElement;
}) {
  return <Slot className={cn("aq-scroll-viewport", axis === "horizontal"
    ? "overflow-x-auto overflow-y-hidden" : "overflow-y-auto overflow-x-hidden")}>{children}</Slot>;
};
