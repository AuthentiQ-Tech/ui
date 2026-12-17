import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { Slider } from "./slider";

function Harness() {
  const [value, setValue] = useState(10);
  return <Slider label="Trim" min={0} max={20} step={1} value={value} onValueChange={setValue} />;
}

describe("Slider", () => {
  it("steps with the arrow keys", async () => {
    render(<Harness />);
    const slider = screen.getByRole("slider", { name: "Trim" });
    expect(slider.getAttribute("aria-valuenow")).toBe("10");
    slider.focus();
    await userEvent.keyboard("{ArrowUp}");
    expect(slider.getAttribute("aria-valuenow")).toBe("11");
  });

  it("does not move while disabled", async () => {
    const calls: number[] = [];
    render(<Slider label="Trim" disabled value={4} onValueChange={(value) => calls.push(value)} />);
    const slider = screen.getByRole("slider", { name: "Trim" });
    slider.focus();
    await userEvent.keyboard("{ArrowUp}");
    expect(calls).toEqual([]);
  });
});
