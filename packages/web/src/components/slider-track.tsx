export function SliderTrack({ startPct, endPct = startPct, origin, activeLeft, activeRight, vertical }: {
  startPct: number; endPct?: number; origin: number; activeLeft: number; activeRight: number; vertical?: boolean;
}) {
  // Extend the two caps past the travel endpoints. Every stop sits inside the paint.
  const cuts = [0, ...new Set([startPct, endPct, origin].filter(n => n > 0 && n < 100).sort((a,b)=>a-b)), 100];
  const isThumb = (n: number) => n === startPct || n === endPct;
  const offset = (n: number) => isThumb(n) ? "var(--clearance)" : n === 0 || n === 100 ? "var(--cap-offset)" : "0px";
  // When the fill disappears into the handle gap, trim the opposite rail too.
  const centerGap = startPct === endPct && origin > 0 && origin < 100
    ? `max(0px, calc(var(--clearance) - ${Math.abs(startPct - origin)}%))`
    : "0px";
  return <>
    {cuts.slice(1).map((to, i) => {
      const from = cuts[i] ?? 0;
      const low = `calc(${from}% + ${from === origin && startPct < origin ? centerGap : offset(from)})`;
      const high = `calc(${100 - to}% + ${to === origin && startPct > origin ? centerGap : offset(to)})`;
      return <span key={i} aria-hidden="true" className="aq-track"
        data-filled={(from >= activeLeft && to <= activeRight) || undefined}
        data-start={from === 0 && !isThumb(from) || undefined}
        data-end={to === 100 && !isThumb(to) || undefined}
        style={vertical ? {bottom:low, top:high} : {left:low, right:high}}/>;
    })}
  </>;
}
