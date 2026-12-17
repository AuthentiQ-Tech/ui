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
