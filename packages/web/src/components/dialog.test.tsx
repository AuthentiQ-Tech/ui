import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Dialog } from "./dialog";

describe("Dialog", () => {
  it("names the dialog and closes from the button", async () => {
    const onOpenChange = vi.fn();
    render(
      <Dialog open onOpenChange={onOpenChange} title="Delete the take">
        This removes the take.
      </Dialog>,
    );
    expect(screen.getByRole("dialog", { name: "Delete the take" })).toBeTruthy();
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});

it("ignores delayed close events after a controlled reopen", () => {
  const change = vi.fn();
  const view = (open:boolean) => <Dialog open={open} onOpenChange={change} title="Settings"/>;
  const {rerender} = render(view(true));
  const panel = screen.getByRole("dialog");
  rerender(view(false));
  panel.dispatchEvent(new Event("close"));
  rerender(view(true));
  panel.dispatchEvent(new Event("close"));
  expect(change).not.toHaveBeenCalled();
  panel.removeAttribute("open");
  panel.dispatchEvent(new Event("close"));
  expect(change).toHaveBeenCalledExactlyOnceWith(false);
});
