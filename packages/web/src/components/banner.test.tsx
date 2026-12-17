import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Banner } from "./banner";

describe("Banner", () => {
  it("exposes the message as a status", () => {
    render(<Banner tone="warning">Autosave is off</Banner>);
    const status = screen.getByRole("status");
    expect(status.textContent).toContain("Autosave is off");
    expect(status.className).toContain("bg-warning-container");
  });
});
