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

it("keeps partial controlled drafts and restores the starting value on Escape", async () => {
  render(<Harness/>);
  const input = screen.getByRole("textbox");
  await userEvent.clear(input);
  await userEvent.type(input,"-1.");
  expect(input).toHaveProperty("value","-1.");
  await userEvent.keyboard("25{Escape}");
  expect(input).toHaveProperty("value","0");
});

it("normalizes inspector commits once, restores invalid drafts and steps decimals", async () => {
  const commits: (number|null)[] = [];
  const live: (number|null)[] = [];
  render(<NumberField label="Gain" step={0.1} min={-12} max={12} emptyValue={0}
    onValueChange={v=>live.push(v)} onCommit={v=>commits.push(v)}/>);
  const input = screen.getByRole("textbox");
  await userEvent.type(input,"-15.2{Enter}");
  expect(live).toContain(-15.2);
  expect(commits).toEqual([-12]);
  await userEvent.clear(input);
  await userEvent.type(input,"0.2{ArrowUp}");
  expect(input).toHaveProperty("value","0.3");
  await userEvent.tab();
  await userEvent.clear(input);
  await userEvent.type(input,"invalid{Enter}");
  expect(input).toHaveProperty("value","0.3");
  expect(commits).toEqual([-12,0.3]);
  await userEvent.clear(input);
  await userEvent.tab();
  expect(commits).toEqual([-12,0.3,0]);
});

it("leaves a read-only value unchanged", async () => {
  render(<NumberField label="Frequency" defaultValue={1000} readOnly clearable/>);
  await userEvent.type(screen.getByRole("textbox"),"{ArrowUp}");
  expect(screen.getByRole("textbox")).toHaveProperty("value","1000");
  expect(screen.queryByRole("button")).toBeNull();
});
