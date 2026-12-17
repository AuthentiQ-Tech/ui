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
