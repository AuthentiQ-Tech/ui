import type { Signal } from "./signal";

/** Paint the newest complete frame and cancel pending work when the source changes. */
export function watchFrame<T>(source: Signal<T>, paint: (frame: T) => void) {
  let pending = 0;
  const stop = source.subscribe(() => {
    if (pending) return;
    pending = requestAnimationFrame(() => {
      pending = 0;
      paint(source.getSnapshot());
    });
  });
  paint(source.getSnapshot());
  return () => {
    stop();
    cancelAnimationFrame(pending);
  };
}
