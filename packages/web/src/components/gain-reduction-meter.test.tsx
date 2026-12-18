import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { GainReductionMeter } from "./gain-reduction-meter";

describe("GainReductionMeter", () => {
  it("names the reduction meter", () => {
    render(<GainReductionMeter label="Compressor" reduction={6} />);
    expect(screen.getByRole("meter", { name: "Compressor" }).getAttribute("aria-valuenow")).toBe("6");
  });
});

it("distinguishes unavailable input from release and clamps overload", () => {
  const { rerender } = render(<GainReductionMeter label="Compressor" reduction={NaN} />);
  const meter = screen.getByRole("meter");
  expect(meter.getAttribute("aria-valuetext")).toBe("No signal");
  rerender(<GainReductionMeter label="Compressor" reduction={0} />);
  expect(meter.getAttribute("aria-valuetext")).toBe("0 dB reduction");
  rerender(<GainReductionMeter label="Compressor" reduction={30} />);
  expect(meter.getAttribute("aria-valuetext")).toBe("24 dB reduction");
});
