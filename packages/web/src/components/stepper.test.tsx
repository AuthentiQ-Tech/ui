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
