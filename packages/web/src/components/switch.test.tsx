import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Switch } from "./switch";

function Harness() {
  const [on, setOn] = useState(false);
  return (
    <Switch checked={on} onChange={(event) => setOn(event.target.checked)}>
      Meters
    </Switch>
  );
}

describe("Switch", () => {
  it("is a switch and toggles", async () => {
    render(<Harness />);
    const control = screen.getByRole("switch", { name: "Meters" });
    expect(control).toHaveProperty("checked", false);
    await userEvent.click(control);
    expect(control).toHaveProperty("checked", true);
  });

  it("does not toggle while disabled", async () => {
    render(<Switch disabled>Locked</Switch>);
    const control = screen.getByRole("switch", { name: "Locked" });
    expect(control).toHaveProperty("disabled", true);
    await userEvent.click(control);
    expect(control).toHaveProperty("checked", false);
  });
});

it("sends one boolean per Space or label press and keeps native form behavior", async () => {
  const user = userEvent.setup();
  const onCheckedChange = vi.fn();
  render(<form><Switch name="meters" value="visible" onCheckedChange={onCheckedChange} icons="both" size="sm">Meters</Switch>
    <button type="reset">Reset</button></form>);
  const control = screen.getByRole<HTMLInputElement>("switch");
  await user.tab();
  expect(document.activeElement).toBe(control);
  await user.keyboard(" ");
  expect(onCheckedChange).toHaveBeenCalledExactlyOnceWith(true);
  expect(new FormData(control.form!).get("meters")).toBe("visible");
  await user.click(screen.getByText("Meters"));
  expect(onCheckedChange.mock.calls).toEqual([[true],[false]]);
  await user.click(control);
  await user.click(screen.getByText("Reset"));
  expect(control.checked).toBe(false);
  expect(control.closest("label")?.hasAttribute("data-selected")).toBe(false);
});

it("keeps the input and focus while changing size and icons", () => {
  const {rerender} = render(<Switch aria-label="Loop" defaultChecked/>);
  const input = screen.getByRole("switch",{name:"Loop"});
  input.focus();
  rerender(<Switch aria-label="Loop" icons="selected" targetSize="touch" size="sm"/>);
  expect(document.activeElement).toBe(input);
  expect(input).toHaveProperty("checked",true);
});
