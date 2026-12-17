import { resolve } from "node:path";
import { loadInstalledCatalog, searchCatalog, showComponent } from "./catalog";
import { check, ESLINT_SNIPPET, init, UiCliError } from "./index";
import { serveMcp } from "./mcp";

const HELP = `authentiq-ui — wire a product repo to the AuthentiQ design system for AI agents

Usage:
  authentiq-ui init            Write/refresh the AGENTS.md block, CLAUDE.md import and skill links
  authentiq-ui check           Exit 1 if any of them are missing or stale (use in CI)
  authentiq-ui search <query>  Find a component, token, foundation doc, or icon
  authentiq-ui show <Name>     Print one component doc, including generated props
  authentiq-ui mcp             MCP stdio server (list_components, get_component, search, get_tokens, get_icon)

Options:
  --cwd <path>       Repo root (default: current directory)
  --package <path>   Folder (relative to --cwd) whose node_modules has @authentiq-tech/web,
                     when the frontend lives in a subfolder, e.g. --package ui
  --quiet            Only print problems
`;

function parseArgs(argv: string[]): { command: string | undefined; query: string; cwd: string; packageDir: string | undefined; quiet: boolean } {
  let cwd = process.cwd();
  let packageDir: string | undefined;
  let quiet = false;
  const positionals: string[] = [];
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
    else if (arg === "--help" || arg === "-h") positionals.unshift("help");
    else if (arg !== undefined) positionals.push(arg);
  }
  return { command: positionals[0], query: positionals.slice(1).join(" "), cwd, packageDir, quiet };
}

function main(): number {
  const { command, query, cwd, packageDir, quiet } = parseArgs(process.argv.slice(2));
  if ((command === "init" || command === "check") && query) throw new UiCliError(`Unexpected argument: ${query}`);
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
      log("Look up components with `authentiq-ui search <query>` and `authentiq-ui show <Name>`.");
      return 0;
    }
    case "search": {
      if (!query) throw new UiCliError(`search needs a query\n\n${HELP}`);
      const hits = searchCatalog(loadInstalledCatalog(packageDir ? resolve(cwd, packageDir) : cwd), query);
      if (hits.length === 0) {
        console.error(`No matches for ${query}`);
        return 1;
      }
      for (const hit of hits) console.log(`${hit.title} | ${hit.detail} | ${hit.path}`);
      return 0;
    }
    case "show": {
      if (!query) throw new UiCliError(`show needs a component name\n\n${HELP}`);
      console.log(showComponent(loadInstalledCatalog(packageDir ? resolve(cwd, packageDir) : cwd), query));
      return 0;
    }
    case "mcp": {
      if (query) throw new UiCliError(`Unexpected argument: ${query}`);
      serveMcp(loadInstalledCatalog(packageDir ? resolve(cwd, packageDir) : cwd), process.stdin, process.stdout);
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
