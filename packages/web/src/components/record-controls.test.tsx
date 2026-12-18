import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { RecordControls } from "./record-controls";

describe("RecordControls", () => {
  it("starts a recording", async () => {
    const user = userEvent.setup();
    const onRecordChange = vi.fn();
    render(<RecordControls label="Take" recording={false} onRecordChange={onRecordChange} />);
    await user.click(screen.getByRole("button", { name: "Record" }));
    expect(onRecordChange).toHaveBeenCalledWith(true);
    expect(screen.getByText("Ready")).toBeTruthy();
  });

  it("morphs the mounted control into Stop recording", () => {
    const { rerender } = render(<RecordControls label="Take" />);
    const frame = screen.getByRole("button", { name: "Record" }).querySelector('[data-part="frame"]');
    const ring = frame?.getAttribute("d");
    rerender(<RecordControls label="Take" recording />);
    expect(screen.getByRole("button", { name: "Stop recording" }).querySelector('[data-part="frame"]')).toBe(frame);
    expect(frame?.getAttribute("d")).not.toBe(ring);
  });
  it("blocks duplicate requests without losing the confirmed take or focus", async () => {
    const user = userEvent.setup();
    const send = vi.fn();
    const { rerender } = render(<RecordControls label="Take" recording pending onRecordChange={send} />);
    await user.tab();
    await user.keyboard("{Enter} ");
    expect(send).not.toHaveBeenCalled();
    expect(screen.getByRole("button").hasAttribute("aria-pressed")).toBe(false);
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Stop recording" }));
    rerender(<RecordControls label="Take" recording onRecordChange={send} />);
    await user.keyboard(" ");
    expect(send).toHaveBeenCalledWith(false);
    rerender(<RecordControls label="Take" />);
    expect(screen.getByRole("button").hasAttribute("disabled")).toBe(true);
  });
});
