import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CommandPalette } from "./command-palette";

describe("CommandPalette", () => {
  it("filters and chooses a command", async () => {
    const onSelect = vi.fn();
    render(
      <CommandPalette
        open
        onOpenChange={() => undefined}
        label="Commands"
        onSelect={onSelect}
        items={[
          { value: "save", label: "Save mix" },
          { value: "bounce", label: "Bounce mix" },
        ]}
      />,
    );
    await userEvent.type(screen.getByRole("combobox"), "bounce");
    await userEvent.click(screen.getByRole("option", { name: "Bounce mix" }));
    expect(onSelect).toHaveBeenCalledWith("bounce");
  });
});