import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { clearToasts, Snackbar, toast } from "./snackbar";

afterEach(() => {
  clearToasts();
});

describe("Snackbar", () => {
  it("shows one snack and then the next", async () => {
    const onAction = vi.fn();
    render(<Snackbar />);
    act(() => {
      toast("Take saved", { label: "Undo", onAction, duration: 60_000 });
      toast("Next take", { duration: 60_000 });
    });
    expect(screen.getByRole("status").textContent).toContain("Take saved");
    expect(screen.getByRole("status").textContent).not.toContain("Next take");
    await userEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(onAction).toHaveBeenCalledOnce();
    expect(screen.getByRole("status").textContent).toContain("Next take");
  });
});
