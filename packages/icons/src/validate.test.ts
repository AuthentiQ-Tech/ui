import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { iconIssues, illustrationIssues } from "./validate";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

describe("illustration validation", () => {
  it("checks named parts, consistent strokes and tint on every scene", () => {
    const folder = join(root, "svg/illustrations");
    for (const file of readdirSync(folder).filter((file) => file.endsWith(".svg"))) {
      const svg = readFileSync(join(folder, file), "utf8");
      expect(illustrationIssues(svg), file).toEqual([]);
      expect(svg, file).toContain('class="tone-2"');
      expect(svg, file).toContain('stroke-width="10"');
    }
  });
});

describe("icon validation", () => {
  it("accepts the teaching mic", () => {
    expect(iconIssues(readFileSync(join(root, "svg/teaching/style-do.svg"), "utf8"))).toEqual([]);
  });

  it("rejects a lettered, thin, shadowed glyph", () => {
    const issues = iconIssues(readFileSync(join(root, "fixtures/style-dont.svg"), "utf8"));
    expect(issues.join(" ")).toContain("text");
    expect(issues.join(" ")).toContain("filter");
    expect(issues.join(" ")).toContain("raw color");
    expect(issues.join(" ")).toContain("1.5");
  });

  it("rejects the previous weight and secondary tone on icons", () => {
    const mic = readFileSync(join(root, "svg/icons/mic.svg"), "utf8");
    expect(iconIssues(mic.replace('stroke-width="1.5"', 'stroke-width="1.75"'))).toContain("stroke must be 1.5");
    expect(iconIssues(mic.replace("tone-1", "tone-2"))).toContain("icons must use tone-1");
  });
});
