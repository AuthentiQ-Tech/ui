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
