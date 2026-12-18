import { useEffect, useRef, type SyntheticEvent } from "react";

/** Keeps a native dialog in sync with `open`. jsdom has no showModal, so the attribute is the fallback. */
export function useModal(open: boolean, onOpenChange: (open: boolean) => void) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (open && !node.open) {
      try {
        node.showModal();
      } catch {
        node.setAttribute("open", "");
      }
    } else if (!open && node.open) {
      if (node.close) node.close();
      else node.removeAttribute("open");
    }
  }, [open]);

  return {
    ref,
    onCancel: (event: SyntheticEvent<HTMLDialogElement>) => {
      event.preventDefault();
      onOpenChange(false);
    },
    // close() queues an event which can arrive after a controlled reopen.
    onClose: (event: SyntheticEvent<HTMLDialogElement>) => {
      if (open && !event.currentTarget.open) onOpenChange(false);
    },
    onClick: (event: SyntheticEvent<HTMLDialogElement>) => {
      if (event.target === event.currentTarget) onOpenChange(false);
    },
  };
}
