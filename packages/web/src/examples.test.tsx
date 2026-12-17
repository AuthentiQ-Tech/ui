import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BasicButton } from "../examples/button/basic";
import { DestructiveButton } from "../examples/button/destructive";
import { DisabledButton } from "../examples/button/disabled";
import { BasicIconButton } from "../examples/icon-button/basic";
import { ToggleIconButton } from "../examples/icon-button/toggle";

describe("doc examples", () => {
  it("renders the button and icon button examples", () => {
    render(
      <>
        <BasicButton />
        <DisabledButton />
        <DestructiveButton />
        <BasicIconButton />
        <ToggleIconButton />
      </>,
    );
    const save = screen.getByRole("button", { name: "Save" });
    const sending = screen.getByRole("button", { name: "Sending" });
    const destructive = screen.getByRole("button", { name: "Delete take" });
    expect(save).toHaveProperty("disabled", false);
    expect(sending).toHaveProperty("disabled", true);
    expect(destructive.className).toContain("bg-error");
    expect(screen.getByRole("button", { name: "Settings" })).toHaveProperty("disabled", false);
    expect(screen.getByRole("button", { name: "Mute" }).getAttribute("aria-pressed")).toBe("false");
  });
});
