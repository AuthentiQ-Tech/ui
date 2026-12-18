import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { MonitorControls } from "./monitor-controls";

describe("MonitorControls", () => {
  it("mutes and calibrates", async () => {
    const user = userEvent.setup();
    const onMutedChange = vi.fn();
    const onCalibrate = vi.fn();
    render(<MonitorControls label="Headphones" level={-12} onMutedChange={onMutedChange} onCalibrate={onCalibrate} />);
    await user.click(screen.getByRole("button", { name: "Mute monitor" }));
    expect(onMutedChange).toHaveBeenCalledWith(true);
    await user.click(screen.getByRole("button", { name: "Calibrate" }));
    expect(onCalibrate).toHaveBeenCalledOnce();
  });

  it("changes the speaker waves while preserving the monitor button", () => {
    const props = { label: "Headphones", level: -12, onMutedChange: vi.fn() };
    const { rerender } = render(<MonitorControls {...props} />);
    const button = screen.getByRole("button", { name: "Mute monitor" });
    const wave = button.querySelector('[data-part="near"]');
    const before = wave?.getAttribute("d");
    rerender(<MonitorControls {...props} muted />);
    expect(screen.getByRole("button", { name: "Mute monitor", pressed: true })).toBe(button);
    expect(wave?.getAttribute("d")).not.toBe(before);
  });
});

it("previews before saving a half step and locks all actions", async () => {
  const user = userEvent.setup();
  const events: number[] = [];
  const props = {label:"Cue", level:0, maxLevel:12, levelStep:0.5,
    onLevelLive:(v:number) => events.push(v), onLevelCommit:(v:number) => events.push(v),
    onMutedChange:vi.fn(), onCalibrate:vi.fn()};
  const {rerender} = render(<MonitorControls {...props}/>);
  await user.tab();
  await user.keyboard("{ArrowRight}{End}");
  expect(events).toEqual([0.5, 0.5, 12, 12]);
  rerender(<MonitorControls {...props} disabled/>);
  await user.keyboard("{Home}");
  for (const button of screen.getAllByRole("button")) expect(button.hasAttribute("disabled")).toBe(true);
  expect(events).toHaveLength(4);
});
