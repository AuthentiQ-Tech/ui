import { expect, it, vi } from "vitest";
import { createSignal } from "./signal";
import { watchFrame } from "./frame";

it("coalesces updates, clears a queued reading on loss and drops work on replacement", () => {
  vi.useFakeTimers();
  try {
    const old = createSignal<number | null>(1);
    const paint = vi.fn();
    const stop = watchFrame(old, paint);
    expect(paint).toHaveBeenCalledExactlyOnceWith(1);
    old.set(2);
    old.set(3);
    old.set(null);
    vi.advanceTimersToNextFrame();
    expect(paint.mock.calls).toEqual([[1], [null]]);
    old.set(4);
    stop();
    const fresh = createSignal(5);
    const detach = watchFrame(fresh, paint);
    old.set(6);
    vi.advanceTimersToNextFrame();
    expect(paint.mock.calls).toEqual([[1], [null], [5]]);
    detach();
  } finally {
    vi.useRealTimers();
  }
});
