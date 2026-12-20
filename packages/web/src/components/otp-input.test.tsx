import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { expect, it, vi } from "vitest";
import { OtpInput } from "./otp-input";

function Form() {
  const [code, setCode] = useState("");
  return <form><OtpInput label="Code" name="otp" value={code} onValueChange={setCode}/><button>Next</button></form>;
}

it("keeps leading zeroes, rejects letters and presents a single autofill stop", async () => {
  const user = userEvent.setup();
  render(<Form/>);
  const field = screen.getByRole("textbox", {name:"Code"});
  expect(field.getAttribute("autocomplete")).toBe("one-time-code");
  expect(field.getAttribute("inputmode")).toBe("numeric");
  await user.tab();
  await user.keyboard("0a234567");
  expect(field).toHaveProperty("value","023456");
  await user.keyboard("{ArrowLeft}{Backspace}9");
  expect(field).toHaveProperty("value","023496");
  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole("button"));
});

it("replaces an incomplete value on grouped paste and allows deletion", async () => {
  const user = userEvent.setup();
  render(<Form/>);
  const field = screen.getByRole("textbox");
  await user.tab();
  await user.keyboard("12");
  await user.paste("012-345");
  expect(field).toHaveProperty("value","012345");
  await user.keyboard("{Backspace}");
  expect(field).toHaveProperty("value","01234");
});

it("describes errors and skips disabled controls", async () => {
  const user = userEvent.setup();
  const change = vi.fn();
  render(<><OtpInput label="Disabled" disabled value="" onValueChange={change}/>
    <OtpInput label="Locked" readOnly length={4} error aria-describedby="issue" value="01" onValueChange={change}/>
    <p id="issue">Expired</p></>);
  await user.tab();
  const input = screen.getByRole("textbox", {name:"Locked"});
  expect(input.getAttribute("aria-invalid")).toBe("true");
  expect(input.getAttribute("aria-describedby")).toBe("issue");
  expect(document.activeElement).toBe(input);
  await user.paste("1234");
  expect(change).not.toHaveBeenCalled();
});
