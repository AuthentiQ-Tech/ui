import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BottomSheet } from "./bottom-sheet";

describe("BottomSheet", () => {
  it("names the sheet", () => {
    render(
      <BottomSheet open onOpenChange={() => undefined} title="Levels">
        Output
      </BottomSheet>,
    );
    expect(screen.getByRole("dialog", { name: "Levels" }).className).toContain("rounded-t-large");
  });
});
