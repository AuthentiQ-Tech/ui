import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { Knob } from "./knob";

function Harness() {
  const [value, setValue] = useState(-3);
  return <Knob label="Makeup" min={-12} max={12} step={1} unit="dB" value={value} onLive={setValue} onCommit={setValue} />;
}

describe("Knob", () => {
  it("steps and shows the unit", async () => {
    render(<Harness />);
    const slider = screen.getByRole("slider", { name: "Makeup" });
    expect(screen.getByText("-3 dB")).toBeTruthy();
    slider.focus();
    await userEvent.keyboard("{ArrowUp}");
    expect(screen.getByText("-2 dB")).toBeTruthy();
  });
});
