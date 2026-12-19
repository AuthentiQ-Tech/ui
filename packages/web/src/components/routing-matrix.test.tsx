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

it("keeps exclusive destinations grouped by source and matrix", async () => {
  const user = userEvent.setup();
  const onToggle = vi.fn();
  const props = {
    selectionMode: "single" as const,
    sources: ["Left", "Right"],
    destinations: ["1", "2"],
    routes: [{ source: "Left", destination: "1" }],
    onToggle,
  };
  render(
    <>
      <RoutingMatrix label="Stream" {...props} />
      <RoutingMatrix label="Radio" {...props} />
    </>,
  );
  const [first, second, other, , sibling] = screen.getAllByRole("radio") as HTMLInputElement[];
  expect(first?.name).toBe(second?.name);
  expect(first?.name).not.toBe(other?.name);
  expect(first?.name).not.toBe(sibling?.name);
  await user.click(first!);
  expect(onToggle).not.toHaveBeenCalled();
  await user.click(second!);
  expect(onToggle).toHaveBeenCalledWith("Left", "2", true);
  expect(sibling?.checked).toBe(true);
});

it("leaves focus in the grid when a route becomes unavailable", () => {
  const view = (disabled: boolean) => (
    <RoutingMatrix
      label="Outputs"
      disabled={disabled}
      sources={["Choir"]}
      destinations={["House"]}
      routes={[]}
      onToggle={() => {}}
    />
  );
  const { rerender } = render(view(false));
  screen.getByRole("checkbox").focus();
  rerender(view(true));
  expect(document.activeElement).toBe(screen.getByRole("group"));
});
