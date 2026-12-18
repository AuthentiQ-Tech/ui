import { useLayoutEffect, useRef } from "react";

/** Reveal within the navigation container only. Unrelated renders must not
 * undo a user's scroll while they look for a different destination. */
export function useNavigationLayout<T extends HTMLElement>(axis: "horizontal" | "vertical", selector?: string) {
  const ref = useRef<T>(null);
  const previous = useRef<{ item: HTMLElement; line: HTMLElement | null; start: number; size: number; extent: number } | null>(null);
  useLayoutEffect(() => {
    const host = ref.current;
    if (!host) return;
    const horizontal = axis === "horizontal";
    const item = host.querySelector<HTMLElement>(selector ?? (horizontal ? '[role="tab"][tabindex="0"]' : ".aq-rail-item[data-selected]"));
    const line = horizontal ? host.querySelector<HTMLElement>(":scope > .aq-tab-line") : null;
    if (!item) {
      previous.current = null;
      return;
    }

    function update() {
      if (!host || !item) return;
      const start = horizontal ? item.offsetLeft : item.offsetTop;
      const size = horizontal ? item.offsetWidth : item.offsetHeight;
      const extent = horizontal ? host.clientWidth : host.clientHeight;
      if (!extent) return;
      const last = previous.current;
      if (last?.item === item && last.line === line && last.start === start && last.size === size && last.extent === extent) return;
      previous.current = { item, line, start, size, extent };

      if (line) {
        // Only a selection change travels. Font loading, resizing and density
        // changes should keep the underline attached to the same label.
        line.toggleAttribute("data-travel", last?.line === line && last.item !== item);
        line.style.left = start + "px";
        line.style.width = size + "px";
      }
      const focused = host.querySelector<HTMLElement>(":focus");
      const target = (!horizontal || selector) && focused && last?.item === item ? focused : item;
      const bounds = host.getBoundingClientRect();
      const box = target.getBoundingClientRect();
      if (horizontal) {
        const inset = selector ? parseFloat(getComputedStyle(host).paddingInlineStart) : 0;
        host.scrollLeft += Math.min(0, box.left - bounds.left - inset) + Math.max(0, box.right - bounds.right + inset);
      } else {
        host.scrollTop += Math.min(0, box.top - bounds.top) + Math.max(0, box.bottom - bounds.bottom);
      }
    }

    update();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(update);
    observer.observe(host);
    for (const child of host.children) if (child !== line) observer.observe(child);
    return () => observer.disconnect();
  });
  return ref;
}
