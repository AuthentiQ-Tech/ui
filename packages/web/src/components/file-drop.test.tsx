import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { FileDrop } from "./file-drop";

describe("FileDrop", () => {
  it("reports a chosen file", async () => {
    const onFiles = vi.fn();
    render(<FileDrop label="Session file" hint="WAV or AIFF" onFiles={onFiles} />);
    const input = screen.getByLabelText(/Session file/);
    const file = new File(["x"], "take.wav", { type: "audio/wav" });
    await userEvent.upload(input, file);
    expect(onFiles).toHaveBeenCalledOnce();
  });
});