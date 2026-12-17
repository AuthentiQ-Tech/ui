import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { beforeEach, describe, expect, it } from "vitest";
import { BEGIN_MARKER, END_MARKER, check, init, upsertBlock } from "../src/index";

function makeProject(version = "1.2.0", block = "## UI rules\n|Button|...\n[Docs]|root: ./node_modules/@authentiq-tech/web/docs"): string {
  const cwd = mkdtempSync(join(tmpdir(), "authentiq-ui-test-"));
  writeFileSync(join(cwd, "package.json"), JSON.stringify({ name: "product", private: true }));
  const web = join(cwd, "node_modules", "@authentiq-tech", "web");
  mkdirSync(join(web, "dist"), { recursive: true });
  mkdirSync(join(web, "skills", "m3-create-component"), { recursive: true });
  writeFileSync(join(web, "package.json"), JSON.stringify({ name: "@authentiq-tech/web", version }));
  writeFileSync(join(web, "dist", "agents-block.md"), `${block}\n`);
  writeFileSync(join(web, "skills", "m3-create-component", "SKILL.md"), "---\nname: m3-create-component\n---\n");
  return cwd;
}

function setVersion(cwd: string, version: string, block: string) {
  const web = join(cwd, "node_modules", "@authentiq-tech", "web");
  writeFileSync(join(web, "package.json"), JSON.stringify({ name: "@authentiq-tech/web", version }));
  writeFileSync(join(web, "dist", "agents-block.md"), `${block}\n`);
}

describe("upsertBlock", () => {
  it("appends to existing content and replaces in place later", () => {
    const first = upsertBlock("# Project\n\nOwn notes.\n", `${BEGIN_MARKER}\nA\n${END_MARKER}`);
    expect(first).toBe(`# Project\n\nOwn notes.\n\n${BEGIN_MARKER}\nA\n${END_MARKER}\n`);
    const second = upsertBlock(`${first}\n## After\n`, `${BEGIN_MARKER}\nB\n${END_MARKER}`);
    expect(second).toContain("Own notes.");
    expect(second).toContain("## After");
    expect(second).toContain("\nB\n");
    expect(second).not.toContain("\nA\n");
  });

  it("refuses a half-broken block", () => {
    expect(() => upsertBlock(`${BEGIN_MARKER}\nA\n`, "x")).toThrow(/marker/);
  });
});

describe("init and check", () => {
  let cwd: string;
  beforeEach(() => {
    cwd = makeProject();
  });

  it("creates AGENTS.md, CLAUDE.md and skill links, then check passes (ESLint warning only)", () => {
    const result = init(cwd);
    expect(result.agentsMd).toBe("created");
    expect(result.claudeMd).toBe("created");
    expect(result.skills.map((s) => s.status)).toEqual(["linked", "linked"]);

    const agents = readFileSync(join(cwd, "AGENTS.md"), "utf8");
    expect(agents).toContain("@authentiq-tech/web@1.2.0");
    expect(agents).toContain("|Button|...");
    expect(agents).toContain("[Docs]|root: ./node_modules/@authentiq-tech/web/docs");
    expect(readFileSync(join(cwd, "CLAUDE.md"), "utf8")).toBe("@AGENTS.md\n");
    expect(existsSync(join(cwd, ".cursor/skills/m3-create-component/SKILL.md"))).toBe(true);
    expect(existsSync(join(cwd, ".claude/skills/m3-create-component/SKILL.md"))).toBe(true);

    const issues = check(cwd);
    expect(issues.filter((i) => i.severity === "error")).toEqual([]);
    expect(issues.some((i) => i.message.includes("ESLint"))).toBe(true);
  });

  it("is idempotent", () => {
    init(cwd);
    const again = init(cwd);
    expect(again.agentsMd).toBe("unchanged");
    expect(again.claudeMd).toBe("unchanged");
    expect(again.skills.every((s) => s.status === "unchanged")).toBe(true);
  });

  it("preserves an existing CLAUDE.md and AGENTS.md content", () => {
    writeFileSync(join(cwd, "CLAUDE.md"), "Project notes for Claude.\n");
    writeFileSync(join(cwd, "AGENTS.md"), "# Herald Mix Lab\n\nBuild with pnpm.\n");
    init(cwd);
    expect(readFileSync(join(cwd, "CLAUDE.md"), "utf8")).toBe("@AGENTS.md\n\nProject notes for Claude.\n");
    expect(readFileSync(join(cwd, "AGENTS.md"), "utf8")).toMatch(/^# Herald Mix Lab\n\nBuild with pnpm\.\n\n<!-- BEGIN:authentiq-ui -->/);
  });

  it("check fails after an upgrade until init runs again", () => {
    init(cwd);
    setVersion(cwd, "1.3.0", "## UI rules\n|Button|...\n|Chip|...");
    expect(check(cwd).some((i) => i.severity === "error" && i.message.includes("stale"))).toBe(true);
    expect(init(cwd).agentsMd).toBe("updated");
    expect(check(cwd).filter((i) => i.severity === "error")).toEqual([]);
  });

  it("leaves a locally customized skill copy alone", () => {
    mkdirSync(join(cwd, ".claude/skills/m3-create-component"), { recursive: true });
    writeFileSync(join(cwd, ".claude/skills/m3-create-component/SKILL.md"), "custom");
    const result = init(cwd);
    expect(result.skills).toContainEqual({ path: ".claude/skills/m3-create-component", status: "skipped-local-copy" });
    expect(readFileSync(join(cwd, ".claude/skills/m3-create-component/SKILL.md"), "utf8")).toBe("custom");
  });

  it("detects the eslint plugin in config", () => {
    writeFileSync(join(cwd, "eslint.config.mjs"), 'import authentiq from "@authentiq-tech/eslint-plugin";\n');
    expect(init(cwd).eslint).toBe("configured");
    expect(check(cwd)).toEqual([]);
  });

  it("errors clearly when the web package is not installed", () => {
    const empty = mkdtempSync(join(tmpdir(), "authentiq-ui-empty-"));
    writeFileSync(join(empty, "package.json"), "{}");
    expect(() => init(empty)).toThrow(/not installed/);
  });

  it("supports a frontend in a subfolder with --package", () => {
    const repo = mkdtempSync(join(tmpdir(), "authentiq-ui-repo-"));
    const frontend = makeProject();
    // Move the fake project under repo/ui by pointing packageDir at it.
    const result = init(repo, { packageDir: frontend });
    expect(result.agentsMd).toBe("created");
    expect(existsSync(join(repo, "AGENTS.md"))).toBe(true);
    expect(existsSync(join(repo, ".claude/skills/m3-create-component/SKILL.md"))).toBe(true);
    expect(existsSync(join(frontend, "AGENTS.md"))).toBe(false);
    const docsLine = readFileSync(join(repo, "AGENTS.md"), "utf8").split("\n").find((l) => l.startsWith("[Docs]"));
    expect(docsLine).toBeDefined();
    const docsPath = docsLine!.split("root: ")[1]!;
    expect(existsSync(join(repo, docsPath, ".."))).toBe(true);
    expect(docsPath).toContain("node_modules/@authentiq-tech/web/docs");
    expect(check(repo, { packageDir: frontend }).filter((i) => i.severity === "error")).toEqual([]);
  });
});
