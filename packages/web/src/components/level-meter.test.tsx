import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LevelMeter } from "./level-meter";

describe("LevelMeter", () => {
  it("exposes the level as a meter", () => {
    render(<LevelMeter label="Vocal" level={-12} />);
    const meter = screen.getByRole("meter", { name: "Vocal" });
    expect(meter.getAttribute("aria-valuenow")).toBe("-12");
    expect(meter.getAttribute("aria-valuemin")).toBe("-60");
  });
});

it("keeps zero on either channel and bounds missing levels", () => {
  const { rerender } = render(<LevelMeter label="Pair" level={-18} levelRight={0} />);
  const meter = screen.getByRole("meter", { name: "Pair" });
  expect(meter.getAttribute("aria-valuenow")).toBe("0");
  rerender(<LevelMeter label="Pair" level={-160} peak={0} mode="peak" />);
  expect(meter.getAttribute("aria-valuenow")).toBe("0");
  rerender(<LevelMeter label="Pair" level={NaN} />);
  expect(meter.getAttribute("aria-valuenow")).toBe("-60");
});

it("reads the louder independent peak and falls back to the right level", () => {
  const pair = { label: "Pair", level: -20, levelRight: -10, peak: -12, mode: "peak" } as const;
  const { rerender } = render(<LevelMeter {...pair} peakRight={-2} />);
  const meter = screen.getByRole("meter");
  expect(meter.getAttribute("aria-valuetext")).toBe("-2 dBFS");
  rerender(<LevelMeter {...pair} />);
  expect(meter.getAttribute("aria-valuetext")).toBe("-10 dBFS");
  rerender(<LevelMeter {...pair} peakRight={NaN} />);
  expect(meter.getAttribute("aria-valuetext")).toBe("-12 dBFS");
});
