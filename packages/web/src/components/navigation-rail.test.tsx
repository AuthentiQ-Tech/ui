import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { NavigationRail } from "./navigation-rail";

function Harness() {
  const [value, setValue] = useState("board");
  return (
    <NavigationRail
      label="Sections"
      value={value}
      onValueChange={setValue}
      items={[
        { value: "board", label: "Board", icon: <span>o</span>, selectedIcon: <span>f</span> },
        { value: "library", label: "Library", icon: <span>o</span> },
      ]}
    />
  );
}

describe("NavigationRail", () => {
  it("marks the selected destination and changes it", () => {
    render(<Harness />);
    expect(screen.getByRole("button", { name: "Board" }).getAttribute("aria-current")).toBe("page");
    fireEvent.click(screen.getByRole("button", { name: "Library" }));
    expect(screen.getByRole("button", { name: "Library" }).getAttribute("aria-current")).toBe("page");
  });
});

it("ignores unavailable destinations", () => {
  const changes: string[] = [];
  render(<NavigationRail label="Sections" value="one" onValueChange={id => changes.push(id)}
    items={[{value:"two",label:"Two",icon:null,disabled:true}]}/>);
  fireEvent.click(screen.getByRole("button", {name:"Two"}));
  expect(changes).toEqual([]);
});
