import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Kbd } from "./kbd";

describe("Kbd", () => {
  it("renders a keycap", () => {
    render(<Kbd>Shift</Kbd>);
    const cap = screen.getByText("Shift");
    expect(cap.tagName).toBe("KBD");
    expect(cap.className).toContain("bg-surface-container");
    expect(cap.className).toContain("text-label-small");
  });
});

it("stays passive while showing a press and lets disabled override it", () => {
  const {rerender} = render(<Kbd variant="inverse" size="lg" pressed>Space</Kbd>);
  const key = screen.getByText("Space");
  expect(key.tabIndex).toBe(-1);
  expect(key.className).toContain("bg-inverse-surface");
  expect(key.hasAttribute("data-pressed")).toBe(true);
  rerender(<Kbd disabled pressed>Space</Kbd>);
  expect(key.hasAttribute("data-disabled")).toBe(true);
  expect(key.hasAttribute("data-pressed")).toBe(false);
});
