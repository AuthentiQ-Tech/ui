import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Card } from "./card";

describe("Card", () => {
  it("renders filled, elevated, and outlined containers", () => {
    render(
      <>
        <Card>Filled</Card>
        <Card variant="elevated">Elevated</Card>
        <Card variant="outlined">Outlined</Card>
      </>,
    );
    expect(screen.getByText("Filled").className).toContain("bg-surface-container-highest");
    expect(screen.getByText("Elevated").className).toContain("aq-card-elevated");
    expect(screen.getByText("Outlined").className).toContain("outline-outline-variant");
  });

  it("disables pointer events", () => {
    render(<Card disabled>Off</Card>);
    expect(screen.getByText("Off").className).toContain("pointer-events-none");
  });
});

it("keeps ordinary content static and disables its whole subtree", () => {
  render(<Card variant="paper" size="sm" disabled>Off</Card>);
  const panel = screen.getByText("Off");
  expect(panel.className).toContain("aq-paper");
  expect(panel.hasAttribute("inert")).toBe(true);
  expect(screen.queryByRole("button")).toBeNull();
});

it("keeps a single action focused across surface changes", async () => {
  const user = userEvent.setup();
  const onPress = vi.fn();
  const action = {label:"Pin mix", onPress, selected:false};
  const {rerender} = render(<Card action={action}>Mix</Card>);
  const target = screen.getByRole("button", {name:"Pin mix"});
  await user.tab();
  await user.keyboard("{Enter} ");
  expect(onPress).toHaveBeenCalledTimes(2);
  rerender(<Card variant="paper" action={{...action,selected:true}}>Mix</Card>);
  expect(document.activeElement).toBe(target);
  expect(target.getAttribute("aria-pressed")).toBe("true");
  rerender(<Card disabled action={action}>Mix</Card>);
  expect(target.hasAttribute("disabled")).toBe(true);
});
