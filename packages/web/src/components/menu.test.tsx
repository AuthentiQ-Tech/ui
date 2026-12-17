import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Menu } from "./menu";

describe("Menu", () => {
  it("selects an enabled item", async () => {
    const onSelect = vi.fn();
    render(
      <Menu
        label="Marker menu"
        onSelect={onSelect}
        items={[
          { value: "sermon", label: "Sermon" },
          { value: "locked", label: "Locked", disabled: true },
        ]}
      />,
    );
    await userEvent.click(screen.getByRole("button", { name: "Marker menu" }));
    expect(screen.getByRole("menuitem", { name: "Locked" }).hasAttribute("disabled")).toBe(true);
    await userEvent.click(screen.getByRole("menuitem", { name: "Sermon" }));
    expect(onSelect).toHaveBeenCalledWith("sermon");
  });
});
