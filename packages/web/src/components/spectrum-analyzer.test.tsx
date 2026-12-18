import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SpectrumAnalyzer } from "./spectrum-analyzer";

describe("SpectrumAnalyzer", () => {
  it("names the spectrum", () => {
    render(<SpectrumAnalyzer label="Vocal spectrum" bins={[-40, -18, -6]} />);
    expect(screen.getByRole("img", { name: "Vocal spectrum" })).toBeTruthy();
  });
});
