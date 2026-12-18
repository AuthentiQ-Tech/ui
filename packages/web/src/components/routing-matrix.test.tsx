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
