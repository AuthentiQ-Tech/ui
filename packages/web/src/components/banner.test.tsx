import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Banner } from "./banner";

describe("Banner", () => {
  it("exposes the message as a status", () => {
    render(<Banner tone="warning">Autosave is off</Banner>);
    const status = screen.getByRole("status");
    expect(status.textContent).toContain("Autosave is off");
    expect(status.querySelector(".aq-banner-mark")?.className).toContain("bg-warning-container");
    expect(status.className).toContain("bg-surface-container");
  });
});

it("keeps the action focused when severity changes", () => {
  const action = <button>Dismiss</button>;
  const { rerender } = render(<Banner action={action}>Saving</Banner>);
  const button = screen.getByRole("button");
  button.focus();
  rerender(<Banner tone="error" action={action}>Save failed</Banner>);
  expect(document.activeElement).toBe(button);
  expect(screen.getByRole("status").textContent).toContain("Save failed");
});
