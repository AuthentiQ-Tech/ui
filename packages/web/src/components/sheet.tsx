import { ScrollView } from "./scroll-view";
import { useId, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { CloseIcon } from "@authentiq-tech/icons";
import { cn } from "../lib/cn";
import { useModal } from "../lib/use-modal";
import { Ripple } from "./ripple";
import { IconButton } from "./icon-button";
import type { SideSheetProps } from "./side-sheet";

export function Sheet({ edge, open, onOpenChange, title, solid, className, children }: SideSheetProps & { edge: "end" | "bottom" }) {
  const titleId = useId();
  const modal = useModal(open, onOpenChange, "translate");
  const side = edge === "end";
  const gesture = useRef<{ id: number; x: number; y: number; sign: number; size: number; offset: number } | null>(null);
  const moved = useRef(false);
  const [drag, setDrag] = useState<number | null>(null);
  const dragging = open && drag !== null;

  useLayoutEffect(() => {
    if (!open) {
      gesture.current = null;
      setDrag(null);
    }
  }, [open]);

  function start(event: PointerEvent<HTMLButtonElement>) {
    const panel = modal.ref.current;
    if (!panel || !event.isPrimary || event.button !== 0 || gesture.current) return;
    const box = panel.getBoundingClientRect();
    const rtl = side && getComputedStyle(panel).direction === "rtl";
    gesture.current = {
      id: event.pointerId, x: event.clientX, y: event.clientY, sign: rtl ? -1 : 1,
      size: side ? box.width : box.height,
      // Pick up an entering sheet where it is, including in RTL.
      offset: !side ? box.bottom - innerHeight : rtl ? -box.left : box.right - innerWidth,
    };
    moved.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const start = gesture.current;
    if (!start || start.id !== event.pointerId) return;
    const x = event.clientX - start.x;
    const y = event.clientY - start.y;
    if (!moved.current && Math.hypot(x, y) < 4) return;
    moved.current = true;
    const distance = start.offset + (side ? x * start.sign : y);
    setDrag(Math.max(0, Math.min(1, distance / start.size)));
  }

  function finish(event: PointerEvent<HTMLButtonElement>) {
    const start = gesture.current;
    if (!start || start.id !== event.pointerId) return;
    gesture.current = null;
    setDrag(null);
    if (open && moved.current && event.type === "pointerup") {
      const distance = side ? (event.clientX - start.x) * start.sign : event.clientY - start.y;
      if (distance >= Math.min(start.size / 3, 96)) onOpenChange(false);
    }
  }
  return (
    <dialog
      {...modal}
      inert={!open}
      data-closing={!open || undefined}
      data-dragging={dragging || undefined}
      style={dragging ? { "--aq-sheet-progress": drag } as CSSProperties : undefined}
      data-raised=""
      data-solid={solid || undefined}
      data-edge={edge}
      aria-labelledby={titleId}
      className={cn(
        "aq-dialog aq-paper fixed m-0 overflow-hidden p-0 wrap-anywhere",
        edge === "end"
          ? "inset-y-0 start-auto end-0 h-full w-full rounded-s-large"
          : "inset-x-0 top-auto bottom-0 h-fit w-full rounded-t-large",
        className,
      )}
    >
      <div className={cn("aq-sheet-layout grid h-full max-h-dvh grid-cols-1 gap-4 p-6 compact:gap-3 compact:p-4",
        side ? "ps-10 compact:ps-10" : "pt-10 compact:pt-10")}>
        <div className="flex items-center gap-4">
          <h2 id={titleId} className="min-w-0 flex-1 text-title-large">{title}</h2>
          <IconButton icon={<CloseIcon />} aria-label="Close" onClick={() => onOpenChange(false)} />
        </div>
        <button
          type="button"
          aria-label="Dismiss sheet"
          data-dragging={dragging || undefined}
          className={cn("aq-sheet-handle state-layer absolute grid touch-none select-none place-items-center rounded-full text-on-surface-variant",
            side ? "start-0 top-1/2 h-16 w-10 -translate-y-1/2" : "top-0 inset-x-0 mx-auto h-10 w-16")}
          onPointerDown={start}
          onPointerMove={move}
          onPointerUp={finish}
          onPointerCancel={finish}
          onLostPointerCapture={finish}
          onClick={event => {
            // Browsers can synthesize a click even after a captured drag.
            if (open && (!moved.current || event.detail === 0)) onOpenChange(false);
          }}
        >
          <Ripple />
          <span className={cn("rounded-full bg-current", side ? "h-8 w-1" : "h-1 w-8")} />
        </button>
        {/* Leave room inside the scroll clip for focus rings and state layers. */}
        <ScrollView aria-label={title} className="-m-2 min-h-12 text-body-medium text-on-surface"
          viewportClassName="overscroll-contain p-2" contentClassName="h-full">
          {children}
        </ScrollView>
      </div>
    </dialog>
  );
}
