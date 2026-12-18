import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { ValueScrubField } from "./value-scrub-field";

function Harness() {
  const [value, setValue] = useState(-6);
  return <ValueScrubField label="Threshold" min={-60} max={0} step={1} unit="dB" value={value} onLive={setValue} onCommit={setValue} />;
}

describe("ValueScrubField", () => {
  it("shows the number and steps", async () => {
    render(<Harness />);
    const slider = screen.getByRole("slider", { name: "Threshold" });
    expect(slider.textContent).toBe("-6 dB");
    slider.focus();
    await userEvent.keyboard("{ArrowUp}");
    expect(slider.textContent).toBe("-5 dB");
  });
});

it("matches decimal places to the range origin as well as the step", () => {
  render(<ValueScrubField label="Gain" min={0.05} max={1.05} step={0.1} unit="dB"
    value={0.15} onLive={() => {}} onCommit={() => {}} />);
  const slider = screen.getByRole("slider");
  expect(slider.textContent).toBe("0.15 dB");
  expect(slider.getAttribute("aria-valuetext")).toBe("0.15 dB");
  expect(slider.querySelector("[data-measure]")?.getAttribute("data-measure")).toBe("2.00 dB");
});
