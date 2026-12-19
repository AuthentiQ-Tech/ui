import { cpSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, it } from "vitest";
import { init, loadInstalledCatalog, searchCatalog } from "../src/index";

it("a product with only web installed can find its creation guide, components and nested artwork", () => {
  const root = mkdtempSync(join(tmpdir(), "authentiq-product-"));
  try {
    const app = join(root, "app");
    mkdirSync(app);
    const packages = join(dirname(fileURLToPath(import.meta.url)), "../..");
    const web = join(root, "node_modules/@authentiq-tech/web");
    function install(name: string, target: string, files: string[]) {
      for (const file of ["package.json", ...files]) {
        cpSync(join(packages, name, file), join(target, file), { recursive: true });
      }
    }
    install("web", web, ["docs/approved", "docs/creation.md", "docs/review", "docs/foundations", "dist/docs/components", "skills", "dist/agents-block.md", "dist/components.json", "dist/llms.txt", "dist/llms-full.txt"]);
    install("tokens", join(web, "node_modules/@authentiq-tech/tokens"), ["dist/tokens.json"]);
    install("icons", join(web, "node_modules/@authentiq-tech/icons"), ["dist/manifest.json"]);
    const result = init(app);
    const block = readFileSync(join(app, "AGENTS.md"), "utf8");
    const docs = join(app, block.match(/\[Docs\]\|root: (.+)/)?.[1] ?? "");
    expect(realpathSync(docs)).toBe(realpathSync(join(web, "docs")));
    expect(block).toContain("creation.md");
    expect(block).toContain("approved images");
    expect(block).toContain("inner clearance");
    expect(block).toContain("overlapping layers");
    expect(readFileSync(join(docs, "review/layout.md"), "utf8")).toContain("Inspect the finished layers");
    expect(block).toContain("recovery action");
    expect(block).toContain("Check visibility before focusing");
    expect(readFileSync(join(docs, "review/layout.md"), "utf8")).toContain("Verify the visible result");
    expect(readFileSync(join(docs, "review/layout.md"), "utf8")).toContain("Follow the action to its result");
    expect(readFileSync(join(docs, "review/layout.md"), "utf8")).toContain("Test both sides of a change");
    for (const name of ["checklist", "gallery", "layout", "independent"]) {
      expect(block).toContain("review/" + name + ".md");
      expect(readFileSync(join(docs, "review", name + ".md"), "utf8").length).toBeGreaterThan(0);
    }
    const gallery = readFileSync(join(docs, "review/gallery.md"), "utf8");
    for (const name of ["gain", "meter", "icon", "empty", "pan", "strip", "bank", "eq"]) {
      for (const state of ["Before", "After"]) {
        const image = name + state + ".png";
        expect(gallery).toContain("(" + image + ")");
        expect(readFileSync(join(docs, "review", image)).subarray(1, 4).toString()).toBe("PNG");
      }
    }
    const entry = JSON.parse(readFileSync(join(web, "package.json"), "utf8")).exports["./review"];
    for (const path of [entry.import, entry.types]) {
      expect(readFileSync(join(web, path), "utf8")).toContain("function checkLayout");
    }
    for (const index of ["llms.txt", "llms-full.txt"]) {
      expect(readFileSync(join(web, "dist", index), "utf8")).toContain("docs/creation.md");
    }
    const review = readFileSync(join(docs, "creation.md"), "utf8");
    const frames = Array.from(review.matchAll(/!\[[^\]]*\]\((approved\/[^)]+\.png)\)/g), match => match[1]);
    for (const slug of ["slider", "progress", "top-app-bar", "empty-state"]) {
      const frame = `approved/approved-${slug}.png`;
      expect(frames).toContain(frame);
      expect(readFileSync(join(docs, frame)).subarray(1, 4).toString()).toBe("PNG");
    }
    for (const skill of result.skills) {
      const path = realpathSync(join(app, skill.path, "SKILL.md"));
      const guide = readFileSync(path, "utf8").match(/\[creation.md\]\((.+?)\)/)?.[1];
      expect(readFileSync(path, "utf8")).toContain("../../docs/review/checklist.md");
      expect(realpathSync(join(dirname(path), guide ?? ""))).toBe(realpathSync(join(docs, "creation.md")));
    }
    expect(result.skills.length).toBeGreaterThanOrEqual(6);
    const catalog = loadInstalledCatalog(app);
    for (const component of catalog.components) {
      expect(block).toContain(`|${component.slug}.md`);
      const markdown = readFileSync(join(web, component.doc), "utf8");
      expect(markdown).toContain(component.name);
      expect(markdown).toContain("```tsx");
      expect(markdown).not.toContain("<!-- example:");
      expect(markdown).not.toContain("../../src/");
    }
    for (const name of ["Banner", "WarningIcon", "NoRecordingsIllustration"]) {
      expect(JSON.stringify(searchCatalog(catalog, name))).toContain(name);
    }
    expect(init(app).agentsMd).toBe("unchanged");
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
