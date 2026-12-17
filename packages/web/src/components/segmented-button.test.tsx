import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { SegmentedButton, type SegmentedButtonItem } from "./segmented-button";

const items: readonly SegmentedButtonItem[] = [
  { value: "input", label: "Input" },
  { value: "bus", label: "Bus", disabled: true },
  { value: "output", label: "Output" },
];

function SingleHarness() {
  const [value, setValue] = useState("input");
  return <SegmentedButton aria-label="Scope" selection="single" value={value} onValueChange={setValue} items={items} />;
}

function MultipleHarness() {
  const [value, setValue] = useState<string[]>(["input"]);
  return <SegmentedButton aria-label="Meters" selection="multiple" value={value} onValueChange={setValue} items={items} />;
}

describe("SegmentedButton", () => {
  it("exposes a radiogroup and keeps one selection", async () => {
    render(<SingleHarness />);
    const input = screen.getByRole("radio", { name: "Input" });
    const output = screen.getByRole("radio", { name: "Output" });
    expect(input.getAttribute("aria-checked")).toBe("true");
    expect(screen.getByRole("radio", { name: "Bus" })).toHaveProperty("disabled", true);
    await userEvent.click(output);
    expect(output.getAttribute("aria-checked")).toBe("true");
    expect(input.getAttribute("aria-checked")).toBe("false");
  });

  it("moves the single selection with arrow keys and skips disabled segments", async () => {
    render(<SingleHarness />);
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("radio", { name: "Output" }).getAttribute("aria-checked")).toBe("true");
  });

  it("toggles each segment in a multiple set", async () => {
    render(<MultipleHarness />);
    const input = screen.getByRole("button", { name: "Input" });
    const output = screen.getByRole("button", { name: "Output" });
    expect(input.getAttribute("aria-pressed")).toBe("true");
    await userEvent.click(output);
    expect(output.getAttribute("aria-pressed")).toBe("true");
    expect(input.getAttribute("aria-pressed")).toBe("true");
    await userEvent.click(input);
    expect(input.getAttribute("aria-pressed")).toBe("false");
  });

  it("does not change a disabled set", async () => {
    const onValueChange = vi.fn();
    render(
      <SegmentedButton
        aria-label="Scope"
        selection="single"
        value="input"
        onValueChange={onValueChange}
        disabled
        items={items}
      />,
    );
    await userEvent.click(screen.getByRole("radio", { name: "Output" }));
    expect(onValueChange).not.toHaveBeenCalled();
  });
});
