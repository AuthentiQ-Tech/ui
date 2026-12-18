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

it("uses the native form value and reflects mixed, checked and error independently", async () => {
  const {rerender} = render(<form><Checkbox name="take" value="room" checked indeterminate error readOnly>Room</Checkbox></form>);
  const box = screen.getByRole<HTMLInputElement>("checkbox", {name:"Room"});
  expect(box.indeterminate).toBe(true);
  expect(box.getAttribute("aria-invalid")).toBe("true");
  expect(new FormData(box.form!).get("take")).toBe("room");
  box.focus();
  rerender(<form><Checkbox name="take" value="room" checked readOnly targetSize="touch">Room</Checkbox></form>);
  expect(box.indeterminate).toBe(false);
  expect(document.activeElement).toBe(box);
  expect(box.hasAttribute("aria-invalid")).toBe(false);
});

it("supports a standalone named checkbox and uncontrolled label activation", async () => {
  render(<><Checkbox aria-label="Room to House"/><Checkbox defaultChecked>Track</Checkbox></>);
  const user = userEvent.setup();
  await user.click(screen.getByText("Track"));
  expect(screen.getByRole("checkbox",{name:"Track"})).toHaveProperty("checked",false);
  expect(screen.getByText("Track").closest("label")?.hasAttribute("data-selected")).toBe(false);
  await user.click(screen.getByRole("checkbox",{name:"Room to House"}));
  expect(screen.getByRole("checkbox",{name:"Room to House"})).toHaveProperty("checked",true);
});
