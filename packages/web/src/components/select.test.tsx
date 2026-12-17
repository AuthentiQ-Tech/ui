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
