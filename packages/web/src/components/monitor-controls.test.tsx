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
});
