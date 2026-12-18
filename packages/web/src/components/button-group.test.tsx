import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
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
    expect(group.className).toContain("aq-connected");
    expect(screen.getByRole("button", { name: "Pause" }).getAttribute("aria-pressed")).toBe("true");
  });

  it("keeps independent Tab stops and skips disabled actions", async () => {
    const activate = vi.fn();
    render(<ButtonGroup aria-label="Edit">
      <Button>Undo</Button>
      <Button disabled>Redo</Button>
      <Button onClick={activate}>Clear</Button>
    </ButtonGroup>);
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Undo" }));
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Clear" }));
    await userEvent.keyboard("{Enter}");
    expect(activate).toHaveBeenCalledOnce();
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
