import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { GainReductionMeter } from "./gain-reduction-meter";

describe("GainReductionMeter", () => {
  it("names the reduction meter", () => {
    render(<GainReductionMeter label="Compressor" reduction={6} />);
    expect(screen.getByRole("meter", { name: "Compressor" }).getAttribute("aria-valuenow")).toBe("6");
  });
});
