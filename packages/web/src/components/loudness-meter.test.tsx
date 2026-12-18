import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LoudnessMeter } from "./loudness-meter";

describe("LoudnessMeter", () => {
  it("shows momentary, short, and integrated loudness", () => {
    render(<LoudnessMeter label="Program" momentary={-14} shortTerm={-16} integrated={-18} />);
    expect(screen.getByRole("meter", { name: "Program" })).toBeTruthy();
    expect(screen.getByText("Momentary")).toBeTruthy();
    expect(screen.getByText("−16.0 LUFS")).toBeTruthy();
    expect(screen.getByText("−18.0 LUFS")).toBeTruthy();
  });
  it("keeps optional zeroes and names the unavailable bar", () => {
    render(<LoudnessMeter label="Stream" momentary={NaN} shortTerm={0} integrated={0} />);
    expect(screen.getAllByText("0.0 LUFS")).toHaveLength(2);
    expect(screen.getByRole("meter").getAttribute("aria-valuetext")).toBe("No signal");
  });
  it("keeps the measured LUFS outside the rail and rounds near zero consistently", () => {
    const { rerender } = render(<LoudnessMeter label="Stream" momentary={-72} />);
    const meter = screen.getByRole("meter");
    expect(meter.getAttribute("aria-valuenow")).toBe("-60");
    expect(meter.getAttribute("aria-valuetext")).toBe("-72.0 LUFS");
    rerender(<LoudnessMeter label="Stream" momentary={-0.01} />);
    expect(meter.getAttribute("aria-valuetext")).toBe("0.0 LUFS");
    expect(screen.getByText("0.0 LUFS")).toBeTruthy();
  });
});
