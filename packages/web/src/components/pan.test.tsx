import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { Pan } from "./pan";

function Harness() {
  const [value, setValue] = useState(0);
  return <Pan label="Pan" value={value} onLive={setValue} onCommit={setValue} step={1} />;
}

describe("Pan", () => {
  it("speaks center and then a side", async () => {
    render(<Harness />);
    const slider = screen.getByRole("slider", { name: "Pan" });
    expect(slider.getAttribute("aria-valuetext")).toBe("center");
    slider.focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(slider.getAttribute("aria-valuetext")).toBe("right 1");
  });
});

it("preserves hundredths visually and speaks the physical side in RTL", () => {
  render(<div dir="rtl"><Pan label="Choir" min={-1} max={1} value={-0.1} step={0.01}
    onLive={() => {}} onCommit={() => {}} /></div>);
  expect(screen.getByText("−0.10")).toBeTruthy();
  expect(screen.getByRole("slider").getAttribute("aria-valuetext")).toBe("left 0.1");
});

it("keeps the last digit for a computed preset", () => {
  render(<Pan label="Choir" min={-1} max={1} value={3 * 0.3} step={0.01}
    onLive={() => {}} onCommit={() => {}} />);
  expect(screen.getByText("+0.90")).toBeTruthy();
});
