import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { Pan } from "./pan";
import { ValueScrubField } from "./value-scrub-field";

for (const Component of [Pan, ValueScrubField]) {
  it(Component.name + " restores the preview before cancelling and ignores the late release", () => {
    const events: string[] = [];
    render(<Component label="Vocal" value={-0.25} min={-1} max={1} step={0.01}
      onLive={n => events.push("live " + n)} onCommit={n => events.push("commit " + n)}
      onCancel={n => events.push("cancel " + n)} />);
    const slider = screen.getByRole("slider");
    slider.setPointerCapture = () => {};
    slider.hasPointerCapture = () => false;
    slider.getBoundingClientRect = () => new DOMRect(0, 0, 100, 44);
    fireEvent.pointerDown(slider, { pointerId: 1, clientX: 25, shiftKey: true });
    fireEvent.pointerMove(slider, { pointerId: 1, clientX: 75, shiftKey: true });
    fireEvent.pointerCancel(slider, { pointerId: 1 });
    fireEvent.pointerUp(slider, { pointerId: 1, clientX: 75 });
    expect(events).toEqual(["live -0.15", "live -0.25", "cancel -0.25"]);
  });
}
