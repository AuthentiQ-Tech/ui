import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { Fader } from "./fader";

function Harness() {
  const [value, setValue] = useState(-12);
  return <Fader label="Channel" value={value} onLive={setValue} onCommit={setValue} step={1} ghost={0} />;
}

describe("Fader", () => {
  it("steps in dB and keeps the ghost", async () => {
    const { container } = render(<Harness />);
    const slider = screen.getByRole("slider", { name: "Channel" });
    expect(slider.getAttribute("aria-valuenow")).toBe("-12");
    expect(slider.getAttribute("aria-valuetext")).toBe("-12 dB");
    expect(container.querySelectorAll(".bg-on-surface-variant").length).toBe(2);
    slider.focus();
    await userEvent.keyboard("{ArrowUp}");
    expect(slider.getAttribute("aria-valuenow")).toBe("-11");
  });
});
