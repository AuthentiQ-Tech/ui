import * as Area from "@radix-ui/react-scroll-area";
import { cva } from "class-variance-authority";
import { useState, type ComponentPropsWithRef } from "react";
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
  /** Writing direction of the viewport and its rails. */
  dir?: "ltr" | "rtl";
  /** Layout classes for the contents inside the viewport. */
  contentClassName?: string;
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
  children, tabIndex = 0, onKeyDown, ...viewport
}: ScrollViewProps) {
  return (
    <Area.Root type="auto" dir={dir} data-bars={bars} data-disabled={disabled || undefined}
      className={cn("aq-scroll-view isolate grid min-h-0 min-w-0 grid-cols-1 grid-rows-1", className)}>
      <Area.Viewport disableImplicitContentElement role="region" {...viewport}
        onKeyDown={event => {
          onKeyDown?.(event);
          // WebKit can leave a focused overflow region stationary on inline arrows.
          if (disabled || axis === "vertical" || event.defaultPrevented || event.target !== event.currentTarget ||
              event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
          const step = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
          if (!step) return;
          event.preventDefault();
          event.currentTarget.scrollLeft += step * event.currentTarget.clientWidth / 10;
        }}
        tabIndex={disabled ? -1 : tabIndex} aria-disabled={disabled || undefined}
        className="aq-scroll-viewport focus-ring min-h-0 min-w-0">
        <Area.Content style={{ display: undefined, width: axis === "vertical" ? "100%" : "max-content" }}
          className={cn("flow-root", contentClassName)}>{children}</Area.Content>
      </Area.Viewport>
      {axis !== "horizontal" && <Rail orientation="vertical"/>}
      {axis !== "vertical" && <Rail orientation="horizontal"/>}
      {axis === "both" && <Area.Corner className="pointer-events-none"/>}
    </Area.Root>
  );
}
