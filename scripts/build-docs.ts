/**
 * Writes the generated docs catalog: components.json, llms.txt, llms-full.txt,
 * per-page Markdown with compiler-generated props, and site.json for pre-render.
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { applyProps, extractProps, renderPropsTable, type PropDoc } from "../packages/web/scripts/props.ts";
import { renderMarkdown } from "./docs/markdown.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const webRoot = join(root, "packages/web");
const docsRoot = join(webRoot, "docs");
const outDir = join(webRoot, "dist/docs");

interface ComponentRecord {
  name: string;
  slug: string;
  import: string;
  summary: string;
  when: string;
  category: string;
  status: string;
  m3: string;
  replaces: string;
  related: string[];
  doc: string;
  headings: string[];
  doDont: string;
  props: PropDoc[];
  markdown: string;
}

interface FoundationRecord {
  title: string;
  doc: string;
  headings: string[];
  body: string;
}

interface SitePage {
  route: string;
  markdown: string;
  html: string;
}

function frontmatter(source: string, file: string): Record<string, string> {
  const match = /^---\n([\s\S]*?)\n---/.exec(source);
  if (!match?.[1]) throw new Error(`${file}: missing frontmatter`);
  const fields: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const index = line.indexOf(":");
    if (index === -1) continue;
    fields[line.slice(0, index).trim()] = line.slice(index + 1).trim();
  }
  return fields;
}

function section(markdown: string, heading: string): string {
  const match = new RegExp(`## ${heading.replaceAll("/", "\\/")}\\n([\\s\\S]*?)(?=\\n## |$)`).exec(markdown);
  return match?.[1]?.trim() ?? "";
}

function headings(markdown: string): string[] {
  return [...markdown.matchAll(/^## (.+)$/gm)].map((match) => match[1] ?? "");
}

const foundationRoutes: Array<[string, string]> = [
  ["/foundations/paper", "paper.md"],
  ["/foundations/color", "color.md"],
  ["/foundations/type", "typography.md"],
  ["/foundations/shape", "shape-elevation.md"],
  ["/foundations/elevation", "shape-elevation.md"],
  ["/foundations/motion", "motion.md"],
  ["/foundations/state", "state.md"],
  ["/foundations/realtime", "realtime.md"],
  ["/foundations/theming", "theming.md"],
];

const components: ComponentRecord[] = readdirSync(join(docsRoot, "components"))
  .filter((file) => file.endsWith(".md"))
  .sort()
  .map((file) => {
    const source = readFileSync(join(docsRoot, "components", file), "utf8");
    const fields = frontmatter(source, file);
    const slug = file.replace(/\.md$/, "");
    const name = fields.name ?? "";
    const props = extractProps(join(webRoot, "src/components", `${slug}.tsx`), name);
    const expanded = source.replace(/<!-- example: ([\w-]+) -->/g, (_, id: string) => {
      const code = readFileSync(join(webRoot, "examples", slug, id + ".tsx"), "utf8")
        .replace(/from "\.\.\/\.\.\/src\/components\/([\w-]+)"/g, (_, module: string) => {
          const doc = readFileSync(join(docsRoot, "components", module + ".md"), "utf8");
          return /^category: audio$/m.test(doc) ? 'from "@authentiq-tech/web/audio"' : 'from "@authentiq-tech/web"';
        });
      return ["```tsx", code.trim(), "```", ""].join("\n");
    });
    const markdown = applyProps(expanded, renderPropsTable(props));
    return {
      name,
      slug,
      import: fields.import ?? "",
      summary: fields.summary ?? "",
      when: fields.when ?? "",
      category: fields.category ?? "",
      status: fields.status ?? "",
      m3: fields.m3 ?? "",
      replaces: fields.replaces ?? "",
      related: (fields.related ?? "").split(",").map((item) => item.trim()).filter((item) => item.length > 0),
      doc: `dist/docs/components/${file}`,
      headings: headings(markdown),
      doDont: section(markdown, "Do / Don't"),
      props,
      markdown,
    };
  });

const foundations: FoundationRecord[] = readdirSync(join(docsRoot, "foundations"))
  .filter((file) => file.endsWith(".md"))
  .sort()
  .map((file) => {
    const body = readFileSync(join(docsRoot, "foundations", file), "utf8");
    const title = /^# (.+)$/m.exec(body)?.[1] ?? file;
    return { title, doc: `docs/foundations/${file}`, headings: headings(body), body };
  });

const version = (JSON.parse(readFileSync(join(webRoot, "package.json"), "utf8")) as { version: string }).version;
mkdirSync(join(outDir, "components"), { recursive: true });
for (const component of components) {
  writeFileSync(join(outDir, "components", `${component.slug}.md`), component.markdown.replaceAll("](../", "](../../../docs/"));
}

const home = [
  "# AuthentiQ UI",
  "",
  "Material 3 Expressive for React. Explore controls, audio tools and foundations.",
  "",
  "## Components",
  "",
  ...components.map((component) => `- [${component.name}](components/${component.slug}/index.md): ${component.when}`),
  "",
  "## Foundations",
  "",
  ...foundationRoutes.map(([route, file]) => {
    const title = foundations.find((foundation) => foundation.doc.endsWith(file))?.title ?? file;
    return `- [${title}](${route.slice(1)}/index.md)`;
  }),
  "",
].join("\n");

const pages: SitePage[] = [
  { route: "/", markdown: home, html: renderMarkdown(home) },
  ...foundationRoutes.map(([route, file]) => {
    const markdown = readFileSync(join(docsRoot, "foundations", file), "utf8");
    return { route, markdown, html: renderMarkdown(markdown) };
  }),
  ...components.map((component) => ({
    route: `/components/${component.slug}`,
    markdown: component.markdown,
    html: renderMarkdown(component.markdown),
  })),
];

writeFileSync(join(webRoot, "dist/components.json"), `${JSON.stringify({ version, components, foundations }, null, 2)}\n`);
writeFileSync(join(outDir, "site.json"), `${JSON.stringify(pages)}\n`);

const llms = [
  "# AuthentiQ UI",
  "",
  "> Material 3 Expressive components and tokens. Look up with `authentiq-ui search` and `authentiq-ui show`.",
  "",
  "Every screen, component, icon and illustration change follows docs/review/checklist.md and docs/creation.md in @authentiq-tech/web. Compare the approved images and mistake gallery, run layout checks and obtain independent review.",
  "",
  "## Components",
  "",
  ...components.map((component) => `- [${component.name}](../${component.doc}): ${component.when}`),
  "",
  "## Foundations",
  "",
  ...foundations.map((foundation) => `- [${foundation.title}](../${foundation.doc})`),
  "",
  "Tokens: dist/tokens.json in @authentiq-tech/tokens.",
  "",
].join("\n");

const llmsFull = [
  llms,
  ...components.map(({ markdown }) => markdown
    .replaceAll("](../", "](../docs/")
    .replace(/\]\(([\w-]+\.md)/g, "](docs/components/$1")),
  ...foundations.map(({ body }) => body
    .replaceAll("](../../dist/", "](")
    .replace(/\]\(([\w-]+\.md)/g, "](../docs/foundations/$1")),
].join("\n\n");

writeFileSync(join(webRoot, "dist/llms.txt"), llms);
writeFileSync(join(webRoot, "dist/llms-full.txt"), llmsFull);
console.log(`docs: wrote components.json (${components.length} components) and ${pages.length} pages`);

interface ManifestEntry {
  name: string;
  filled: boolean;
  animations: string[];
  import: string;
}
const manifest = JSON.parse(readFileSync(join(root, "packages/icons/dist/manifest.json"), "utf8")) as { icons: ManifestEntry[] };
const iconRows = manifest.icons.filter((entry) => !entry.import.includes("/illustrations"));
const illustrationRows = manifest.icons.filter((entry) => entry.import.includes("/illustrations"));
const inventory = [
  "# Inventory",
  "",
  "Generated from `packages/web/dist/components.json` and `packages/icons/dist/manifest.json`. Do not edit by hand.",
  "",
  "## Components",
  "",
  "| Name | Category | When |",
  "| --- | --- | --- |",
  ...components.map((component) => `| ${component.name} | ${component.category} | ${component.when} |`),
  "",
  "## Icons",
  "",
  "| Name | Filled | Animations |",
  "| --- | --- | --- |",
  ...iconRows.map((entry) => `| ${entry.name} | ${entry.filled ? "yes" : "no"} | ${entry.animations.join(", ") || "none"} |`),
  "",
  "## Illustrations",
  "",
  "| Name | Animations |",
  "| --- | --- |",
  ...illustrationRows.map((entry) => `| ${entry.name} | ${entry.animations.join(", ") || "none"} |`),
  "",
].join("\n");
writeFileSync(join(root, "docs/INVENTORY.md"), inventory);
console.log(`docs: wrote INVENTORY.md (${components.length} components, ${iconRows.length} icons, ${illustrationRows.length} illustrations)`);
