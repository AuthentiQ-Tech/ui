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

it("keeps alternatives available when the main action is disabled", async () => {
  const user = userEvent.setup();
  const onSelect = vi.fn();
  render(<SplitButton label="Publish" menuLabel="Alternatives" primaryDisabled onClick={vi.fn()}
    onSelect={onSelect} items={[{value:"copy", label:"Duplicate"}]}/>);
  expect(screen.getByRole("button", {name:"Publish"}).hasAttribute("disabled")).toBe(true);
  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole("button", {name:"Alternatives"}));
  await user.keyboard("{Enter}");
  await user.keyboard("{Enter}");
  expect(onSelect).toHaveBeenCalledExactlyOnceWith("copy");
});

it("disables just the empty menu or both targets", () => {
  const props = {label:"Save", items:[], onSelect:vi.fn(), onClick:vi.fn()};
  const {rerender} = render(<SplitButton {...props}/>);
  expect(screen.getByRole("button", {name:"Save"}).hasAttribute("disabled")).toBe(false);
  expect(screen.getByRole("button", {name:"Save menu"}).hasAttribute("disabled")).toBe(true);
  rerender(<SplitButton {...props} disabled/>);
  for (const button of screen.getAllByRole("button")) expect(button.hasAttribute("disabled")).toBe(true);
});
