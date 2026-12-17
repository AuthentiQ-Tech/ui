import type { Signal } from "./signal";

export type LevelSource = number | Signal<number>;

export function readSignal(value: LevelSource): number {
  return typeof value === "number" ? value : value.getSnapshot();
}
