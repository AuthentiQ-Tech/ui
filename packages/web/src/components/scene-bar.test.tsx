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
          { id: "message", label: "Message" },
        ]}
        onSelect={onSelect}
      />,
    );
    expect(screen.getByRole("tab", { name: "Welcome" }).getAttribute("aria-selected")).toBe("true");
    await user.click(screen.getByRole("tab", { name: "Message" }));
    expect(onSelect).toHaveBeenCalledWith("message");
  });
});
