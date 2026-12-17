import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LoadingIndicator } from "./loading-indicator";

describe("LoadingIndicator", () => {
  it("names the wait and can sit in a container", () => {
    render(<LoadingIndicator label="Rendering" contained />);
    const status = screen.getByRole("status", { name: "Rendering" });
    expect(status.className).toContain("bg-primary-container");
    expect(status.querySelector("svg")).toBeTruthy();
  });
});