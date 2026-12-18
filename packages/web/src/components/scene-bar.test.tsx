import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SceneBar } from "./scene-bar";

describe("SceneBar", () => {
  it("selects a scene", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <SceneBar
        label="Service"
        selected="welcome"
        scenes={[
          { id: "welcome", label: "Welcome" },
          { id: "locked", label: "Locked", disabled: true },
          { id: "message", label: "Message" },
        ]}
        onSelect={onSelect}
      />,
    );
    expect(screen.getByRole("button", { name: "Welcome" }).getAttribute("aria-pressed")).toBe("true");
    await user.click(screen.getByRole("button", { name: "Locked" }));
    await user.tab();
    await user.tab();
    await user.keyboard("{Enter}");
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith("message");
  });
});
