/** Static output before makeup, matching the Lab compressor at steady state. */
export function compressorOutput(input: number, threshold: number, ratio: number, knee: number) {
  const delta = input - threshold;
  const excess = knee > 0 && Math.abs(delta) < knee / 2
    ? (delta + knee / 2) ** 2 / (2 * knee) : Math.max(0, delta);
  return input - excess * (1 - 1 / ratio);
}

/** Exact quadratic between the straight segments, including knees cut by either axis. */
export function compressorPath(threshold: number, ratio: number, knee: number) {
  const start = Math.max(-60, threshold - knee / 2);
  const end = Math.min(0, threshold + knee / 2);
  const y = (x: number) => -compressorOutput(x, threshold, ratio, knee);
  const mid = (start + end) / 2;
  const control = 2 * y(mid) - (y(start) + y(end)) / 2;
  const curve = knee > 0 ? `Q${60 + mid} ${control} ${60 + end} ${y(end)}` : "";
  return `M0 ${y(-60)}L${60 + start} ${y(start)}${curve}L60 ${y(0)}`;
}
