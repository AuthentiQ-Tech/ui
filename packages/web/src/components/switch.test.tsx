import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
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
