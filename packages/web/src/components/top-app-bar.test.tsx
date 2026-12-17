import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TopAppBar } from "./top-app-bar";

describe("TopAppBar", () => {
  it("shows the title and raises when scrolled", () => {
    const { container } = render(<TopAppBar title="Session" subtitle="Sunday" scrolled />);
    expect(screen.getByText("Session")).toBeTruthy();
    expect(screen.getByText("Sunday")).toBeTruthy();
    expect(container.querySelector("header")?.className.split(" ").includes("shadow-level2")).toBe(true);
  });
});
