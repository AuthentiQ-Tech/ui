import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./button";

describe("Button", () => {
  it("renders a type=button with M3 classes by default", () => {
    render(<Button>Save member</Button>);
    const button = screen.getByRole("button", { name: "Save member" });
    expect(button).toHaveProperty("type", "button");
    expect(button.className).toContain("bg-primary");
    expect(button.className).toContain("rounded-full");
    expect(button.className).toContain("state-layer");
  });

  it("applies variant, size and square shape", () => {
    render(
      <Button variant="tonal" size="md" shape="square">
        Continue
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Continue" });
    expect(button.className).toContain("bg-secondary-container");
    expect(button.className).toContain("h-14");
    expect(button.className).toContain("rounded-large");
    expect(button.className).not.toContain("rounded-full");
  });

  it("merges token classes without dropping size or color", () => {
    render(<Button className="text-on-error bg-error">Delete</Button>);
    const button = screen.getByRole("button", { name: "Delete" });
    expect(button.className).toContain("text-label-large");
    expect(button.className).toContain("text-on-error");
    expect(button.className).not.toContain("text-on-primary");
    expect(button.className).not.toContain(" bg-primary ");
  });

  it("disabled buttons are not clickable and are marked", async () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Send
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Send" });
    expect(button).toHaveProperty("disabled", true);
    expect(button.hasAttribute("data-disabled")).toBe(true);
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("renders the child element with asChild", () => {
    render(
      <Button asChild variant="outlined">
        <a href="/members">Members</a>
      </Button>,
    );
    const link = screen.getByRole("link", { name: "Members" });
    expect(link.getAttribute("href")).toBe("/members");
    expect(link.className).toContain("border-outline-variant");
    expect(link.querySelector('[data-slot="ripple"]')).not.toBeNull();
  });

  it("marks disabled links as aria-disabled and removes them from tab order", () => {
    render(
      <Button asChild disabled>
        <a href="/x">Go</a>
      </Button>,
    );
    const link = screen.getByRole("link", { name: "Go" });
    expect(link.getAttribute("aria-disabled")).toBe("true");
    expect(link.getAttribute("tabindex")).toBe("-1");
  });

  it("keyboard activates the button", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Apply</Button>);
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
