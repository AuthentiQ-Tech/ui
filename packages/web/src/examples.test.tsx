import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BasicButton } from "../examples/button/basic";
import { DestructiveButton } from "../examples/button/destructive";
import { DisabledButton } from "../examples/button/disabled";
import { ToggleButton } from "../examples/button/toggle";
import { ConnectedButtonGroup } from "../examples/button-group/connected";
import { StandardButtonGroup } from "../examples/button-group/standard";
import { BasicFab } from "../examples/fab/basic";
import { BasicIconButton } from "../examples/icon-button/basic";
import { ToggleIconButton } from "../examples/icon-button/toggle";
import { MultipleSegmentedButton } from "../examples/segmented-button/multiple";
import { SingleSegmentedButton } from "../examples/segmented-button/single";

describe("doc examples", () => {
  it("renders the button and icon button examples", () => {
    render(
      <>
        <BasicButton />
        <DisabledButton />
        <DestructiveButton />
        <ToggleButton />
        <ConnectedButtonGroup />
        <StandardButtonGroup />
        <SingleSegmentedButton />
        <MultipleSegmentedButton />
        <BasicFab />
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
    expect(screen.getByRole("button", { name: "Standby" }).getAttribute("aria-pressed")).toBe("false");
    expect(screen.getByRole("group", { name: "Transport" })).toBeTruthy();
    expect(screen.getByRole("radio", { name: "Input" }).getAttribute("aria-checked")).toBe("true");
    expect(screen.getByRole("button", { name: "Add member" })).toHaveProperty("disabled", false);
    expect(screen.getByRole("button", { name: "Settings" })).toHaveProperty("disabled", false);
    expect(screen.getByRole("button", { name: "Mute" }).getAttribute("aria-pressed")).toBe("false");
  });
});
