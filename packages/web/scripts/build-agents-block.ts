/**
 * Generates dist/agents-block.md: the compact, always-on instructions that
 * `authentiq-ui init` writes into a product's AGENTS.md. Built from docs frontmatter
 * so the component index can never drift from what the package ships.
 */
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8")) as { name: string; version: string };

interface ComponentDoc {
  file: string;
  name: string;
  importLine: string;
  when: string;
}

function parseFrontmatter(source: string, file: string): Record<string, string> {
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

const componentsDir = join(root, "docs", "components");
const components: ComponentDoc[] = readdirSync(componentsDir)
  .filter((f) => f.endsWith(".md"))
  .sort()
  .map((file) => {
    const fm = parseFrontmatter(readFileSync(join(componentsDir, file), "utf8"), file);
    const { name, import: importLine, summary, when } = fm;
    if (!name || !importLine || !summary || !when) throw new Error(`${file}: frontmatter needs name, import, summary, when`);
    if (summary.includes("|") || when.includes("|")) throw new Error(`${file}: summary and when must not contain "|"`);
    if (summary.length > 160) throw new Error(`${file}: summary is longer than 160 characters`);
    if (when.length > 48) throw new Error(`${file}: when is longer than 48 characters`);
    return { file, name, importLine, when };
  });

const foundations = readdirSync(join(root, "docs", "foundations"))
  .filter((f) => f.endsWith(".md"))
  .sort();
const skills = readdirSync(join(root, "skills")).sort();

const lines = [
  `## UI: ${pkg.name} (v${pkg.version}) — Material 3 Expressive`,
  "Every UI change, including icons and illustrations, requires review/checklist.md under the docs root. Open creation.md and its approved images, compare two live examples and review/gallery.md. Run review/layout.md. Check inner clearance, overlapping layers and a fixed neighbor before, during and after changes. Exercise the real host through the longest result and recovery action. Check visibility before focusing or capturing the result. Get an independent verdict via review/independent.md or report it pending. Show screenshots. Build missing UI in AuthentiQ-Tech/ui.",
  "Rules:",
  "- Build UI only from @authentiq-tech/web. Never add or import shadcn (components/ui), @radix-ui/*, MUI, HeroUI, or other UI kits here.",
  "- Style with tokens only: color roles, type roles, shapes, elevation, motion, state-layer, and focus-ring.",
  "- Forbidden: hex/rgb colors, Tailwind palette names (bg-blue-500), default sizes (text-sm, rounded-lg, shadow-md — they do not exist here), arbitrary values (p-[13px]), dark: color overrides.",
  "- Compose library components, including audio. For missing UI use `m3-create-component`. Keep product data and layout here.",
  "- Layout and flow ideas may come from references (Mobbin, Figma); visual styling always comes from M3 tokens.",
  "- Before calling a screen done, load skill `m3-screen-review`.",
  "- Lookup: authentiq-ui search <query> and authentiq-ui show <Name>. Files: dist/components.json, @authentiq-tech/tokens/dist/tokens.json, dist/llms.txt.",
  "- Use only @authentiq-tech/icons for icons and illustrations. Load skill `m3-create-icon` for matching or drawing. No inline SVG.",
  "",
  "[Docs]|root: ./node_modules/@authentiq-tech/web/docs",
  `|foundations:{${foundations.join(",")}}`,
  "|components (name|import|when|doc relative to ../dist/docs/components/):",
  ...components.map((c) => `|${c.name}|${c.importLine}|${c.when}|${c.file}`),
  `|skills:{${skills.join(",")}} in ./node_modules/@authentiq-tech/web/skills (also linked in .cursor/skills and .claude/skills)`,
];

const block = `${lines.join("\n")}\n`;
if (Buffer.byteLength(block) > 8192) throw new Error(`agents block is ${Buffer.byteLength(block)} bytes. The limit is 8192.`);
mkdirSync(join(root, "dist"), { recursive: true });
writeFileSync(join(root, "dist", "agents-block.md"), block);
console.log(`web: wrote dist/agents-block.md (${components.length} components, ${Buffer.byteLength(block)} bytes)`);
