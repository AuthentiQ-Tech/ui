import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { RoutingMatrix } from "./routing-matrix";

describe("RoutingMatrix", () => {
  it("toggles a route", async () => {
    const user = userEvent.setup();
    const onToggle = vi.fn();
    render(
      <RoutingMatrix
        label="Outputs"
        sources={["Pulpit"]}
        destinations={["House"]}
        routes={[]}
        onToggle={onToggle}
      />,
    );
    await user.click(screen.getByRole("checkbox", { name: "Pulpit to House" }));
    expect(onToggle).toHaveBeenCalledWith("Pulpit", "House", true);
  });
});

it("skips reserved destinations and leaves confirmation to the owner", async () => {
  const user = userEvent.setup();
  const onToggle = vi.fn();
  const props = {
    label: "Outputs",
    sources: ["Radio"],
    destinations: ["1", "2", "3"],
    routes: [{ source: "Radio", destination: "3" }],
    isDisabled: (_: string, d: string) => d === "2",
  };
  const { rerender } = render(<RoutingMatrix {...props} onToggle={onToggle} />);
  const boxes = screen.getAllByRole("checkbox");
  boxes[0]?.focus();
  await user.tab();
  expect(document.activeElement).toBe(boxes[2]);
  await user.keyboard(" ");
  expect(onToggle).toHaveBeenCalledWith("Radio", "3", false);
  expect(screen.getByRole("checkbox", { checked: true })).toBe(boxes[2]);
  rerender(<RoutingMatrix {...props} />);
  expect(screen.getAllByRole("checkbox").every((box) => box.hasAttribute("disabled"))).toBe(true);
});
