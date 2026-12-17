import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button } from "./button";
import { ButtonGroup } from "./button-group";

describe("ButtonGroup", () => {
  it("connects children and marks a selected button", () => {
    render(
      <ButtonGroup aria-label="Transport">
        <Button>Play</Button>
        <Button selected>Pause</Button>
      </ButtonGroup>,
    );
    const group = screen.getByRole("group", { name: "Transport" });
    expect(group.className).toContain("gap-0.5");
    expect(group.className).toContain("rounded-s-full");
    expect(screen.getByRole("button", { name: "Pause" }).getAttribute("aria-pressed")).toBe("true");
  });

  it("uses the 12dp standard gap", () => {
    render(
      <ButtonGroup variant="standard">
        <Button>One</Button>
        <Button>Two</Button>
      </ButtonGroup>,
    );
    expect(screen.getByRole("group").className).toContain("gap-3");
  });
});
