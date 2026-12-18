import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StatusIndicator } from "./status-indicator";

describe("StatusIndicator", () => {
  it("renders the lamp and the label in the status color", () => {
    render(<StatusIndicator status="success">Connected</StatusIndicator>);
    const label = screen.getByText("Connected");
    expect(label.className).toContain("text-success");
    expect(label.querySelector("span")?.className).toContain("bg-current");
  });

  it("defaults to the neutral color", () => {
    render(<StatusIndicator>Idle</StatusIndicator>);
    expect(screen.getByText("Idle").className).toContain("text-on-surface-variant");
  });
});

it("names a standalone lamp without creating a live region", () => {
  render(<StatusIndicator variant="tonal" size="sm" status="warning" aria-label="Unstable"/>);
  const lamp = screen.getByRole("img",{name:"Unstable"});
  expect(lamp.className).toContain("text-on-warning-container");
  expect(lamp.tabIndex).toBe(-1);
  expect(screen.queryByRole("status")).toBeNull();
});

it("keeps the lamp mounted on a change and supports still readouts", () => {
  const {rerender} = render(<StatusIndicator>Idle</StatusIndicator>);
  const lamp = screen.getByText("Idle").firstElementChild;
  rerender(<StatusIndicator status="info" animate={false}>Speech active</StatusIndicator>);
  expect(screen.getByText("Speech active").firstElementChild).toBe(lamp);
  expect(lamp?.childElementCount).toBe(0);
});
