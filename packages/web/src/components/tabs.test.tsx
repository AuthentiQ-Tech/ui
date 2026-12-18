import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { Tabs } from "./tabs";

function Harness() {
  const [value, setValue] = useState("mix");
  return (
    <Tabs
      label="Inspector"
      value={value}
      onValueChange={setValue}
      items={[
        { value: "mix", label: "Mix" },
        { value: "takes", label: "Takes" },
        { value: "locked", label: "Locked", disabled: true },
      ]}
    />
  );
}

describe("Tabs", () => {
  it("selects a tab and moves with the arrow keys", () => {
    render(<Harness />);
    const mix = screen.getByRole("tab", { name: "Mix" });
    expect(mix.getAttribute("aria-selected")).toBe("true");
    expect(screen.getByRole("tab", { name: "Locked" }).hasAttribute("disabled")).toBe(true);
    fireEvent.keyDown(mix, { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "Takes" }).getAttribute("aria-selected")).toBe("true");
    fireEvent.keyDown(screen.getByRole("tab", { name: "Takes" }), { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "Mix" }).getAttribute("aria-selected")).toBe("true");
  });
});

it("keeps a keyboard entry when the controlled tab is unavailable", () => {
  render(<Tabs label="Guide" value="locked" onValueChange={() => {}} items={[
    {value:"locked",label:"Locked",disabled:true}, {value:"open",label:"Open"},
  ]}/>);
  expect(screen.getByRole("tab", {name:"Open"}).tabIndex).toBe(0);
});

it("focuses the next enabled tab even with punctuation in its ID", () => {
  const target = 'a"]';
  const changes: string[] = [];
  render(<Tabs label="Topics" value="start" onValueChange={id => changes.push(id)} items={[
    {value:"start", label:"Start"}, {value:target, label:"Next"},
  ]}/>);
  fireEvent.keyDown(screen.getByRole("tab",{name:"Start"}), {key:"ArrowRight"});
  expect(document.activeElement).toBe(screen.getByRole("tab",{name:"Next"}));
  expect(changes).toEqual([target]);
});
