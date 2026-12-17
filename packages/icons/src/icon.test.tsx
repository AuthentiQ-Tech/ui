import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StyleDoIcon } from "./generated";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

describe("StyleDoIcon", () => {
  it("draws both tones and ignores a raw tone color", () => {
    const { container } = render(<StyleDoIcon tone1="primary" tone2="#fff" />);
    const svg = container.querySelector("svg");
    expect(svg?.getAttribute("data-animate")).toBe("draw");
    expect(container.querySelectorAll(".tone-1").length).toBeGreaterThan(0);
    expect(container.querySelectorAll(".tone-2").length).toBe(1);
    expect(svg?.style.getPropertyValue("--aq-icon-tone-1-prop")).toBe("var(--md-sys-color-primary)");
    expect(svg?.style.getPropertyValue("--aq-icon-tone-2-prop")).toBe("");
  });

  it("ships the high-contrast collapse and reduced motion", () => {
    const css = readFileSync(join(root, "icons.css"), "utf8");
    expect(css).toContain('[data-contrast="high"] .aq-icon');
    expect(css).toContain("--aq-icon-tone-2: var(--aq-icon-tone-1)");
    expect(css).toContain("prefers-reduced-motion: reduce");
    expect(css).toContain('.tone-1[stroke="none"]');
    expect(css).toContain("transform-origin: center");
  });
});
