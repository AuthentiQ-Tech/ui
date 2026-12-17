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
