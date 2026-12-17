import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SideSheet } from "./side-sheet";

describe("SideSheet", () => {
  it("names the sheet", () => {
    render(
      <SideSheet open onOpenChange={() => undefined} title="Inspector">
        Channel notes
      </SideSheet>,
    );
    expect(screen.getByRole("dialog", { name: "Inspector" }).textContent).toContain("Channel notes");
  });
});
