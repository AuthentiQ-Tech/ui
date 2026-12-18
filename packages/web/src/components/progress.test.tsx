import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Progress } from "./progress";
import { wavePath } from "./progress-wave";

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

it("clears both ring shapes at zero and drops stale values on an invalid sample", () => {
  const { rerender } = render(<Progress shape="circular" wavy label="Render" value={101}/>);
  const ring = screen.getByRole("progressbar", {name:"Render"});
  expect(ring.getAttribute("aria-valuenow")).toBe("100");
  expect(ring.querySelector("path")).toBeTruthy();
  for (const wavy of [true, false]) {
    rerender(<Progress shape="circular" wavy={wavy} label="Render" value={-1}/>);
    expect(ring.getAttribute("aria-valuenow")).toBe("0");
    expect(ring.querySelector<HTMLElement>(".aq-progress-measured")?.style.getPropertyValue("--aq-progress-value")).toBe("0");
    expect(ring.querySelector(".aq-progress-measured")?.hasAttribute("data-running")).toBe(false);
    expect(ring.querySelector("circle.text-secondary-container")).toBeTruthy();
  }
  rerender(<Progress shape="circular" label="Render" value={NaN}/>);
  expect(ring.hasAttribute("aria-valuenow")).toBe(false);
  expect(ring.querySelector(".aq-progress-spin")).toBeTruthy();
});

it("keeps the same wave geometry at the loop seam and handles tiny spans", () => {
  for (const ring of [false, true]) {
    for (const waiting of [false, true]) {
      for (const span of [0, 0.1, 3, 4, 38, 62, 100]) {
        const start = wavePath(span, 0, ring, waiting);
        expect(start).toBe(wavePath(span, 1, ring, waiting));
        expect(start).not.toMatch(/NaN|Infinity/);
      }
    }
  }
});
