import { describe, expect, it } from "vitest";
import { createSignal } from "./signal";

describe("createSignal", () => {
  it("notifies subscribers and returns the latest snapshot", () => {
    const level = createSignal(0);
    const seen: number[] = [];
    const stop = level.subscribe(() => seen.push(level.getSnapshot()));
    level.set(1);
    level.set(1);
    level.set(2);
    stop();
    level.set(3);
    expect(seen).toEqual([1, 2]);
    expect(level.getSnapshot()).toBe(3);
  });
});
