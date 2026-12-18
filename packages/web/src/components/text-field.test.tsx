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

it("preserves caller hints, affixes and the native placeholder", () => {
  render(<TextField label="File" id="sample" aria-describedby="external" prefix="/" suffix=".wav"
    placeholder="Name" supportingText="Stereo"/>);
  const input = screen.getByRole("textbox",{name:"File"});
  expect(input.getAttribute("aria-describedby")).toBe("external sample-prefix sample-suffix sample-support");
  expect(input).toHaveProperty("placeholder","Name");
});

it("disables password actions and hides clearing when locked", () => {
  render(<TextField label="Secret" type="password" defaultValue="test" disabled clearable/>);
  expect(screen.getByRole("button",{name:"Show password"})).toHaveProperty("disabled",true);
  expect(screen.queryByRole("button",{name:"Clear"})).toBeNull();
});
