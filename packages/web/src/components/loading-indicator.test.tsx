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
it("keeps a single decorative arc across container changes", () => {
  const { rerender } = render(<LoadingIndicator/>);
  const arc = screen.getByRole("status", {name:"Loading"}).querySelector("svg");
  rerender(<LoadingIndicator contained label="Rendering"/>);
  expect(screen.getByRole("status", {name:"Rendering"}).querySelector("svg")).toBe(arc);
  expect(arc?.getAttribute("aria-hidden")).toBe("true");
});
