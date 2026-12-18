import { fireEvent, render, screen } from "@testing-library/react";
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
    await userEvent.upload(input, file);
    expect(onFiles).toHaveBeenCalledTimes(2);
  });

  it("holds the file cue across child boundaries and ignores text", () => {
    render(<FileDrop label="Take" onFiles={vi.fn()}/>);
    const child = screen.getByText("Take");
    const target = child.closest("label")!;
    fireEvent.dragEnter(target, { dataTransfer: { types: ["text/plain"] } });
    expect(target.hasAttribute("data-dragging")).toBe(false);
    const dataTransfer = { types: ["Files"] };
    fireEvent.dragEnter(target, { dataTransfer });
    fireEvent.dragEnter(child, { dataTransfer });
    fireEvent.dragLeave(target, { dataTransfer });
    expect(target.hasAttribute("data-dragging")).toBe(true);
    fireEvent.dragLeave(child, { dataTransfer });
    expect(target.hasAttribute("data-dragging")).toBe(false);
  });

  it("describes errors and locks both paths during a drag", () => {
    const onFiles = vi.fn();
    const view = (disabled: boolean) => <FileDrop label="Take" hint="WAV" error="Try again" disabled={disabled} onFiles={onFiles}/>;
    const { rerender } = render(view(false));
    const input = screen.getByLabelText("Take");
    const target = screen.getByText("Take").closest("label")!;
    const dataTransfer = { types: ["Files"], files: [new File([], "take.wav")] };
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(screen.getByRole("alert").textContent).toBe("Try again");
    fireEvent.dragEnter(target, { dataTransfer });
    expect(target.hasAttribute("data-dragging")).toBe(true);
    rerender(view(true));
    expect(input.matches(":disabled")).toBe(true);
    fireEvent.drop(target, { dataTransfer });
    expect(onFiles).not.toHaveBeenCalled();
    rerender(view(false));
    expect(target.hasAttribute("data-dragging")).toBe(false);
    fireEvent.drop(target, { dataTransfer });
    expect(onFiles).toHaveBeenCalledWith(dataTransfer.files);
  });
});
