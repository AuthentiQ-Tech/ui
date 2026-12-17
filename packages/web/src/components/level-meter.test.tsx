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
