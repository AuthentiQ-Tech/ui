import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { ratioToValue, snapValue, useValueControl, valueToRatio } from "./value-control";

describe("tapers", () => {
  it("puts 0 dB at 75 percent of a fader and the floor at the bottom", () => {
    expect(valueToRatio(-60, -60, 12, "fader")).toBeCloseTo(0);
    expect(valueToRatio(0, -60, 12, "fader")).toBeCloseTo(0.75);
    expect(valueToRatio(12, -60, 12, "fader")).toBeCloseTo(1);
    expect(ratioToValue(0.75, -60, 12, "fader")).toBeCloseTo(0);
  });

  it("spaces a log taper by octaves of the range", () => {
    expect(valueToRatio(100, 10, 1000, "log")).toBeCloseTo(0.5);
    expect(ratioToValue(0, 20, 20000, "log")).toBeCloseTo(20);
  });
});

function Harness() {
  const [value, setValue] = useState(10);
  const control = useValueControl({
    value,
    min: 0,
    max: 20,
    step: 1,
    defaultValue: 0,
    unit: "dB",
    onLive: setValue,
    onCommit: setValue,
  });
  return <div aria-label="Trim" {...control.props} />;
}

describe("useValueControl", () => {
  it("steps, jumps, and resets from the keyboard and a double-click", () => {
    render(<Harness />);
    const slider = screen.getByRole("slider", { name: "Trim" });
    expect(slider.getAttribute("aria-valuetext")).toBe("10 dB");
    fireEvent.keyDown(slider, { key: "ArrowUp" });
    expect(slider.getAttribute("aria-valuenow")).toBe("11");
    fireEvent.keyDown(slider, { key: "Home" });
    expect(slider.getAttribute("aria-valuenow")).toBe("0");
    fireEvent.keyDown(slider, { key: "End" });
    expect(slider.getAttribute("aria-valuenow")).toBe("20");
    fireEvent.doubleClick(slider);
    expect(slider.getAttribute("aria-valuenow")).toBe("0");
  });
});


it("snaps around zero at the precision of the step and range origin", () => {
  expect(snapValue(-0.1, -60, 0, 0.1)).toBe(-0.1);
  expect(snapValue(0.01, -1, 1, 0.01)).toBe(0.01);
  expect(snapValue(0.15, 0.05, 1.05, 0.1)).toBe(0.15);
  expect(snapValue(1e-7, -1, 1, 1e-7)).toBe(1e-7);
  expect(snapValue(0, -0.9, 0.9, 0.1)).toBe(0);
});
