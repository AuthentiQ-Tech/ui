import { expect, it } from "vitest";
import { createEqResponse } from "./eq-response";

it("matches the Lab 48 kHz high-pass and three-peak cascade", () => {
  const response = createEqResponse([
    { frequency: 60, gain: 3, q: 0.7 },
    { frequency: 320, gain: -4, q: 1.4 },
    { frequency: 4000, gain: 5, q: 2 },
  ], 80);
  // Independently evaluated with Lab 5209d94 cascadeResponseDb.
  const expected = [-23.43308654, -3.26935289, -3.79076185, -0.14011046, 4.98830915, 0.00680584];
  [20, 60, 320, 1000, 4000, 20000].forEach((f, i) => expect(response(f)).toBeCloseTo(expected[i]!, 7));
});

it("adds overlapping peaks, cancels opposite gains and narrows without losing center gain", () => {
  const peak = { frequency: 1000, gain: 12 };
  const narrow = createEqResponse([{ ...peak, q: 10 }]);
  expect(createEqResponse([])(20)).toBe(0);
  expect(narrow(1000)).toBeCloseTo(12);
  expect(narrow(1200)).toBeLessThan(createEqResponse([peak])(1200));
  expect(createEqResponse([peak, peak])(1000)).toBeCloseTo(24);
  expect(createEqResponse([peak, { ...peak, gain: -12 }])(1200)).toBeCloseTo(0);
});
