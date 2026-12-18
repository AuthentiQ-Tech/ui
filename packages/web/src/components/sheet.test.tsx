import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { BottomSheet } from "./bottom-sheet";
import { SideSheet } from "./side-sheet";

for (const Sheet of [SideSheet, BottomSheet]) {
  it(Sheet.name + " leaves dismissal and surface changes under host control", () => {
    const onOpenChange = vi.fn();
    const props = { open: true, title: "Guide", onOpenChange };
    const { rerender } = render(<Sheet {...props} />);
    const panel = screen.getByRole("dialog");
    const close = screen.getByRole("button", { name: "Close" });
    close.focus();
    rerender(<Sheet {...props} solid />);
    expect(document.activeElement).toBe(close);
    expect(panel.hasAttribute("data-solid")).toBe(true);
    fireEvent.click(close);
    expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
    expect(panel.hasAttribute("open")).toBe(true);
    rerender(<Sheet {...props} open={false} />);
    expect(panel.hasAttribute("inert")).toBe(true);
  });
}
