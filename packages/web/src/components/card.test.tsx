import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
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
    expect(screen.getByText("Elevated").className).toContain("shadow-level1");
    expect(screen.getByText("Outlined").className).toContain("border-outline-variant");
  });

  it("disables pointer events", () => {
    render(<Card disabled>Off</Card>);
    expect(screen.getByText("Off").className).toContain("pointer-events-none");
  });
});
