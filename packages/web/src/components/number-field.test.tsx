import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { NumberField } from "./number-field";

function Harness() {
  const [value, setValue] = useState<number | null>(0);
  return <NumberField label="Gain" unit="dB" value={value} onValueChange={setValue} />;
}

describe("NumberField", () => {
  it("parses a number and steps with the arrow keys", async () => {
    render(<Harness />);
    const field = screen.getByRole("textbox", { name: "Gain" });
    await userEvent.clear(field);
    await userEvent.type(field, "3");
    expect(field).toHaveProperty("value", "3");
    field.focus();
    await userEvent.keyboard("{ArrowUp}");
    expect(field).toHaveProperty("value", "4");
    expect(screen.getByText("dB")).toBeTruthy();
  });
});
