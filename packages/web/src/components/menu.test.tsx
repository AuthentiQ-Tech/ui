import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Menu } from "./menu";

describe("Menu", () => {
  it("selects an enabled item", async () => {
    const onSelect = vi.fn();
    render(
      <Menu
        label="Marker menu"
        onSelect={onSelect}
        items={[
          { value: "sermon", label: "Sermon" },
          { value: "locked", label: "Locked", disabled: true },
        ]}
      />,
    );
    await userEvent.click(screen.getByRole("button", { name: "Marker menu" }));
    expect(screen.getByRole("menuitem", { name: "Locked" }).hasAttribute("disabled")).toBe(true);
    await userEvent.click(screen.getByRole("menuitem", { name: "Sermon" }));
    expect(onSelect).toHaveBeenCalledWith("sermon");
  });
});

it("labels custom triggers, skips disabled items and restores focus on Escape", async () => {
  const user = userEvent.setup();
  const items = [{value:"a",label:"Archive",disabled:true}, {value:"b",label:"Backup"}];
  render(<Menu label="Actions" trigger="…" items={items} onSelect={vi.fn()}/>);
  const trigger = screen.getByRole("button", {name:"Actions"});
  trigger.focus();
  await user.keyboard("{ArrowDown}");
  expect(document.activeElement).toBe(screen.getByRole("menuitem", {name:"Backup"}));
  await user.keyboard("{Escape}");
  expect(screen.queryByRole("menu")).toBeNull();
  expect(document.activeElement).toBe(trigger);
});

it("disables empty menus and explicitly disabled triggers", () => {
  render(<><Menu label="Empty" items={[]} onSelect={vi.fn()}/>
    <Menu disabled label="Locked" items={[{value:"a",label:"Archive"}]} onSelect={vi.fn()}/></>);
  for (const button of screen.getAllByRole("button")) expect(button.hasAttribute("disabled")).toBe(true);
});
