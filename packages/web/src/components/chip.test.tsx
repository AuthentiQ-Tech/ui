import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Chip } from "./chip";

describe("Chip", () => {
  it("presses a filter chip", () => {
    render(<Chip variant="filter" selected>Vocal</Chip>);
    expect(screen.getByRole("button", { name: "Vocal" }).getAttribute("aria-pressed")).toBe("true");
  });

  it("removes an input chip", async () => {
    const onRemove = vi.fn();
    render(
      <Chip variant="input" onRemove={onRemove}>
        Hall
      </Chip>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Hall" }));
    expect(onRemove).toHaveBeenCalledOnce();
  });

  it("does not activate while disabled", async () => {
    const onClick = vi.fn();
    render(
      <Chip disabled onClick={onClick}>
        Share
      </Chip>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Share" }));
    expect(onClick).not.toHaveBeenCalled();
  });
});