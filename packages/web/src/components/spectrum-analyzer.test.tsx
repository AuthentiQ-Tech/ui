import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SpectrumAnalyzer } from "./spectrum-analyzer";

describe("SpectrumAnalyzer", () => {
  it("names the spectrum", () => {
    render(<SpectrumAnalyzer label="Vocal spectrum" bins={[-40, -18, -6]} />);
    expect(screen.getByRole("img", { name: "Vocal spectrum" })).toBeTruthy();
  });
});

it("releases an old signal on source change and on unmount", () => {
  const listeners = new Set<() => void>();
  const bins = {
    getSnapshot: () => [-6],
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
  const view = render(<SpectrumAnalyzer label="Input" bins={bins} />);
  expect(listeners.size).toBe(1);
  view.rerender(<SpectrumAnalyzer label="Input" bins={[]} />);
  expect(listeners.size).toBe(0);
  view.rerender(<SpectrumAnalyzer label="Input" bins={bins} />);
  expect(listeners.size).toBe(1);
  view.unmount();
  expect(listeners.size).toBe(0);
});
