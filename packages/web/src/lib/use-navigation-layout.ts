import { useLayoutEffect, useRef } from "react";

/** Keep the complete focus ring inside a scrolling strip, including its end padding. */
export function revealInStrip(host: HTMLElement, target: HTMLElement) {
  const bounds = host.getBoundingClientRect();
  const box = target.getBoundingClientRect();
  const style = getComputedStyle(host);
  const left = box.left - bounds.left - parseFloat(style.paddingLeft);
  const right = box.right - bounds.right + parseFloat(style.paddingRight);
  host.scrollLeft += Math.min(0, left) + Math.max(0, right);
}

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
      if (horizontal) {
        // Scene confirmations can arrive after keyboard focus has moved on.
        revealInStrip(host, selector && focused?.matches(":focus-visible") ? focused : item);
      } else {
        const target = focused && last?.item === item ? focused : item;
        const bounds = host.getBoundingClientRect();
        const box = target.getBoundingClientRect();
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
