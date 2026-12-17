import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Progress } from "./progress";

describe("Progress", () => {
  it("exposes a determinate value and an indeterminate bar", () => {
    render(
      <>
        <Progress label="Analysis" value={40} />
        <Progress label="Rendering" />
      </>,
    );
    expect(screen.getByRole("progressbar", { name: "Analysis" }).getAttribute("aria-valuenow")).toBe("40");
    expect(screen.getByRole("progressbar", { name: "Rendering" }).hasAttribute("aria-valuenow")).toBe(false);
  });

  it("draws a wave when asked", () => {
    const { container } = render(<Progress label="Mixdown" value={55} wavy />);
    expect(container.querySelector("path")).toBeTruthy();
  });
});
