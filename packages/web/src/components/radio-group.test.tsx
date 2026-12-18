import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { RadioGroup } from "./radio-group";

const items = [
  { value: "a", label: "Analog" },
  { value: "b", label: "Digital", disabled: true },
  { value: "c", label: "Dante" },
] as const;

function Harness() {
  const [value, setValue] = useState("a");
  return <RadioGroup aria-label="Input" value={value} onValueChange={setValue} items={items} />;
}

describe("RadioGroup", () => {
  it("selects one option and skips a disabled option", async () => {
    render(<Harness />);
    const analog = screen.getByRole("radio", { name: "Analog" });
    const dante = screen.getByRole("radio", { name: "Dante" });
    expect(analog).toHaveProperty("checked", true);
    expect(screen.getByRole("radio", { name: "Digital" })).toHaveProperty("disabled", true);
    await userEvent.click(dante);
    expect(dante).toHaveProperty("checked", true);
    expect(analog).toHaveProperty("checked", false);
  });

  it("does not change a disabled group", async () => {
    const onValueChange = vi.fn();
    render(<RadioGroup aria-label="Input" value="a" onValueChange={onValueChange} disabled items={items} />);
    await userEvent.click(screen.getByRole("radio", { name: "Dante" }));
    expect(onValueChange).not.toHaveBeenCalled();
  });
});

it("uses the native arrow sequence and skips disabled choices", async () => {
  render(<Harness/>);
  const user = userEvent.setup();
  const first = screen.getByRole("radio",{name:"Analog"});
  first.focus();
  await user.keyboard("{ArrowDown}");
  const last = screen.getByRole("radio",{name:"Dante"});
  expect(document.activeElement).toBe(last);
  expect(last).toHaveProperty("checked",true);
  await user.keyboard("{ArrowDown}");
  expect(document.activeElement).toBe(first);
});

it("exposes validation and serializes only the selected option", () => {
  const {rerender} = render(<form><RadioGroup aria-label="Input" name="input" items={items} value=""
    required error orientation="horizontal" onValueChange={()=>undefined}/></form>);
  const group = screen.getByRole("radiogroup",{name:"Input"});
  expect(group.getAttribute("aria-invalid")).toBe("true");
  expect(group.getAttribute("aria-orientation")).toBe("horizontal");
  const form = group.closest("form")!;
  expect(form.checkValidity()).toBe(false);
  rerender(<form><RadioGroup aria-label="Input" name="input" items={items} value="c"
    required onValueChange={()=>undefined}/></form>);
  expect(form.checkValidity()).toBe(true);
  expect(new FormData(form).getAll("input")).toEqual(["c"]);
});
