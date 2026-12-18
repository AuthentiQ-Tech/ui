// Distances use the SVG's local units. The round line caps consume two units at
// each end. A ring uses the same start and sweep as the smooth progress arc.
export function wavePath(span: number, phase: number, ring: boolean, waiting: boolean) {
  const turn = Math.PI * 2;
  const circumference = turn * 16;
  const length = ring ? span / 100 * circumference : Math.max(0, span - 4);
  if (!Number.isFinite(span) || span <= 0) return "";
  const period = ring ? circumference / 7 : waiting ? 20 : 40;
  const amplitude = ring ? 1.6 : 3;
  const samples = Math.max(4, Math.ceil(length / period * 16));
  const point = (i: number) => {
    const distance = length * i / samples;
    const edge = Math.min(distance, length - distance);
    // A raised cosine has zero slope at both ends of the taper.
    const taper = (1 - Math.cos(Math.PI * Math.min(1, edge / (period * 0.4)))) / 2;
    const offset = amplitude * taper * Math.sin(turn * (distance / period - phase));
    const angle = distance / 16;
    const x = ring ? 20 + (16 + offset) * Math.sin(angle) : Math.min(2, span / 2) + distance;
    const y = ring ? 20 - (16 + offset) * Math.cos(angle) : 5 + offset;
    return { x, y };
  };
  // Quadratic joins keep each tangent continuous. End directly on the
  // anchor so the end cap cannot drift as the crest passes underneath.
  let prev = point(0);
  let path = `M${prev.x.toFixed(2)} ${prev.y.toFixed(2)}`;
  for (let i = 1; i <= samples; i++) {
    const next = point(i);
    path += `Q${prev.x.toFixed(2)} ${prev.y.toFixed(2)} ${((prev.x + next.x) / 2).toFixed(2)} ${((prev.y + next.y) / 2).toFixed(2)}`;
    prev = next;
  }
  return path + `L${prev.x.toFixed(2)} ${prev.y.toFixed(2)}`;
}
