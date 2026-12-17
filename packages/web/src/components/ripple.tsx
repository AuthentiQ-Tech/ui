import { useEffect, useRef } from "react";

export interface RippleProps {
  disabled?: boolean;
}

const DISABLED_SELECTOR = ':disabled, [aria-disabled="true"], [data-disabled]';
const MIN_VISIBLE_MS = 150;
const FADE_MS = 150;

interface ActiveRipple {
  element: HTMLSpanElement;
  startedAt: number;
}

/**
 * M3 press ripple. Render it as a child of an element that has the `state-layer` utility.
 * It attaches to its parent, marks it with `data-ripple` (so the state layer stops doubling
 * the pressed opacity), and is skipped entirely under `prefers-reduced-motion`.
 */
export function Ripple({ disabled = false }: RippleProps) {
  const hostRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const surface = host?.parentElement;
    if (!host || !surface || disabled) return;

    surface.setAttribute("data-ripple", "");
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    let active: ActiveRipple | undefined;

    const release = () => {
      const current = active;
      active = undefined;
      if (!current) return;
      const wait = Math.max(0, MIN_VISIBLE_MS - (performance.now() - current.startedAt));
      window.setTimeout(() => {
        const from = getComputedStyle(current.element).opacity;
        const fade = current.element.animate?.([{ opacity: from }, { opacity: 0 }], {
          duration: FADE_MS,
          easing: "linear",
          fill: "forwards",
        });
        if (fade) fade.onfinish = () => current.element.remove();
        else current.element.remove();
      }, wait);
    };

    const press = (event: PointerEvent) => {
      if (event.button !== 0 || surface.matches(DISABLED_SELECTOR) || reducedMotion?.matches) return;
      release();

      const rect = surface.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const radius = Math.hypot(Math.max(x, rect.width - x), Math.max(y, rect.height - y));

      const element = document.createElement("span");
      Object.assign(element.style, {
        position: "absolute",
        left: `${x - radius}px`,
        top: `${y - radius}px`,
        width: `${radius * 2}px`,
        height: `${radius * 2}px`,
        borderRadius: "50%",
        backgroundColor: "currentColor",
        opacity: "var(--md-sys-state-pressed-opacity)",
        pointerEvents: "none",
      });
      host.appendChild(element);

      const styles = getComputedStyle(surface);
      const duration = Number.parseFloat(styles.getPropertyValue("--md-sys-motion-slow-effects-duration")) || 450;
      const easing = styles.getPropertyValue("--md-sys-motion-slow-effects-easing").trim() || "ease-out";
      element.animate?.([{ transform: "scale(0.2)" }, { transform: "scale(1)" }], { duration, easing, fill: "forwards" });

      active = { element, startedAt: performance.now() };
    };

    surface.addEventListener("pointerdown", press);
    surface.addEventListener("pointerup", release);
    surface.addEventListener("pointerleave", release);
    surface.addEventListener("pointercancel", release);
    return () => {
      surface.removeEventListener("pointerdown", press);
      surface.removeEventListener("pointerup", release);
      surface.removeEventListener("pointerleave", release);
      surface.removeEventListener("pointercancel", release);
      surface.removeAttribute("data-ripple");
      host.replaceChildren();
    };
  }, [disabled]);

  return (
    <span
      ref={hostRef}
      aria-hidden="true"
      data-slot="ripple"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
    />
  );
}
