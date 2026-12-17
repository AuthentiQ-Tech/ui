import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SplitButton } from "./split-button";

describe("SplitButton", () => {
  it("runs the primary action and a menu action", async () => {
    const onClick = vi.fn();
    const onSelect = vi.fn();
    render(<SplitButton label="Publish" onClick={onClick} onSelect={onSelect} items={[{ value: "copy", label: "Duplicate" }]} />);
    await userEvent.click(screen.getByRole("button", { name: "Publish" }));
    expect(onClick).toHaveBeenCalledOnce();
    await userEvent.click(screen.getByRole("button", { name: "Publish menu" }));
    await userEvent.click(screen.getByRole("menuitem", { name: "Duplicate" }));
    expect(onSelect).toHaveBeenCalledWith("copy");
  });
});
