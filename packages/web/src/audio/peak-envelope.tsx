import { memo, useLayoutEffect, useRef, useState } from "react";

// Preserve short transients when several signed buckets share one column.
// At high zoom repeat only the bucket covering the pixel, never interpolate.
export function envelope(peaks: readonly number[], from: number, span: number, count: number) {
  const width = peaks.length * span / count;
  return Array.from({ length: count }, (_, column) => {
    const first = from * peaks.length + column * width;
    const end = Math.min(peaks.length, Math.ceil(first + width));
    let max = 0;
    for (let i = Math.floor(first); i < end; i++) {
      const value = peaks[i];
      if (value !== undefined && Number.isFinite(value)) max = Math.max(max, Math.abs(value));
    }
    return Math.min(1, max);
  });
}

export const PeakEnvelope = memo(function PeakEnvelope({ peaks, from, span }: {
  peaks: readonly number[]; from: number; span: number;
}) {
  const host = useRef<HTMLSpanElement>(null);
  const [columns, resize] = useState(0);
  useLayoutEffect(() => {
    if (!window.ResizeObserver) return;
    const observer = new ResizeObserver(([box]) => {
      if (box) resize(Math.max(1, Math.floor(box.contentRect.width / 4)));
    });
    observer.observe(host.current!);
    return () => observer.disconnect();
  }, []);
  return <span ref={host} className="absolute inset-x-0 inset-y-2 flex items-center justify-between">
    {envelope(peaks, from, span, columns).map((height, index) =>
      <span key={index} className="w-0.5 min-h-px rounded-full bg-current"
        style={{ height: height * 100 + "%" }}/>)}
  </span>;
});
