import { useLayoutEffect, useRef, type SyntheticEvent, type PointerEvent } from "react";

/** Keeps a native dialog in sync with `open`. jsdom has no showModal, so the attribute is the fallback. */
export function useModal(open: boolean, onOpenChange: (open: boolean) => void, exitProperty: "opacity" | "translate") {
  const ref = useRef<HTMLDialogElement>(null);

  const outside = useRef(false);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (open && node.open && !node.contains(document.activeElement)) {
      // A controlled reopen interrupted the inert phase before native close.
      node.querySelector("button")?.focus();
    } else if (open && !node.open) {
      // Measure before :modal hides overflow. An unconditional stable gutter
      // takes space even in a short app shell with no document scrollbar.
      const doc = node.ownerDocument;
      const hasGutter = (doc.defaultView?.innerWidth ?? 0) > doc.documentElement.clientWidth;
      node.toggleAttribute("data-gutter", hasGutter || !!doc.querySelector(".aq-dialog[open][data-gutter]"));
      try {
        node.showModal();
        // A scrolling dialog body precedes the close button in focus order.
        // Respect explicit autofocus and preserve the original dismissal target.
        if (doc.activeElement === node.querySelector(".aq-dialog-body > .aq-scroll-viewport")) {
          node.querySelector("button")?.focus();
        }
      } catch {
        node.setAttribute("open", "");
      }
    } else if (!open && node.open) {
      // Without discrete overlay transitions, close() tears down both layers
      // immediately. Keep the inert dialog until the actual transition settles.
      const exit = !globalThis.CSS?.supports?.("(overlay: auto) and (transition-behavior: allow-discrete)")
        ? node.getAnimations?.().find(a => (a as CSSTransition).transitionProperty === exitProperty)
        : undefined;
      if (exit) {
        let current = true;
        const finish = () => { if (current && node.open) node.close(); };
        void exit.finished.then(finish, finish);
        return () => { current = false; };
      }
      if (node.close) node.close();
      else node.removeAttribute("open");
    }
  }, [open, exitProperty]);

  return {
    ref,
    onCancel: (event: SyntheticEvent<HTMLDialogElement>) => {
      event.preventDefault();
      if (open) onOpenChange(false);
    },
    // close() queues an event which can arrive after a controlled reopen.
    onClose: (event: SyntheticEvent<HTMLDialogElement>) => {
      if (open && !event.currentTarget.open) onOpenChange(false);
    },
    onPointerDown: (event: PointerEvent<HTMLDialogElement>) => {
      outside.current = event.target === event.currentTarget;
    },
    onClick: (event: SyntheticEvent<HTMLDialogElement>) => {
      if (open && outside.current && event.target === event.currentTarget) onOpenChange(false);
      outside.current = false;
    },
  };
}
