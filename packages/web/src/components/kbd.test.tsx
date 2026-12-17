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
