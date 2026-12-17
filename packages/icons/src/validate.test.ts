import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { iconIssues } from "./validate";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

describe("icon validation", () => {
  it("accepts the teaching mic", () => {
    expect(iconIssues(readFileSync(join(root, "svg/teaching/style-do.svg"), "utf8"))).toEqual([]);
  });

  it("rejects a lettered, thin, shadowed glyph", () => {
    const issues = iconIssues(readFileSync(join(root, "fixtures/style-dont.svg"), "utf8"));
    expect(issues.join(" ")).toContain("text");
    expect(issues.join(" ")).toContain("filter");
    expect(issues.join(" ")).toContain("raw color");
    expect(issues.join(" ")).toContain("1.75");
  });
});
