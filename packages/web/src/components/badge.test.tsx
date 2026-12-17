import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Badge } from "./badge";

describe("Badge", () => {
  it("renders a dot without a count", () => {
    render(<Badge data-testid="dot" />);
    const badge = screen.getByTestId("dot");
    expect(badge.textContent).toBe("");
    expect(badge.className).toContain("size-1.5");
    expect(badge.className).toContain("bg-error");
  });

  it("shows a capped count", () => {
    render(<Badge count={1200} />);
    const badge = screen.getByText("999+");
    expect(badge.className).toContain("text-label-small");
    expect(badge.className).toContain("text-on-error");
  });
});
