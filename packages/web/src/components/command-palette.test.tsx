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
it("distinguishes duplicate labels and skips unavailable IDs", async () => {
  const run = vi.fn();
  const close = vi.fn();
  render(<CommandPalette open onOpenChange={close} label="Commands" onSelect={run}
    items={[{value:"a",label:"Recall"}, {value:"b",label:"Locked",disabled:true}, {value:"c",label:"Recall"}]}/>);
  expect(document.activeElement).toBe(screen.getByRole("combobox"));
  await userEvent.keyboard("{ArrowDown}{Enter}");
  expect(run).toHaveBeenCalledExactlyOnceWith("c");
  expect(close).toHaveBeenCalledExactlyOnceWith(false);
});
