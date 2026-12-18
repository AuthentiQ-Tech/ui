import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { Select } from "./select";

const items = [
  { value: "mic", label: "Mic" },
  { value: "line", label: "Line", disabled: true },
  { value: "dante", label: "Dante" },
] as const;

function Harness() {
  const [value, setValue] = useState("mic");
  return <Select label="Source" items={items} value={value} onValueChange={setValue} />;
}

describe("Select", () => {
  it("opens and chooses an option", async () => {
    render(<Harness />);
    await userEvent.click(screen.getByRole("button", { name: /Source/ }));
    await userEvent.click(screen.getByRole("option", { name: "Dante" }));
    expect(screen.getByRole("button", { name: /Source/ }).textContent).toContain("Dante");
  });

  it("skips a disabled option with the arrow keys", async () => {
    render(<Harness />);
    const field = screen.getByRole("button", { name: /Source/ });
    field.focus();
    await userEvent.keyboard("{ArrowDown}");
    expect(field.textContent).toContain("Dante");
  });
});

it("blocks disabled and read-only choices",async ()=>{
  const chosen:string[] = [];
  const props = {label:"Source",items,value:"mic",onValueChange:(v:string)=>chosen.push(v)};
  const {rerender} = render(<Select {...props} disabled/>);
  const button = screen.getByRole("button");
  await userEvent.click(button);
  expect(screen.queryByRole("listbox")).toBeNull();
  rerender(<Select {...props} readOnly/>);
  await userEvent.click(button);
  await userEvent.keyboard("{ArrowDown}");
  expect(chosen).toEqual([]);
  expect(screen.queryByRole("listbox")).toBeNull();
});

it("keeps the saved value while an open list is explored",async ()=>{
  render(<Harness/>);
  const button = screen.getByRole("button");
  await userEvent.click(button);
  await userEvent.keyboard("{ArrowDown}");
  expect(button.textContent).toContain("Mic");
  expect(screen.getByRole("option",{name:"Dante"}).hasAttribute("data-active")).toBe(true);
  await userEvent.keyboard("{Enter}");
  expect(button.textContent).toContain("Dante");
});
