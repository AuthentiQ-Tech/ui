import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Fab } from "./fab";

function Mark() {
  return <span aria-hidden="true" className="size-5 rounded-full bg-current" />;
}

describe("Fab", () => {
  it("renders the baseline primary FAB", () => {
    render(<Fab aria-label="Add member" icon={<Mark />} />);
    const button = screen.getByRole("button", { name: "Add member" });
    expect(button.className).toContain("bg-primary");
    expect(button.className).toContain("size-14");
    expect(button.className).toContain("aq-fab");
    expect(button.className).toContain("rounded-large");
  });

  it("applies container color and the large size", () => {
    render(<Fab aria-label="Compose" variant="secondary-container" size="xl" icon={<Mark />} />);
    const button = screen.getByRole("button", { name: "Compose" });
    expect(button.className).toContain("bg-secondary-container");
    expect(button.className).toContain("size-24");
    expect(button.className).toContain("rounded-extra-large");
  });

  it("activates once per keyboard press and keeps focus", async () => {
    const onClick = vi.fn();
    render(<Fab aria-label="Add" icon={<Mark />} onClick={onClick} />);
    await userEvent.tab();
    await userEvent.keyboard("{Enter} ");
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Add" }));
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it("does not activate while disabled", async () => {
    const onClick = vi.fn();
    render(<Fab aria-label="Add" disabled icon={<Mark />} onClick={onClick} />);
    const button = screen.getByRole("button", { name: "Add" });
    expect(button).toHaveProperty("disabled", true);
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });
});
