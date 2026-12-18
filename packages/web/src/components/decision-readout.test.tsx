import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DecisionReadout } from "./decision-readout";

describe("DecisionReadout", () => {
  it("shows the three decisions", () => {
    render(<DecisionReadout label="Decisions" speech="open" duck="music" ride="vocal" />);
    expect(screen.getByRole("status", { name: "Decisions" }).textContent).toContain("Speech open");
    expect(screen.getByText("Duck music")).toBeTruthy();
    expect(screen.getByText("Ride vocal")).toBeTruthy();
  });
});
