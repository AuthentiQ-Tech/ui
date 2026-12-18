import { type CSSProperties, useLayoutEffect, useRef, useState } from "react";

function stepPrecision(min: number, max: number, step?: number) {
  return !step ? 3 : [0, 1, 2, 3].find(digits =>
    [step, min, max].every(n => Number(n.toFixed(digits)) === n)) ?? 3;
}

export function stepReading(value: number, min: number, max: number, step?: number) {
  const fixed = value.toFixed(stepPrecision(min, max, step));
  // Compare at display precision so computed values like 3 × 0.3 keep their trailing zero.
  const rounded = Math.round(value * 1000) / 1000;
  if (step && step > 0 && Number(fixed) === rounded) return rounded === 0 ? fixed.replace(/^-/, "") : fixed;
  return String(rounded);
}

// Reserve the same precision we actually render, including a possible minus sign.
export function readingWidth(min: number, max: number, step?: number, unit?: string) {
  const precision = stepPrecision(min, max, step);
  return (min < 0 ? "-" : "") + Math.ceil(Math.max(Math.abs(min), Math.abs(max))).toFixed(precision)
    + (unit ? " " + unit : "");
}

// Match by decimal place so the tens column never turns into the ones column.
function parse(text: string) {
  const match = /^([+−-]?)([0-9]+)(\.[0-9]+)?([^0-9]*)$/.exec(text);
  if (!match) return;
  const [, sign = "", integer = "", fraction = "", suffix = ""] = match;
  const value = Number((sign === "−" ? "-" : sign) + integer + fraction);
  return { sign, integer, fraction, suffix, value };
}

/** Present one preformatted numeric reading. The text and accessible value stay exact. */
export function RollingNumber({ children, animate = true }: { children: string; animate?: boolean }) {
  const film = useRef<HTMLSpanElement>(null);
  const [pair, setPair] = useState({ from: children, to: children });
  const { from, to } = pair;
  // Take the two strings in one render, including when reversing an unfinished roll.
  if (to !== children || (!animate && from !== to)) {
    setPair({ from: animate ? to : children, to: children });
  }
  useLayoutEffect(() => {
    const node = film.current;
    if (!node || from === children) return;
    const rolls = node.getAnimations?.({ subtree: true }) ?? [];
    if (!rolls.length) {
      setPair({ from: children, to: children });
      return;
    }
    // A superseding value, a drag or reduced motion can cancel the current roll.
    let current = true;
    void Promise.allSettled(rolls.map(roll => roll.finished)).then(() => {
      if (current) setPair({ from: children, to: children });
    });
    return () => { current = false; };
  }, [from, children]);
  const before = parse(from);
  const after = parse(children);
  if (!animate || !before || !after || before.value === after.value || before.suffix !== after.suffix) {
    return <span className="aq-number" dir="ltr">{children}</span>;
  }

  const direction = after.value > before.value ? "up" : "down";
  const width = Math.max(before.integer.length, after.integer.length);
  const digits = after.integer.padStart(width) + after.fraction;
  const old = before.integer.padStart(width) + before.fraction;
  const shift = after.integer.length - before.integer.length;
  return (
    <span className="aq-number" dir="ltr">
      <span className="aq-number-text">{children}</span>
      <span ref={film} key={children} aria-hidden="true" className="aq-number-film" data-roll={direction}
        style={{ "--aq-roll-shift": shift } as CSSProperties}>
        <span data-glyph={after.sign} className={shift && after.sign === before.sign ? "aq-roll-sign" : undefined}
          style={{ transform: `translateX(${-Math.min(0, shift)}ch)`, "--aq-sign-start": Math.max(0, shift) + "ch" } as CSSProperties} />
        {[...digits].map((glyph, i) => {
          const prior = old[i] ?? "";
          const moves = glyph !== "." && glyph !== prior;
          return <span className="aq-digit" key={i}>
            <span data-glyph={glyph === " " ? "0" : glyph} data-exit={glyph === " " || undefined} data-from={moves ? prior : undefined} />
          </span>;
        })}
        <span data-glyph={after.suffix} />
      </span>
    </span>
  );
}
