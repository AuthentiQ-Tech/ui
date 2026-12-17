import { useId, type ReactNode } from "react";
import { CloseIcon } from "@authentiq-tech/icons";
import { cn } from "../lib/cn";
import { useModal } from "../lib/use-modal";

/**
 * A sheet on the end edge. NavigationDrawerTokens: width 360, which is
 * drawn as 384 because that is the nearest spacing step. Corner large on the start edge.
 */

export interface SideSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Title. Names the sheet. */
  title: string;
  children?: ReactNode;
  className?: string;
}

export function SideSheet({ open, onOpenChange, title, children, className }: SideSheetProps) {
  const titleId = useId();
  const modal = useModal(open, onOpenChange);
  return (
    <dialog
      ref={modal.ref}
      aria-labelledby={titleId}
      className={cn(
        "fixed inset-y-0 start-auto end-0 m-0 h-full max-h-none w-96 rounded-s-large border-0 bg-surface-container-high p-0 text-on-surface shadow-level3 backdrop:bg-scrim/32",
        className,
      )}
      onCancel={modal.onCancel}
      onClose={modal.onClose}
      onClick={modal.onClick}
    >
      <div className="flex h-full flex-col gap-4 p-6">
        <div className="flex items-start gap-4">
          <h2 id={titleId} className="min-w-0 flex-1 text-title-large">
            {title}
          </h2>
          <button type="button" className="focus-ring rounded-full text-on-surface-variant" aria-label="Close" onClick={() => onOpenChange(false)}>
            <CloseIcon className="size-6" />
          </button>
        </div>
        <div className="min-h-0 flex-1 text-body-medium text-on-surface">{children}</div>
      </div>
    </dialog>
  );
}
