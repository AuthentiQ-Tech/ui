/**
 * Validates source SVG, writes React components, then copies the manifest and teaching files into dist.
 * tsup cleans dist, so metadata is written in the finish phase after tsup.
 */
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { iconIssues, svgElements } from "../src/validate";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const teachingDir = join(root, "svg/teaching");
const attributeNames: Record<string, string> = {
  class: "className",
  "stroke-width": "strokeWidth",
  "stroke-linecap": "strokeLinecap",
  "stroke-linejoin": "strokeLinejoin",
};

function componentName(fileName: string): string {
  const base = fileName.replace(/\.svg$/, "");
  const pascal = base
    .split("-")
    .map((part) => `${part.slice(0, 1).toUpperCase()}${part.slice(1)}`)
    .join("");
  return `${pascal}Icon`;
}

function jsx(svg: string): string {
  const inner = svg.replace(/<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
  return [...inner.matchAll(/<([a-zA-Z]+)([^>]*)\/>/g)]
    .map((match) => {
      const name = match[1] ?? "";
      const attrs = svgElements(`<${name}${match[2] ?? ""}>`)[0]?.attributes ?? {};
      if (attrs.class === "tone-1") attrs.pathLength = "1";
      const rendered = Object.entries(attrs)
        .map(([key, value]) => `${attributeNames[key] ?? key}="${value}"`)
        .join(" ");
      return `      <${name} ${rendered} />`;
    })
    .join("\n");
}

interface IconMeta {
  name: string;
  tags: string[];
  import: string;
  filled: boolean;
  animations: string[];
  parts: string[];
  file?: string;
}

function teachingIcons(): Array<{ fileName: string; svg: string; issues: string[] }> {
  return readdirSync(teachingDir)
    .filter((file) => file.endsWith(".svg"))
    .sort()
    .map((fileName) => {
      const svg = readFileSync(join(teachingDir, fileName), "utf8");
      return { fileName, svg, issues: iconIssues(svg) };
    });
}

function prepare() {
  const icons = teachingIcons();
  const styleDo = icons.find((icon) => icon.fileName === "style-do.svg");
  if (!styleDo) throw new Error("svg/teaching/style-do.svg is missing");
  if (styleDo.issues.length > 0) throw new Error(`style-do.svg failed validation:\n${styleDo.issues.join("\n")}`);
  const styleDont = iconIssues(readFileSync(join(root, "fixtures/style-dont.svg"), "utf8"));
  if (styleDont.length === 0) throw new Error("fixtures/style-dont.svg must stay an invalid example");

  const shipped = icons.filter((icon) => icon.issues.length === 0);
  const components = shipped
    .map((icon) => {
      const name = componentName(icon.fileName);
      const animation = svgElements(icon.svg)[0]?.attributes["data-animate"];
      const animate = animation ? `{ animate = "${animation}", ...props }` : "props";
      const pass = animation ? `animate={animate}` : "animate={props.animate}";
      const rest = animation ? "props" : "props";
      return `export function ${name}(${animate}: IconProps) {
  return (
    <Icon ${pass} {...${rest}}>
${jsx(icon.svg)}
    </Icon>
  );
}`;
    })
    .join("\n\n");

  writeFileSync(
    join(root, "src/generated.tsx"),
    `/** Generated from svg/. Do not edit. */\nimport { Icon, type IconProps } from "./icon";\n\n${components}\n`,
  );
  console.log(`icons: generated ${shipped.length} component(s)`);
}

function finish() {
  const icons = teachingIcons();
  const manifest: IconMeta[] = [];
  for (const icon of icons) {
    const name = icon.fileName.replace(/\.svg$/, "");
    const rootAttrs = svgElements(icon.svg)[0]?.attributes;
    const parts = [...new Set(svgElements(icon.svg).map((element) => element.attributes["data-part"]).filter((part): part is string => part !== undefined))];
    if (icon.issues.length > 0) {
      manifest.push({
        name,
        tags: ["teaching", "style", "dont"],
        import: "dist/teaching/style-dont.svg",
        filled: false,
        animations: [],
        parts,
        file: "dist/teaching/style-dont.svg",
      });
      continue;
    }
    manifest.push({
      name,
      tags: ["teaching", "style", "do"],
      import: `import { ${componentName(icon.fileName)} } from "@authentiq-tech/icons"`,
      filled: false,
      animations: rootAttrs?.["data-animate"] ? [rootAttrs["data-animate"]] : [],
      parts,
    });
  }
  mkdirSync(join(root, "dist/teaching"), { recursive: true });
  for (const icon of icons) writeFileSync(join(root, "dist/teaching", icon.fileName), icon.svg);
  const rejected = readFileSync(join(root, "fixtures/style-dont.svg"), "utf8");
  writeFileSync(join(root, "dist/teaching", "style-dont.svg"), rejected);
  manifest.push({
    name: "style-dont",
    tags: ["teaching", "style", "dont"],
    import: "dist/teaching/style-dont.svg",
    filled: false,
    animations: [],
    parts: [],
    file: "dist/teaching/style-dont.svg",
  });
  writeFileSync(join(root, "dist/manifest.json"), `${JSON.stringify({ icons: manifest }, null, 2)}\n`);
  console.log(`icons: wrote dist/manifest.json (${manifest.length} entries)`);
}

const phase = process.argv[2] ?? "prepare";
if (phase === "prepare") prepare();
else if (phase === "finish") finish();
else throw new Error(`Unknown phase ${phase}`);
