/**
 * M3 Expressive motion is spring-based. Springs are defined by damping ratio and stiffness
 * (mass 1), matching Compose's MotionScheme. Native platforms use the springs directly;
 * the web gets an equivalent CSS `linear()` easing and a settle duration.
 */
export interface Spring {
  dampingRatio: number;
  stiffness: number;
}

export const motionSpeeds = ["fast", "default", "slow"] as const;
export const motionTypes = ["spatial", "effects"] as const;
export type MotionSpeed = (typeof motionSpeeds)[number];
export type MotionType = (typeof motionTypes)[number];
export type MotionToken = `${MotionSpeed}-${MotionType}`;

export const motionSchemes = {
  expressive: {
    "fast-spatial": { dampingRatio: 0.6, stiffness: 800 },
    "default-spatial": { dampingRatio: 0.8, stiffness: 380 },
    "slow-spatial": { dampingRatio: 0.8, stiffness: 200 },
    "fast-effects": { dampingRatio: 1, stiffness: 3800 },
    "default-effects": { dampingRatio: 1, stiffness: 1600 },
    "slow-effects": { dampingRatio: 1, stiffness: 800 },
  },
  standard: {
    "fast-spatial": { dampingRatio: 0.9, stiffness: 1400 },
    "default-spatial": { dampingRatio: 0.9, stiffness: 700 },
    "slow-spatial": { dampingRatio: 0.9, stiffness: 300 },
    "fast-effects": { dampingRatio: 1, stiffness: 3800 },
    "default-effects": { dampingRatio: 1, stiffness: 1600 },
    "slow-effects": { dampingRatio: 1, stiffness: 800 },
  },
} as const satisfies Record<string, Record<MotionToken, Spring>>;

export type MotionSchemeName = keyof typeof motionSchemes;
export const motionTokens = Object.keys(motionSchemes.expressive) as MotionToken[];

const SETTLE_THRESHOLD = 0.001;

/** Position of a unit step response at time t (seconds), from 0 toward 1. */
export function springPosition({ dampingRatio, stiffness }: Spring, t: number): number {
  const omega0 = Math.sqrt(stiffness);
  if (dampingRatio < 1) {
    const omegaD = omega0 * Math.sqrt(1 - dampingRatio * dampingRatio);
    const envelope = Math.exp(-dampingRatio * omega0 * t);
    return 1 - envelope * (Math.cos(omegaD * t) + ((dampingRatio * omega0) / omegaD) * Math.sin(omegaD * t));
  }
  if (dampingRatio === 1) {
    return 1 - Math.exp(-omega0 * t) * (1 + omega0 * t);
  }
  const root = Math.sqrt(dampingRatio * dampingRatio - 1);
  const r1 = -omega0 * (dampingRatio - root);
  const r2 = -omega0 * (dampingRatio + root);
  return 1 - (r2 * Math.exp(r1 * t) - r1 * Math.exp(r2 * t)) / (r2 - r1);
}

/** Time in ms after which the spring stays within the settle threshold. */
export function springSettleMs(spring: Spring): number {
  const step = 0.001;
  let lastOutside = 0;
  for (let t = 0; t < 5; t += step) {
    if (Math.abs(1 - springPosition(spring, t)) > SETTLE_THRESHOLD) lastOutside = t;
  }
  return Math.ceil((lastOutside * 1000) / 10) * 10;
}

/** CSS `linear()` easing approximating the spring over its settle duration. */
export function springToCssEasing(spring: Spring, samples = 40): string {
  const durationS = springSettleMs(spring) / 1000;
  const points: string[] = [];
  for (let i = 0; i <= samples; i += 1) {
    const value = i === samples ? 1 : springPosition(spring, (durationS * i) / samples);
    points.push(String(Math.round(value * 10000) / 10000));
  }
  return `linear(${points.join(", ")})`;
}
