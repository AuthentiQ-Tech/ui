import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DecisionReadout } from "./decision-readout";

describe("DecisionReadout", () => {
  it("shows the three decisions", () => {
    render(<DecisionReadout label="Decisions" speech="open" duck="music" ride="vocal" />);
    expect(screen.getByRole("status", { name: "Decisions" }).textContent).toContain("Speech open");
    expect(screen.getByText("music")).toBeTruthy();
    expect(screen.getByText("vocal")).toBeTruthy();
  });
});

it("clears stale decisions while preserving a measured zero", () => {
  const view = render(<DecisionReadout label="Monitor" speech="Active" duck="0.65" ride="-3.2 dB" />);
  const rows = screen.getByRole("status").querySelectorAll("p");
  view.rerender(<DecisionReadout label="Monitor" speech=" " duck="0.00" />);
  expect(screen.getAllByText("No data")).toHaveLength(2);
  expect(rows[1]?.textContent).toBe("Duck 0.00");
  expect(screen.queryByText("Active")).toBeNull();
  expect(screen.queryByText("-3.2 dB")).toBeNull();
});

it("formats complete Lab frames and distinguishes silence, idle and missing", () => {
  const frame = { speechActive: false, duckDepth: 0, vocalRideDb: -100 };
  const view = render(<DecisionReadout label="Mix" frame={frame}/>);
  expect(screen.getByText("Idle")).toBeTruthy();
  expect(screen.getByText("−∞ dB")).toBeTruthy();
  view.rerender(<DecisionReadout label="Mix" frame={null}/>);
  expect(screen.getAllByText("No data")).toHaveLength(3);
  view.rerender(<DecisionReadout label="Mix" frame={{ ...frame, vocalRideDb: 2.4 }}/>);
  expect(screen.getByText("+2.4 dB")).toBeTruthy();
  expect(screen.getByText("0.00")).toBeTruthy();
});
