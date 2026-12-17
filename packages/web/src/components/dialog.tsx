import { useId, type ReactNode } from "react";
import { CloseIcon } from "@authentiq-tech/icons";
import { cn } from "../lib/cn";
import { useModal } from "../lib/use-modal";

/**
 * M3 dialog. DialogTokens: surface-container-high, corner extra-large,
 * headline small, body medium, elevation level 3. The native dialog
 * traps focus and closes on Escape.
 */

export interface DialogProps {
  /** Shows the dialog. */
  open: boolean;
  /** Called when the operator dismisses it. */
  onOpenChange: (open: boolean) => void;
  /** Title. Names the dialog. */
  title: string;
  /** Supporting text or form. */
  children?: ReactNode;
  /** Buttons at the end. */
  actions?: ReactNode;
  className?: string;
}

export function Dialog({ open, onOpenChange, title, children, actions, className }: DialogProps) {
  const titleId = useId();
  const modal = useModal(open, onOpenChange);
  return (
    <dialog
      ref={modal.ref}
      aria-labelledby={titleId}
      className={cn(
        "fixed inset-0 m-auto h-fit w-full max-w-xl rounded-extra-large border-0 bg-surface-container-high p-0 text-on-surface shadow-level3 backdrop:bg-scrim/32",
        className,
      )}
      onCancel={modal.onCancel}
      onClose={modal.onClose}
      onClick={modal.onClick}
    >
      <div className="flex flex-col gap-4 p-6">
        <div className="flex items-start gap-4">
          <h2 id={titleId} className="min-w-0 flex-1 text-headline-small">
            {title}
          </h2>
          <button type="button" className="focus-ring rounded-full text-on-surface-variant" aria-label="Close" onClick={() => onOpenChange(false)}>
            <CloseIcon className="size-6" />
          </button>
        </div>
        {children ? <div className="text-body-medium text-on-surface-variant">{children}</div> : null}
        {actions ? <div className="flex justify-end gap-2">{actions}</div> : null}
      </div>
    </dialog>
  );
}
