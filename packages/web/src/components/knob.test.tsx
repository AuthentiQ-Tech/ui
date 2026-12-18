import { fireEvent, render, screen } from "@testing-library/react";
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

it("restores makeup before closing a cancelled preview and ignores the late release", () => {
  const events: string[] = [];
  render(<Knob label="Makeup" min={-12} max={24} step={0.1} value={3.2} unit="dB"
    onLive={value => events.push("live " + value)}
    onCancel={value => events.push("cancel " + value)}
    onCommit={value => events.push("commit " + value)} />);
  const dial = screen.getByRole("slider");
  dial.setPointerCapture = () => {};
  dial.hasPointerCapture = () => false;
  dial.getBoundingClientRect = () => new DOMRect(0, 0, 64, 64);
  fireEvent.pointerDown(dial, { pointerId: 1, clientY: 60 });
  fireEvent.pointerMove(dial, { pointerId: 1, clientY: 28, shiftKey: true });
  fireEvent.pointerCancel(dial, { pointerId: 1 });
  fireEvent.pointerUp(dial, { pointerId: 1, clientY: 28 });
  expect(events).toEqual(["live 5", "live 3.2", "cancel 3.2"]);
});

it("keeps reset inside a positive log range and snaps to the step", () => {
  const saved: number[] = [];
  const props = { label: "Frequency", value: 1000, taper: "log" as const, min: 20, max: 20000,
    step: 5, onLive: () => {}, onCommit: (value: number) => saved.push(value) };
  const { rerender } = render(<Knob {...props} />);
  const dial = screen.getByRole("slider");
  fireEvent.doubleClick(dial);
  rerender(<Knob {...props} defaultValue={441} />);
  fireEvent.doubleClick(dial);
  expect(saved).toEqual([20, 440]);
});
