import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { IconButton } from "./icon-button";

const Icon = () => <span data-testid="icon" />;
const FilledIcon = () => <span data-testid="filled-icon" />;

describe("IconButton", () => {
  it("uses aria-label as the accessible name and is not a toggle by default", () => {
    render(<IconButton aria-label="Mute channel" icon={<Icon />} />);
    const button = screen.getByRole("button", { name: "Mute channel" });
    expect(button.hasAttribute("aria-pressed")).toBe(false);
    expect(button.className).toContain("text-on-surface-variant");
  });

  it("toggles aria-pressed, selected styling and selected icon", async () => {
    function Toggle() {
      const [on, setOn] = useState(false);
      return (
        <IconButton
          aria-label="Solo"
          variant="filled"
          icon={<Icon />}
          selectedIcon={<FilledIcon />}
          selected={on}
          onClick={() => setOn((v) => !v)}
        />
      );
    }
    render(<Toggle />);
    const button = screen.getByRole("button", { name: "Solo" });
    expect(button.getAttribute("aria-pressed")).toBe("false");
    expect(button.hasAttribute("data-toggle")).toBe(true);
    expect(screen.getByTestId("icon")).toBeTruthy();

    await userEvent.click(button);
    expect(button.getAttribute("aria-pressed")).toBe("true");
    expect(button.hasAttribute("data-selected")).toBe(true);
    expect(screen.getByTestId("filled-icon")).toBeTruthy();
  });

  it("supports keyboard selection without replacing the focused button", async () => {
    function Example() {
      const [selected, setSelected] = useState(false);
      return <IconButton aria-label="Favorite" icon={<Icon />} selectedIcon={<FilledIcon />}
        selected={selected} onClick={() => setSelected(!selected)} />;
    }
    render(<Example />);
    const target = screen.getByRole("button", { name: "Favorite" });
    await userEvent.tab();
    await userEvent.keyboard(" ");
    expect(document.activeElement).toBe(target);
    expect(target.getAttribute("aria-pressed")).toBe("true");
    await userEvent.keyboard("{Enter}");
    expect(target.getAttribute("aria-pressed")).toBe("false");
  });

  it("disabled state", () => {
    render(<IconButton aria-label="Delete" icon={<Icon />} disabled />);
    const button = screen.getByRole("button", { name: "Delete" });
    expect(button).toHaveProperty("disabled", true);
    expect(button.hasAttribute("data-disabled")).toBe(true);
  });
});
