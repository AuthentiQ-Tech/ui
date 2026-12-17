import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { Checkbox } from "./checkbox";

function Harness() {
  const [checked, setChecked] = useState(false);
  return (
    <Checkbox checked={checked} onChange={(event) => setChecked(event.target.checked)}>
      Archive
    </Checkbox>
  );
}

describe("Checkbox", () => {
  it("toggles with click and keyboard", async () => {
    render(<Harness />);
    const box = screen.getByRole("checkbox", { name: "Archive" });
    expect(box).toHaveProperty("checked", false);
    await userEvent.click(box);
    expect(box).toHaveProperty("checked", true);
    box.focus();
    await userEvent.keyboard(" ");
    expect(box).toHaveProperty("checked", false);
  });

  it("marks indeterminate and does not activate while disabled", async () => {
    render(
      <Checkbox indeterminate disabled>
        All
      </Checkbox>,
    );
    const box = screen.getByRole("checkbox", { name: "All" });
    expect(box).toHaveProperty("indeterminate", true);
    expect(box).toHaveProperty("disabled", true);
    await userEvent.click(box);
    expect(box).toHaveProperty("checked", false);
  });

  it("uses the error color when error is set", () => {
    render(<Checkbox error>Confirm</Checkbox>);
    expect(screen.getByText("Confirm").closest("label")?.hasAttribute("data-error")).toBe(true);
  });
});
