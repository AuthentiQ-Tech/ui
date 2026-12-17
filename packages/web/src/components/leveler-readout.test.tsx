import { act } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { createSignal } from "../audio/signal";
import { LevelerReadout } from "./leveler-readout";

describe("LevelerReadout", () => {
  it("shows a signal in dB", () => {
    const level = createSignal(-8);
    render(<LevelerReadout label="Leveler" value={level} />);
    expect(screen.getByText("-8 dB")).toBeTruthy();
    act(() => level.set(-3.2));
    expect(screen.getByText("-3.2 dB")).toBeTruthy();
  });
});
