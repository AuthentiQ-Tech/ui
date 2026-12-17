import {
  existsSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  readlinkSync,
  realpathSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { UiCliError } from "./errors";

export { UiCliError } from "./errors";
export { loadInstalledCatalog, searchCatalog, showComponent } from "./catalog";
export { serveMcp } from "./mcp";

export const BEGIN_MARKER = "<!-- BEGIN:authentiq-ui -->";
export const END_MARKER = "<!-- END:authentiq-ui -->";
const WEB_PACKAGE = "@authentiq-tech/web";
const ESLINT_PLUGIN = "@authentiq-tech/eslint-plugin";
const SKILL_TARGETS = [".cursor/skills", ".claude/skills"] as const;
const ESLINT_CONFIGS = ["eslint.config.js", "eslint.config.mjs", "eslint.config.cjs", "eslint.config.ts", "eslint.config.mts"];

export interface WebPackage {
  root: string;
  /** Path as seen from the project (through node_modules), so links follow upgrades. */
  linkRoot: string;
  version: string;
  block: string;
  skills: string[];
}

/** Locates the installed @authentiq-tech/web relative to the project. */
export function findWebPackage(cwd: string): WebPackage {
  // Walk up like Node's resolver (covers hoisted monorepo installs) without relying on require hooks.
  let linkRoot: string | undefined;
  for (let dir = resolve(cwd); ; dir = dirname(dir)) {
    const candidate = join(dir, "node_modules", WEB_PACKAGE);
    if (existsSync(join(candidate, "package.json"))) {
      linkRoot = candidate;
      break;
    }
    if (dirname(dir) === dir) break;
  }
  if (!linkRoot) throw new UiCliError(`${WEB_PACKAGE} is not installed in ${cwd}. Run: pnpm add ${WEB_PACKAGE}`);
  const root = realpathSync(linkRoot);
  const { version } = JSON.parse(readFileSync(join(root, "package.json"), "utf8")) as { version: string };
  const blockPath = join(root, "dist", "agents-block.md");
  if (!existsSync(blockPath)) throw new UiCliError(`${blockPath} is missing. The installed ${WEB_PACKAGE} is broken or too old.`);
  const skillsDir = join(root, "skills");
  const skills = existsSync(skillsDir)
    ? readdirSync(skillsDir, { withFileTypes: true })
        .filter((e) => e.isDirectory() && existsSync(join(skillsDir, e.name, "SKILL.md")))
        .map((e) => e.name)
        .sort()
    : [];
  return { root, linkRoot, version, block: readFileSync(blockPath, "utf8").trim(), skills };
}

export function renderBlock(web: WebPackage, cwd: string): string {
  // The packaged block assumes node_modules sits next to AGENTS.md; point it at the real install.
  const installPath = `./${relative(cwd, web.linkRoot).split("\\").join("/")}`;
  const body = web.block.split(`./node_modules/${WEB_PACKAGE}`).join(installPath);
  return [
    BEGIN_MARKER,
    `<!-- Managed by \`authentiq-ui init\` for ${WEB_PACKAGE}@${web.version}. Do not edit by hand; re-run init after upgrading. -->`,
    body,
    END_MARKER,
  ].join("\n");
}

/** Inserts or replaces the managed block. Returns the new content. */
export function upsertBlock(existing: string | undefined, block: string): string {
  if (existing === undefined || existing.trim() === "") return `${block}\n`;
  const start = existing.indexOf(BEGIN_MARKER);
  const end = existing.indexOf(END_MARKER);
  if (start !== -1 && end !== -1 && end > start) {
    return `${existing.slice(0, start)}${block}${existing.slice(end + END_MARKER.length)}`;
  }
  if (start !== -1 || end !== -1) throw new UiCliError("AGENTS.md has only one authentiq-ui marker. Fix or remove it, then re-run init.");
  return `${existing.trimEnd()}\n\n${block}\n`;
}

export function extractBlock(content: string): string | undefined {
  const start = content.indexOf(BEGIN_MARKER);
  const end = content.indexOf(END_MARKER);
  if (start === -1 || end === -1 || end < start) return undefined;
  return content.slice(start, end + END_MARKER.length);
}

function hasClaudeImport(content: string): boolean {
  return content.split(/\r?\n/).some((line) => line.trim() === "@AGENTS.md");
}

function linkTarget(fromDir: string, to: string): string {
  return process.platform === "win32" ? resolve(to) : relative(fromDir, to);
}

function isLinkTo(path: string, expected: string): boolean {
  try {
    if (!lstatSync(path).isSymbolicLink()) return false;
    return resolve(dirname(path), readlinkSync(path)) === resolve(expected);
  } catch {
    return false;
  }
}

function findEslintConfig(cwd: string): string | undefined {
  return ESLINT_CONFIGS.map((f) => join(cwd, f)).find((p) => existsSync(p));
}

export interface InitResult {
  agentsMd: "created" | "updated" | "unchanged";
  claudeMd: "created" | "updated" | "unchanged";
  skills: Array<{ path: string; status: "linked" | "unchanged" | "skipped-local-copy" }>;
  eslint: "configured" | "missing-plugin" | "no-config";
}

export interface ProjectOptions {
  /**
   * Folder whose node_modules has @authentiq-tech/web, when it differs from the repo root
   * (e.g. a frontend in `ui/`). Agent files are still written to `cwd`. Relative to `cwd`.
   */
  packageDir?: string;
}

function packageRoot(cwd: string, options: ProjectOptions): string {
  return options.packageDir ? resolve(cwd, options.packageDir) : cwd;
}

export function init(cwd: string, options: ProjectOptions = {}): InitResult {
  const web = findWebPackage(packageRoot(cwd, options));
  const block = renderBlock(web, cwd);

  const agentsPath = join(cwd, "AGENTS.md");
  const agentsBefore = existsSync(agentsPath) ? readFileSync(agentsPath, "utf8") : undefined;
  const agentsAfter = upsertBlock(agentsBefore, block);
  if (agentsAfter !== agentsBefore) writeFileSync(agentsPath, agentsAfter);

  const claudePath = join(cwd, "CLAUDE.md");
  const claudeBefore = existsSync(claudePath) ? readFileSync(claudePath, "utf8") : undefined;
  let claudeMd: InitResult["claudeMd"] = "unchanged";
  if (claudeBefore === undefined) {
    writeFileSync(claudePath, "@AGENTS.md\n");
    claudeMd = "created";
  } else if (!hasClaudeImport(claudeBefore)) {
    writeFileSync(claudePath, `@AGENTS.md\n\n${claudeBefore}`);
    claudeMd = "updated";
  }

  const skills: InitResult["skills"] = [];
  for (const targetDir of SKILL_TARGETS) {
    const dir = join(cwd, targetDir);
    mkdirSync(dir, { recursive: true });
    for (const name of web.skills) {
      const linkPath = join(dir, name);
      const source = join(web.linkRoot, "skills", name);
      if (isLinkTo(linkPath, source)) {
        skills.push({ path: join(targetDir, name), status: "unchanged" });
        continue;
      }
      if (existsSync(linkPath) || isBrokenLink(linkPath)) {
        if (!lstatSync(linkPath).isSymbolicLink()) {
          skills.push({ path: join(targetDir, name), status: "skipped-local-copy" });
          continue;
        }
        rmSync(linkPath, { force: true });
      }
      symlinkSync(linkTarget(dir, source), linkPath, "junction");
      skills.push({ path: join(targetDir, name), status: "linked" });
    }
  }

  const eslintConfig = findEslintConfig(packageRoot(cwd, options)) ?? findEslintConfig(cwd);
  const eslint: InitResult["eslint"] = !eslintConfig
    ? "no-config"
    : readFileSync(eslintConfig, "utf8").includes(ESLINT_PLUGIN)
      ? "configured"
      : "missing-plugin";

  return {
    agentsMd: agentsBefore === undefined ? "created" : agentsAfter === agentsBefore ? "unchanged" : "updated",
    claudeMd,
    skills,
    eslint,
  };
}

function isBrokenLink(path: string): boolean {
  try {
    return lstatSync(path).isSymbolicLink();
  } catch {
    return false;
  }
}

export interface CheckIssue {
  severity: "error" | "warning";
  message: string;
}

export function check(cwd: string, options: ProjectOptions = {}): CheckIssue[] {
  const issues: CheckIssue[] = [];
  const web = findWebPackage(packageRoot(cwd, options));
  const expected = renderBlock(web, cwd);

  const agentsPath = join(cwd, "AGENTS.md");
  const actual = existsSync(agentsPath) ? extractBlock(readFileSync(agentsPath, "utf8")) : undefined;
  if (actual === undefined) issues.push({ severity: "error", message: "AGENTS.md has no authentiq-ui block. Run: authentiq-ui init" });
  else if (actual !== expected) {
    issues.push({ severity: "error", message: `AGENTS.md block is stale (installed ${WEB_PACKAGE}@${web.version}). Run: authentiq-ui init` });
  }

  const claudePath = join(cwd, "CLAUDE.md");
  if (!existsSync(claudePath) || !hasClaudeImport(readFileSync(claudePath, "utf8"))) {
    issues.push({ severity: "error", message: "CLAUDE.md does not import @AGENTS.md. Run: authentiq-ui init" });
  }

  for (const targetDir of SKILL_TARGETS) {
    for (const name of web.skills) {
      const linkPath = join(cwd, targetDir, name);
      if (!existsSync(join(linkPath, "SKILL.md"))) {
        issues.push({ severity: "error", message: `Skill ${join(targetDir, name)} is missing. Run: authentiq-ui init` });
      }
    }
  }

  const eslintConfig = findEslintConfig(packageRoot(cwd, options)) ?? findEslintConfig(cwd);
  if (!eslintConfig || !readFileSync(eslintConfig, "utf8").includes(ESLINT_PLUGIN)) {
    issues.push({ severity: "warning", message: `ESLint is not using ${ESLINT_PLUGIN}. Add its recommended config.` });
  }
  return issues;
}

export const ESLINT_SNIPPET = `// eslint.config.mjs
import authentiq from "${ESLINT_PLUGIN}";

export default [
  // ...your existing config
  authentiq.configs.recommended,
];`;
