import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { TextField } from "./text-field";

function Clearable() {
  const [value, setValue] = useState("Take 1");
  return <TextField label="Name" clearable value={value} onChange={(event) => setValue(event.target.value)} />;
}

describe("TextField", () => {
  it("associates the label and reports an error", () => {
    render(<TextField label="Session" error errorText="Required" />);
    const field = screen.getByRole("textbox", { name: "Session" });
    expect(field).toHaveProperty("ariaInvalid", "true");
    expect(screen.getByText("Required").id).toBe(field.getAttribute("aria-describedby"));
  });

  it("clears a value and toggles password visibility", async () => {
    render(
      <>
        <Clearable />
        <TextField label="Secret" type="password" />
      </>,
    );
    const name = screen.getByRole("textbox", { name: "Name" });
    expect(name).toHaveProperty("value", "Take 1");
    await userEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(name).toHaveProperty("value", "");
    const secret = screen.getByLabelText("Secret");
    expect(secret).toHaveProperty("type", "password");
    await userEvent.click(screen.getByRole("button", { name: "Show password" }));
    expect(secret).toHaveProperty("type", "text");
  });

  it("does not edit a disabled field", async () => {
    render(<TextField label="Locked" disabled />);
    const field = screen.getByRole("textbox", { name: "Locked" });
    expect(field).toHaveProperty("disabled", true);
    await userEvent.type(field, "nope");
    expect(field).toHaveProperty("value", "");
  });
});
