import { useId } from "react";
import { CloseIcon } from "@authentiq-tech/icons";
import { cn } from "../lib/cn";
import { useModal } from "../lib/use-modal";
import { IconButton } from "./icon-button";
import type { SideSheetProps } from "./side-sheet";

export function Sheet({ edge, open, onOpenChange, title, solid, className, children }: SideSheetProps & { edge: "end" | "bottom" }) {
  const titleId = useId();
  const modal = useModal(open, onOpenChange, { fade: true });
  return (
    <dialog
      {...modal}
      inert={!open}
      data-closing={!open || undefined}
      data-raised=""
      data-solid={solid || undefined}
      data-edge={edge}
      aria-labelledby={titleId}
      className={cn(
        "aq-dialog aq-paper fixed m-0 overflow-auto p-0 wrap-anywhere",
        edge === "end"
          ? "inset-y-0 start-auto end-0 h-full w-full rounded-s-large"
          : "inset-x-0 top-auto bottom-0 h-fit w-full rounded-t-large",
        className,
      )}
    >
      <div className="grid h-full max-h-dvh grid-cols-1 grid-rows-[auto_minmax(0,1fr)] gap-4 p-6 compact:gap-3 compact:p-4">
        <div className="flex items-center gap-4">
          <h2 id={titleId} className="min-w-0 flex-1 text-title-large">{title}</h2>
          <IconButton icon={<CloseIcon />} aria-label="Close" onClick={() => onOpenChange(false)} />
        </div>
        {/* Leave room inside the scroll clip for focus rings and state layers. */}
        <div className="-m-2 min-h-12 overflow-auto p-2 text-body-medium text-on-surface">
          {children}
        </div>
      </div>
    </dialog>
  );
}
