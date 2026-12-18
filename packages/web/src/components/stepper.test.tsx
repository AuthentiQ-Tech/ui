import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { Stepper } from "./stepper";

function Harness() {
  const [value, setValue] = useState("name");
  return (
    <Stepper
      label="Setup"
      value={value}
      onValueChange={setValue}
      steps={[
        { value: "name", label: "Name" },
        { value: "device", label: "Device" },
      ]}
    />
  );
}

describe("Stepper", () => {
  it("marks the current step and moves when a step is chosen", () => {
    render(<Harness />);
    expect(screen.getByRole("button", { name: "Name" }).getAttribute("aria-current")).toBe("step");
    fireEvent.click(screen.getByRole("button", { name: "Device" }));
    expect(screen.getByRole("button", { name: "Device" }).getAttribute("aria-current")).toBe("step");
  });
});

it("leaves the current step and callback untouched on disabled activation", () => {
  const calls: string[] = [];
  render(<Stepper label="Setup" steps={[{value:"a",label:"Start"},{value:"b",label:"Finish",disabled:true}]}
    value="a" onValueChange={v=>calls.push(v)}/>);
  fireEvent.click(screen.getByRole("button",{name:"Finish"}));
  expect(calls).toEqual([]);
  expect(screen.getByRole("button",{name:"Start"}).getAttribute("aria-current")).toBe("step");
});

it("keeps the number and check mounted while progress reverses", () => {
  render(<Harness/>);
  const first = screen.getByRole("button",{name:"Name"});
  const check = first.querySelector("svg");
  expect(check).toBeTruthy();
  fireEvent.click(screen.getByRole("button",{name:"Device"}));
  expect(first.hasAttribute("data-complete")).toBe(true);
  expect(first.querySelector("svg")).toBe(check);
  fireEvent.click(first);
  expect(first.hasAttribute("data-complete")).toBe(false);
  expect(first.querySelector("svg")).toBe(check);
});
