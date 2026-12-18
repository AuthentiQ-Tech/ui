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
