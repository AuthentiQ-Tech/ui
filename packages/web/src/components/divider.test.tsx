import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Divider } from "./divider";

describe("Divider", () => {
  it("is a horizontal separator", () => {
    render(<Divider />);
    const rule = screen.getByRole("separator");
    expect(rule.getAttribute("aria-orientation")).toBe("horizontal");
    expect(rule.firstElementChild?.className).toContain("bg-outline-variant");
  });

  it("can stand vertical", () => {
    render(<Divider orientation="vertical" />);
    expect(screen.getByRole("separator").getAttribute("aria-orientation")).toBe("vertical");
  });
});

it("keeps decorative separators out of navigation", () => {
  const {container} = render(<Divider decorative variant="middle"/>);
  expect(screen.queryByRole("separator")).toBeNull();
  expect(container.firstElementChild?.getAttribute("role")).toBe("none");
  expect(container.firstElementChild?.className).toContain("aq-divider-middle");
});
