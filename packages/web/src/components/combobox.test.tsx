import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { Combobox } from "./combobox";

const items = [
  { value: "hall", label: "Hall" },
  { value: "room", label: "Room" },
] as const;

function Harness() {
  const [value, setValue] = useState("hall");
  return <Combobox label="Preset" items={items} value={value} onValueChange={setValue} />;
}

describe("Combobox", () => {
  it("filters and chooses the first match", async () => {
    render(<Harness />);
    const field = screen.getByRole("combobox", { name: "Preset" });
    await userEvent.clear(field);
    await userEvent.type(field, "ro{Enter}");
    expect(field).toHaveProperty("value", "Room");
  });
});

it("tracks controlled changes, filters disabled items and rolls back on Escape",async ()=>{
  const chosen:string[] = [];
  const props = {label:"Preset",items:[...items,{value:"spring",label:"Spring",disabled:true}],onValueChange:(v:string)=>chosen.push(v)};
  const {rerender} = render(<Combobox {...props} value="hall"/>);
  const input = screen.getByRole("combobox");
  rerender(<Combobox {...props} value="room"/>);
  expect(input).toHaveProperty("value","Room");
  await userEvent.clear(input);
  await userEvent.type(input,"spr{Enter}{Escape}");
  expect(chosen).toEqual([]);
  expect(input).toHaveProperty("value","Room");
  rerender(<Combobox {...props} value="room" disabled/>);
  await userEvent.click(input);
  expect(screen.queryByRole("listbox")).toBeNull();
});
