import { ScrollView } from "./scroll-view";
import { useId, type ReactNode } from "react";
import { CloseIcon } from "@authentiq-tech/icons";
import { IconButton } from "./icon-button";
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
  /** Use a solid surface over moving content. */
  solid?: boolean;
  className?: string;
}

export function Dialog({ open, onOpenChange, title, children, actions, solid, className }: DialogProps) {
  const titleId = useId();
  const modal = useModal(open, onOpenChange, "opacity");
  return (
    <dialog
      ref={modal.ref}
      inert={!open}
      data-closing={!open || undefined}
      data-raised=""
      data-solid={solid || undefined}
      aria-labelledby={titleId}
      className={cn(
        "aq-dialog aq-paper fixed inset-0 m-auto h-fit w-full overflow-hidden rounded-extra-large p-0 wrap-anywhere",
        className,
      )}
      onCancel={modal.onCancel}
      onClose={modal.onClose}
      onPointerDown={modal.onPointerDown}
      onClick={modal.onClick}
    >
      <ScrollView aria-label={title} className="aq-dialog-body" viewportClassName="overscroll-contain"
        contentClassName="flex flex-col gap-4 p-6 compact:gap-3 compact:p-4">
        <div className="flex items-center gap-4">
          <h2 id={titleId} className="min-w-0 flex-1 text-headline-small">
            {title}
          </h2>
          <IconButton icon={<CloseIcon/>} aria-label="Close" onClick={() => onOpenChange(false)} />
        </div>
        {children ? <div className="text-body-medium text-on-surface-variant">{children}</div> : null}
        {actions ? <div className="flex flex-wrap justify-end gap-2">{actions}</div> : null}
      </ScrollView>
    </dialog>
  );
}
