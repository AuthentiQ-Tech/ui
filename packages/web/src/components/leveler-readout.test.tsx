import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { createSignal } from "../audio/signal";
import { LevelerReadout } from "./leveler-readout";

describe("LevelerReadout", () => {
  it("shows a signal in dB", async () => {
    const level = createSignal(-8);
    const { rerender } = render(<LevelerReadout label="Leveler" value={level} />);
    expect(screen.getByText("−8.0 dB")).toBeTruthy();
    level.set(-3.2);
    expect(await screen.findByText("−3.2 dB")).toBeTruthy();
    rerender(<LevelerReadout label="Leveler" value={-8} />);
    expect(screen.getByText("−8.0 dB")).toBeTruthy();
  });
  it("distinguishes a boost, rounded zero and missing gain", async () => {
    const gain = createSignal(2.3);
    render(<LevelerReadout label="Vocal" value={gain} />);
    expect(screen.getByText("+2.3 dB")).toBeTruthy();
    gain.set(-0.01);
    expect(await screen.findByText("0.0 dB")).toBeTruthy();
    gain.set(NaN);
    expect(await screen.findByText("No signal")).toBeTruthy();
  });
});
