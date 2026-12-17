import { describe, expect, it } from "vitest";
import { cn } from "./cn";
import { themeAttributes } from "./theme";

describe("themeAttributes", () => {
  it("omits defaults", () => {
    expect(themeAttributes({ theme: "herald-mix", mode: "dark" })).toEqual({
      "data-theme": "herald-mix",
      "data-mode": "dark",
    });
  });

  it("includes non-default contrast and motion", () => {
    expect(themeAttributes({ theme: "default", mode: "light", contrast: "high", motion: "standard" })).toEqual({
      "data-theme": "default",
      "data-mode": "light",
      "data-contrast": "high",
      "data-motion": "standard",
    });
  });

  it("emits compact density only when asked", () => {
    expect(themeAttributes({ theme: "default", mode: "light", density: "compact" })).toEqual({
      "data-theme": "default",
      "data-mode": "light",
      "data-density": "compact",
    });
  });
});

describe("cn", () => {
  it("keeps a type role and a color role together", () => {
    expect(cn("text-body-medium", "text-on-surface")).toBe("text-body-medium text-on-surface");
  });

  it("dedupes conflicting tokens of the same kind", () => {
    expect(cn("bg-primary rounded-full shadow-level1 motion-fast-spatial", "bg-error rounded-medium shadow-level3 motion-slow-effects")).toBe(
      "bg-error rounded-medium shadow-level3 motion-slow-effects",
    );
  });
});
