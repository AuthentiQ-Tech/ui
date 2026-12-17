import { useId, type ReactNode } from "react";
import { CloseIcon } from "@authentiq-tech/icons";
import { cn } from "../lib/cn";
import { useModal } from "../lib/use-modal";

/**
 * A sheet along the bottom. The top corners are large. There is no
 * bottom-sheet token file in the 41.1.19 set, so the container follows the dialog.
 */

export interface BottomSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Title. Names the sheet. */
  title: string;
  children?: ReactNode;
  className?: string;
}

export function BottomSheet({ open, onOpenChange, title, children, className }: BottomSheetProps) {
  const titleId = useId();
  const modal = useModal(open, onOpenChange);
  return (
    <dialog
      ref={modal.ref}
      aria-labelledby={titleId}
      className={cn(
        "fixed inset-x-0 top-auto bottom-0 m-0 h-fit max-h-none w-full max-w-none rounded-t-large border-0 bg-surface-container-high p-0 text-on-surface shadow-level3 backdrop:bg-scrim/32",
        className,
      )}
      onCancel={modal.onCancel}
      onClose={modal.onClose}
      onClick={modal.onClick}
    >
      <div className="flex flex-col gap-4 p-6">
        <div className="flex items-start gap-4">
          <h2 id={titleId} className="min-w-0 flex-1 text-title-large">
            {title}
          </h2>
          <button type="button" className="focus-ring rounded-full text-on-surface-variant" aria-label="Close" onClick={() => onOpenChange(false)}>
            <CloseIcon className="size-6" />
          </button>
        </div>
        <div className="text-body-medium text-on-surface">{children}</div>
      </div>
    </dialog>
  );
}
