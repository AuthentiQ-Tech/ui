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
});
