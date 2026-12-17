import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { EmptyState } from "./empty-state";

describe("EmptyState", () => {
  it("names the empty condition", () => {
    render(<EmptyState title="Nothing recorded" supporting="Arm a channel to start." />);
    expect(screen.getByText("Nothing recorded")).toBeTruthy();
    expect(screen.getByText("Arm a channel to start.")).toBeTruthy();
  });
});
