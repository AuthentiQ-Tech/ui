import { motionSchemes, springPosition, springSettleMs } from "@authentiq-tech/tokens";
import { useCallback, useLayoutEffect, useRef, useState, type RefObject } from "react";

// A bounded value cannot overshoot. Sample one effects spring for all its parts.
const spring = motionSchemes.expressive["slow-effects"];
const duration = springSettleMs(spring);

function equal(a: number[], b: number[]) {
  return a.length === b.length && a.every((value, i) => Object.is(value, b[i]));
}

/** Presentation only. Canvas editors sample this in their existing paint loop. */
export function useTravel<T extends number[]>(
  host: RefObject<HTMLElement | null>, target: T, dragging = false, identity = "",
) {
  const motion = useRef({ from: target, to: target, start: 0, speed: 1, identity, dragging });
  const pendingInput = useRef(false);
  const direct = useCallback(() => {
    pendingInput.current = true;
    // A key at a limit may produce no render. Don't consume the next preset.
    requestAnimationFrame(() => { pendingInput.current = false; });
  }, []);
  const sample = useCallback(() => {
    const { from, to, start, speed } = motion.current;
    if (from === to) return to;
    const elapsed = (performance.now() - start) / speed;
    if (elapsed >= duration || host.current?.closest("[data-still]") ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      motion.current.from = to;
      return to;
    }
    const t = springPosition(spring, elapsed / 1000);
    return from.map((x, i) => x + ((to[i] ?? x) - x) * t) as T;
  }, [host]);

  useLayoutEffect(() => {
    const previous = motion.current;
    const immediate = dragging || previous.dragging || pendingInput.current || previous.identity !== identity ||
      previous.to.length !== target.length || !window.matchMedia || host.current?.closest("[inert]");
    pendingInput.current = false;
    if (!immediate && equal(previous.to, target)) return;
    const from = immediate ? target : sample();
    motion.current = {
      from, to: target, start: performance.now(), identity, dragging,
      speed: host.current?.closest("[data-slow]") ? 4 : 1,
    };
  });
  const moving = useCallback(() => motion.current.from !== motion.current.to, []);
  return { sample, direct, moving };
}

/** Finite control transitions only. Live signals bypass React frame updates. */
export function useDisplayValues<T extends number[]>(target: T, dragging: boolean, identity = "") {
  const host = useRef<HTMLDivElement>(null);
  const { sample, direct } = useTravel(host, target, dragging, identity);
  const [shown, setShown] = useState(target);
  useLayoutEffect(() => {
    const current = sample();
    if (equal(current, target)) {
      if (!equal(current, shown)) setShown(target);
      return;
    }
    const frame = requestAnimationFrame(() => setShown(sample()));
    return () => cancelAnimationFrame(frame);
  });
  return { ref: host, onKeyDownCapture: direct, shown: dragging ? target : shown };
}
