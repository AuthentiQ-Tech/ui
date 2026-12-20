import { expect, it } from "vitest";
import { envelope } from "./peak-envelope";

it("preserves short signed peaks, silence and the viewport", () => {
  const peaks = [0,-1,0,0,0.4,0.5,0,0];
  expect(envelope(peaks,0,1,2)).toEqual([1,0.5]);
  expect(envelope(peaks,0.5,0.5,2)).toEqual([0.5,0]);
  expect(envelope(peaks,0.5,0.125,3)).toEqual([0.4,0.4,0.4]);
});
