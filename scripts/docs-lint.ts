/**
 * Checks component docs against the fixed template and the TypeScript props
 * declared in the matching component file.
 *
 * Run from the repo root: `tsx scripts/docs-lint.ts`
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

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

function propNamesInTable(source: string): string[] {
  const section = /## Props\n([\s\S]*?)(?=\n## )/.exec(source);
  if (!section?.[1]) return [];
  return [...section[1].matchAll(/^\| ([^|\s]+) \|/gm)].map((match) => match[1] ?? "").filter((name) => name !== "Name" && name !== "---");
}

function propNamesInSource(source: string): string[] {
  const names = new Set<string>();
  const interfaceBodies = [...source.matchAll(/interface \w+Props[^{]*\{([\s\S]*?)\n\}/g)];
  for (const body of interfaceBodies) {
    for (const field of body[1]?.matchAll(/^\s+(?:"([^"]+)"|(\w+))\??:/gm) ?? []) {
      const name = field[1] ?? field[2];
      if (name) names.add(name);
    }
  }
  return [...names];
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

  const componentFile = join(componentsDir, `${slug}.tsx`);
  if (!existsSync(componentFile)) {
    fail(`${file}: no component file at ${componentFile}`);
    continue;
  }
  const declared = propNamesInSource(readFileSync(componentFile, "utf8"));
  const documented = new Set(propNamesInTable(source));
  for (const name of declared) {
    if (!documented.has(name)) fail(`${file}: prop ${name} is missing from the Props table`);
  }
  for (const name of documented) {
    if (!declared.includes(name) && !readFileSync(componentFile, "utf8").includes(name)) {
      fail(`${file}: prop ${name} is not declared in the component`);
    }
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

if (errors.length > 0) {
  for (const error of errors) console.error(error);
  process.exit(1);
}
console.log("docs:lint ok");
