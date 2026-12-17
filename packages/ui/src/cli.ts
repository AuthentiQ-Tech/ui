import { check, ESLINT_SNIPPET, init, UiCliError } from "./index";

const HELP = `authentiq-ui — wire a product repo to the AuthentiQ design system for AI agents

Usage:
  authentiq-ui init     Write/refresh the AGENTS.md block, CLAUDE.md import and skill links
  authentiq-ui check    Exit 1 if any of them are missing or stale (use in CI)

Options:
  --cwd <path>       Repo root where AGENTS.md, CLAUDE.md and skills go (default: current directory)
  --package <path>   Folder (relative to --cwd) whose node_modules has @authentiq-tech/web,
                     when the frontend lives in a subfolder, e.g. --package ui
  --quiet        Only print problems
`;

function parseArgs(argv: string[]): { command: string | undefined; cwd: string; packageDir: string | undefined; quiet: boolean } {
  let cwd = process.cwd();
  let packageDir: string | undefined;
  let quiet = false;
  let command: string | undefined;
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--cwd") {
      const value = argv[i + 1];
      if (!value) throw new UiCliError("--cwd needs a path");
      cwd = value;
      i += 1;
    } else if (arg === "--package") {
      const value = argv[i + 1];
      if (!value) throw new UiCliError("--package needs a path");
      packageDir = value;
      i += 1;
    } else if (arg === "--quiet") quiet = true;
    else if (arg === "--help" || arg === "-h") command = "help";
    else if (!command) command = arg;
    else throw new UiCliError(`Unexpected argument: ${arg}`);
  }
  return { command, cwd, packageDir, quiet };
}

function main(): number {
  const { command, cwd, packageDir, quiet } = parseArgs(process.argv.slice(2));
  const options = packageDir ? { packageDir } : {};
  const log = (message: string) => {
    if (!quiet) console.log(message);
  };

  switch (command) {
    case "init": {
      const result = init(cwd, options);
      log(`AGENTS.md: ${result.agentsMd}`);
      log(`CLAUDE.md: ${result.claudeMd}`);
      for (const skill of result.skills) {
        if (skill.status === "skipped-local-copy") {
          console.warn(`skill ${skill.path}: a local copy exists; left untouched (delete it to use the packaged skill)`);
        } else log(`skill ${skill.path}: ${skill.status}`);
      }
      if (result.eslint !== "configured") {
        console.warn(`\nESLint is not enforcing the design system yet. Add:\n\n${ESLINT_SNIPPET}\n`);
      }
      log("\nCommit AGENTS.md, CLAUDE.md, .cursor/skills and .claude/skills. Add `authentiq-ui check` to CI.");
      return 0;
    }
    case "check": {
      const issues = check(cwd, options);
      for (const issue of issues) console[issue.severity === "error" ? "error" : "warn"](`${issue.severity}: ${issue.message}`);
      const errors = issues.filter((i) => i.severity === "error").length;
      if (errors === 0) log("authentiq-ui: agent setup is current.");
      return errors === 0 ? 0 : 1;
    }
    case undefined:
    case "help":
      console.log(HELP);
      return command === "help" ? 0 : 1;
    default:
      throw new UiCliError(`Unknown command: ${command}\n\n${HELP}`);
  }
}

try {
  process.exitCode = main();
} catch (error) {
  if (error instanceof UiCliError) {
    console.error(`authentiq-ui: ${error.message}`);
    process.exitCode = 1;
  } else {
    throw error;
  }
}
