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

it("gives each visible message its full duration and cancels on clear", () => {
  vi.useFakeTimers();
  try {
    render(<Snackbar />);
    act(() => {
      toast("First", { duration: 500 });
      toast("Second", { duration: 100 });
    });
    act(() => vi.advanceTimersByTime(500));
    expect(screen.getByRole("status").textContent).toBe("Second");
    act(() => vi.advanceTimersByTime(100));
    expect(screen.getByRole("status").textContent).toBe("");
    act(() => { toast("Last"); });
    act(clearToasts);
    expect(vi.getTimerCount()).toBe(0);
  } finally {
    vi.useRealTimers();
  }
});

it("holds a keyboard action until focus leaves, then restarts the interval", () => {
  vi.useFakeTimers();
  try {
    render(<Snackbar />);
    act(() => { toast("Saved", { label: "Undo", onAction: vi.fn(), duration: 500 }); });
    const undo = screen.getByRole("button", { name: "Undo" });
    act(() => vi.advanceTimersByTime(400));
    act(() => undo.focus());
    act(() => vi.advanceTimersByTime(1000));
    expect(document.activeElement).toBe(undo);
    act(() => undo.blur());
    act(() => vi.advanceTimersByTime(499));
    expect(screen.getByRole("status").textContent).toContain("Saved");
    act(() => vi.advanceTimersByTime(1));
    expect(screen.getByRole("status").textContent).toBe("");
  } finally {
    vi.useRealTimers();
  }
});

it("waits for a visible tab and restarts the full interval on return", () => {
  vi.useFakeTimers();
  const hidden = vi.spyOn(document, "hidden", "get").mockReturnValue(true);
  try {
    render(<Snackbar />);
    act(() => { toast("Saved", { duration: 500 }); });
    const setHidden = (value: boolean) => {
      hidden.mockReturnValue(value);
      act(() => { document.dispatchEvent(new Event("visibilitychange")); });
    };
    act(() => vi.advanceTimersByTime(1000));
    expect(screen.getByRole("status").textContent).toBe("Saved");
    setHidden(false);
    act(() => vi.advanceTimersByTime(400));
    setHidden(true);
    act(() => vi.advanceTimersByTime(1000));
    setHidden(false);
    act(() => vi.advanceTimersByTime(499));
    expect(screen.getByRole("status").textContent).toBe("Saved");
    act(() => vi.advanceTimersByTime(1));
    expect(screen.getByRole("status").textContent).toBe("");
  } finally {
    hidden.mockRestore();
    vi.useRealTimers();
  }
});
