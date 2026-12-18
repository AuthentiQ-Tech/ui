import { rippleRate } from "@authentiq-tech/tokens/meta";
import { useEffect, useRef } from "react";

export interface RippleProps {
  /** Suppress the wave without changing the parent control's semantics. */
  disabled?: boolean;
}

const DISABLED = ':disabled, [aria-disabled="true"], [data-disabled]';

interface Wave {
  element: HTMLSpanElement;
  input: number | string;
  fadeAfter: number;
  release: KeyframeAnimationOptions;
  rate: number;
}

// CSS optimizers may serialize the same time as seconds or milliseconds.
function effects(styles: CSSStyleDeclaration, speed: "slow" | "fast" | "default") {
  const prefix = `--md-sys-motion-${speed}-effects`;
  const time = styles.getPropertyValue(prefix + "-duration").trim();
  const duration = (Number.parseFloat(time) || 0) * (time.endsWith("ms") ? 1 : 1000);
  const easing = styles.getPropertyValue(prefix + "-easing").trim() || "linear";
  return { duration, easing };
}

/** Bounded feedback for a state-layer parent. The parent owns activation and focus. */
export function Ripple(props: RippleProps) {
  return <BoundedRipple {...props}/>;
}

// The label owns pointer and keyboard input, but the wave stays inside the mark.
export function ChoiceRipple(props: RippleProps) {
  return <BoundedRipple {...props} choice/>;
}

export function ButtonMarkRipple(props: RippleProps) {
  return <BoundedRipple {...props} step/>;
}

function BoundedRipple({ disabled = false, choice = false, step = false }: RippleProps & {choice?: boolean; step?: boolean}) {
  const hostRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const surface = step ? host?.closest("button") : choice ? host?.closest("label") : host?.parentElement;
    if (!host || !surface || disabled) return;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    let active: Wave | undefined;

    const reset = () => {
      active = undefined;
      surface.removeAttribute("data-ripple");
      for (const child of host.children) child.getAnimations?.().forEach(animation => animation.cancel());
      host.replaceChildren();
    };

    const release = (input?: Wave["input"]) => {
      if (!active || (input !== undefined && active.input !== input)) return;
      const wave = active;
      active = undefined;
      surface.removeAttribute("data-ripple");
      const { element } = wave;
      const fade = element.animate?.([{ opacity: getComputedStyle(element).opacity }, { opacity: 0 }], {
        ...wave.release,
        delay: Math.max(0, wave.fadeAfter - performance.now()),
        fill: "forwards",
      });
      if (fade) {
        fade.playbackRate = wave.rate;
        fade.onfinish = () => element.remove();
      } else element.remove();
    };

    const press = (input: Wave["input"], pointer?: PointerEvent) => {
      if (surface.matches(DISABLED) || reduced?.matches) return;
      release();
      const styles = getComputedStyle(surface);
      const expand = effects(styles, "slow");
      const rect = host.getBoundingClientRect();
      const x = pointer ? pointer.clientX - rect.left : rect.width / 2;
      const y = pointer ? pointer.clientY - rect.top : rect.height / 2;
      const radius = Math.hypot(Math.max(x, rect.width - x), Math.max(y, rect.height - y));
      const element = document.createElement("span");
      element.className = "aq-ripple-wave";
      Object.assign(element.style, {
        left: `${x - radius}px`, top: `${y - radius}px`,
        width: `${radius * 2}px`, height: `${radius * 2}px`,
      });
      host.appendChild(element);
      surface.setAttribute("data-ripple", "");
      const override = Number(styles.getPropertyValue("--aq-ripple-rate"));
      const rate = override > 0 && Number.isFinite(override) ? override : rippleRate;
      const expansion = element.animate?.([{ transform: "scale(0)" }, { transform: "scale(1)" }], expand);
      if (expansion) expansion.playbackRate = rate;
      active = {
        element, input, rate,
        fadeAfter: performance.now() + effects(styles, "fast").duration,
        release: effects(styles, "default"),
      };
    };

    const down = (event: PointerEvent) => {
      if (event.button === 0 && event.isPrimary !== false) press(event.pointerId, choice || step ? undefined : event);
    };
    const up = (event: PointerEvent) => release(event.pointerId);
    const keyDown = (event: KeyboardEvent) => {
      if (event.repeat || (!choice && event.target !== surface) || event.altKey || event.ctrlKey || event.metaKey) return;
      if ((!choice && event.key === "Enter") || (event.key === " " && !surface.matches("a[href]"))) press(event.key);
    };
    const keyUp = (event: KeyboardEvent) => release(event.key);
    const blur = () => release();
    surface.addEventListener("pointerdown", down);
    surface.addEventListener("pointerup", up);
    surface.addEventListener("pointerleave", up);
    surface.addEventListener("pointercancel", up);
    surface.addEventListener("keydown", keyDown);
    surface.addEventListener("keyup", keyUp);
    surface.addEventListener("blur", blur, choice);
    reduced?.addEventListener?.("change", reset);
    return () => {
      surface.removeEventListener("pointerdown", down);
      surface.removeEventListener("pointerup", up);
      surface.removeEventListener("pointerleave", up);
      surface.removeEventListener("pointercancel", up);
      surface.removeEventListener("keydown", keyDown);
      surface.removeEventListener("keyup", keyUp);
      surface.removeEventListener("blur", blur, choice);
      reduced?.removeEventListener?.("change", reset);
      reset();
    };
  }, [disabled, choice, step]);

  return (
    <span ref={hostRef} aria-hidden="true" data-slot="ripple"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]" />
  );
}
