export type Interval = readonly [number, number];
export type LoopDrag = {
  id: number;
  x: number;
  anchor: number;
  width: number;
  original: Interval | null;
  mode: "move" | "start" | "end" | "draw";
  moved: boolean;
  editable: boolean;
};

export function moveLoop([from, to]: Interval, delta: number, length: number): Interval {
  const shift = Math.max(-from, Math.min(length - to, delta));
  return [from + shift, to + shift];
}

// Use the pointer-down frames throughout the gesture. A wide hit target can
// be grabbed off-center and the parent may repaint the playhead mid-drag.
export function dragLoop(drag: LoopDrag, frame: number, length: number): Interval {
  const {anchor, original, mode} = drag;
  if (!original || mode === "draw") return [Math.min(anchor, frame), Math.max(anchor, frame)];
  const [from, to] = original;
  const delta = frame - anchor;
  if (mode === "move") return moveLoop(original, delta, length);
  if (mode === "start") return [Math.max(0, Math.min(to - 1, from + delta)), to];
  return [from, Math.min(length, Math.max(from + 1, to + delta))];
}
