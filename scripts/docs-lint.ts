/**
 * Checks component docs against the fixed template and the TypeScript props
 * declared in the matching component file.
 *
 * Run from the repo root: `tsx scripts/docs-lint.ts`
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { extractProps, renderPropsTable } from "../packages/web/scripts/props.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const docsDir = join(root, "packages/web/docs/components");
const examplesDir = join(root, "packages/web/examples");
const componentsDir = join(root, "packages/web/src/components");

const requiredFields = ["name", "import", "summary", "when", "category", "status", "m3", "replaces", "related"] as const;
const requiredHeadings = [
  "When to use / when not to use",
  "Import",
  "Examples",
  "Props",
  "Variants and states",
  "Accessibility",
  "Do / Don't",
  "Spec values used",
  "Design decisions",
  "Replaces in herald-mix-lab",
];

const errors: string[] = [];

function fail(message: string) {
  errors.push(message);
}

function frontmatter(source: string, file: string): Record<string, string> {
  const match = /^---\n([\s\S]*?)\n---/.exec(source);
  if (!match?.[1]) {
    fail(`${file}: missing frontmatter`);
    return {};
  }
  const fields: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const index = line.indexOf(":");
    if (index === -1) continue;
    fields[line.slice(0, index).trim()] = line.slice(index + 1).trim();
  }
  return fields;
}

function headings(source: string): string[] {
  return [...source.matchAll(/^## (.+)$/gm)].map((match) => match[1] ?? "");
}

function exampleIds(source: string): string[] {
  return [...source.matchAll(/<!-- example: ([\w-]+) -->/g)].map((match) => match[1] ?? "");
}

for (const file of readdirSync(docsDir).filter((name) => name.endsWith(".md")).sort()) {
  const source = readFileSync(join(docsDir, file), "utf8");
  const fields = frontmatter(source, file);
  for (const field of requiredFields) {
    if (!fields[field]) fail(`${file}: missing frontmatter ${field}`);
  }
  if (fields.summary?.includes("|")) fail(`${file}: summary contains |`);
  if ((fields.summary?.length ?? 0) > 160) fail(`${file}: summary is longer than 160 characters`);
  if (fields.when?.includes("|")) fail(`${file}: when contains |`);
  if ((fields.when?.length ?? 0) > 48) fail(`${file}: when is longer than 48 characters`);
  if (fields.status && !["stable", "beta", "planned"].includes(fields.status)) fail(`${file}: status must be stable, beta, or planned`);

  const found = headings(source);
  let cursor = 0;
  for (const heading of requiredHeadings) {
    const index = found.indexOf(heading, cursor);
    if (index === -1) fail(`${file}: missing heading "${heading}"`);
    else cursor = index + 1;
  }

  const slug = file.replace(/\.md$/, "");
  const ids = exampleIds(source);
  if (ids.length === 0) fail(`${file}: needs at least one <!-- example: name -->`);
  for (const id of ids) {
    const example = join(examplesDir, slug, `${id}.tsx`);
    if (!existsSync(example)) fail(`${file}: missing example ${example}`);
  }
  const exampleFolder = join(examplesDir, slug);
  if (existsSync(exampleFolder)) {
    for (const example of readdirSync(exampleFolder).filter((name) => name.endsWith(".tsx"))) {
      const id = example.replace(/\.tsx$/, "");
      if (!ids.includes(id)) fail(`${file}: example ${example} is not referenced`);
    }
  }

  if (!source.includes("<!-- props -->")) fail(`${file}: Props section must contain <!-- props -->`);
  const propsSection = /## Props\n([\s\S]*?)(?=\n## )/.exec(source);
  if (propsSection?.[1] && /^\| /m.test(propsSection[1])) fail(`${file}: remove the handwritten Props table and leave <!-- props -->`);
  for (const fence of source.matchAll(/```[^\n]*\n([\s\S]*?)```/g)) {
    const lines = (fence[1] ?? "").split("\n").filter((line) => line.trim() !== "");
    if (lines.length > 1) fail(`${file}: code fence is longer than one line. Move it to an example file.`);
  }

  const componentFile = join(componentsDir, `${slug}.tsx`);
  if (!existsSync(componentFile)) {
    fail(`${file}: no component file at ${componentFile}`);
    continue;
  }
  try {
    const table = renderPropsTable(extractProps(componentFile, fields.name ?? ""));
    const generated = join(root, "packages/web/dist/docs/components", file);
    if (!existsSync(generated)) fail(`${file}: generated doc is missing. Build @authentiq-tech/web.`);
    else if (/<!-- example:|from "\.\.\/\.\.\/src\//.test(readFileSync(generated, "utf8"))) fail(file + ": example needs public imports and complete code");
    else if (!readFileSync(generated, "utf8").includes(table)) fail(`${file}: generated props drifted. Rebuild @authentiq-tech/web.`);
  } catch (error) {
    fail(`${file}: ${error instanceof Error ? error.message : "props extraction failed"}`);
  }
}

function walk(dir: string) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) {
      walk(path);
      continue;
    }
    if (!entry.endsWith(".md")) continue;
    const source = readFileSync(path, "utf8");
    for (const match of source.matchAll(/\]\(([^)]+)\)/g)) {
      const target = match[1] ?? "";
      if (target.startsWith("http") || target.startsWith("#") || target.startsWith("mailto:")) continue;
      const [file, anchor] = target.split("#");
      if (!file) continue;
      const resolved = resolve(dirname(path), file);
      if (!existsSync(resolved)) fail(`${path}: broken link ${target}`);
      else if (anchor && !readFileSync(resolved, "utf8").toLowerCase().includes(anchor.toLowerCase().replace(/-/g, " "))) {
        fail(`${path}: missing anchor #${anchor} in ${file}`);
      }
    }
  }
}

walk(join(root, "docs"));
walk(join(root, "packages/web/docs"));
walk(join(root, "packages/web/dist/docs/components"));

// Follow the same paths available to a product after authentiq-ui init.
const web = join(root, "packages/web");
const manifest = JSON.parse(readFileSync(join(web, "package.json"), "utf8")) as {files: string[]};
for (const folder of ["docs", "skills", "dist"]) {
  if (!manifest.files.includes(folder)) fail(`web package must ship ${folder}`);
}
const guide = join(web, "docs/creation.md");
if (!existsSync(guide)) fail("Missing product creation guide");
const checklist = join(web, "docs/review/checklist.md");
if (!existsSync(checklist) || readFileSync(checklist, "utf8").trim().split(/\s+/).length > 250) {
  fail("Keep the required review checklist available and under 250 words");
}
for (const entry of ["AGENTS.md", "packages/web/docs/creation.md", "docs/agents/soft-paper.md"]) {
  if (!readFileSync(join(root, entry), "utf8").includes("review/checklist.md")) {
    fail(entry + " must link to the visual review checklist");
  }
}
for (const skill of ["m3-create-component", "m3-create-icon", "m3-screen-review"]) {
  const file = join(web, "skills", skill, "SKILL.md");
  if (!existsSync(file) || !readFileSync(file, "utf8").includes("](../../docs/creation.md)")) {
    fail(`${skill} must link to the shared creation guide`);
  }
}

const agentsBlockPath = join(root, "packages/web/dist/agents-block.md");
if (!existsSync(agentsBlockPath)) fail("packages/web/dist/agents-block.md is missing. Build @authentiq-tech/web.");
else if (Buffer.byteLength(readFileSync(agentsBlockPath)) > 8192) fail("agents block is over 8 KB");
else if (!readFileSync(agentsBlockPath, "utf8").includes("creation.md")) fail("agents block must point to creation.md");

for (const file of ["components.json", "llms.txt", "llms-full.txt"]) {
  if (!existsSync(join(root, "packages/web/dist", file))) fail(`packages/web/dist/${file} is missing. Build @authentiq-tech/web.`);
}
if (!existsSync(join(root, "packages/tokens/dist/tokens.json"))) fail("packages/tokens/dist/tokens.json is missing. Build @authentiq-tech/tokens.");

if (errors.length > 0) {
  for (const error of errors) console.error(error);
  process.exit(1);
}
console.log("docs:lint ok");
