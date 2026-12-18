/**
 * Validates source SVG, writes React components, then copies the manifest and teaching files into dist.
 * tsup cleans dist, so metadata is written in the finish phase after tsup.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { iconIssues, illustrationIssues, svgElements } from "../src/validate";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const teachingDir = join(root, "svg/teaching");
const attributeNames: Record<string, string> = {
  class: "className",
  "stroke-width": "strokeWidth",
  "stroke-linecap": "strokeLinecap",
  "stroke-linejoin": "strokeLinejoin",
  "fill-rule": "fillRule",
};

function componentName(fileName: string): string {
  const filled = fileName.includes(".filled.");
  const base = fileName.replace(/\.filled\.svg$/, "").replace(/\.svg$/, "");
  const pascal = base
    .split("-")
    .map((part) => `${part.slice(0, 1).toUpperCase()}${part.slice(1)}`)
    .join("");
  return `${pascal}${filled ? "Filled" : ""}Icon`;
}

function iconName(fileName: string): string {
  return fileName.replace(/\.filled\.svg$/, "").replace(/\.svg$/, "");
}

function jsx(svg: string, target?: string): string {
  const destinations = target ? svgElements(target).slice(1) : undefined;
  const inner = svg.replace(/<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
  return [...inner.matchAll(/<([a-zA-Z]+)([^>]*)\/>/g)]
    .map((match, index) => {
      const name = match[1] ?? "";
      const attrs = svgElements(`<${name}${match[2] ?? ""}>`)[0]?.attributes ?? {};
      const destination = destinations?.[index]?.attributes;
      if (attrs.class === "tone-1" && attrs.stroke !== "none") attrs.pathLength = "1";
      const rendered = Object.entries(attrs)
        .map(([key, value]) => {
          if (key === "d" && destination) return `d={active ? "${destination.d}" : "${value}"}`;
          return `${attributeNames[key] ?? key}="${value}"`;
        })
        .join(" ");
      return `      <${destination ? "MorphPath" : name} ${rendered} />`;
    })
    .join("\n");
}

// Match the session role IDs and source kinds used by Herald Mix Lab.
const roleIds: Record<string, string> = {
  "speech-lead": "speech_lead", speech: "speech", vocal: "vocal", choir: "choir",
  keys: "keys", guitar: "guitar", bass: "bass", kick: "drums_kick",
  drums: "drums_other", overheads: "drums_overhead", playback: "playback",
  ambience: "ambience", ignore: "ignore",
};
const sourceKinds: Record<string, string> = { device: "device", "recording-folder": "file" };

const markerShortcuts: Record<string, string> = {
  lead: "L", bad: "B", good: "G", note: "N",
  worship: "1", sermon: "2", prayer: "3", announcements: "4", other: "5",
};

const setupSteps = ["device", "name", "roles", "link", "soundcheck", "target", "record", "done"];

function illustrationGroup(name: string) {
  if (name.startsWith("setup-")) return "Setup";
  if (["hero", "foundations", "icons-header", "illustrations-header"].includes(name)) return "Inventory";
  if (["welcome", "success-state", "maintenance", "not-found", "no-access"].includes(name)) return "Shared";
  if (name.startsWith("no-") || name === "nothing-to-evaluate") return "Empty states";
  return "System status";
}

interface IconMeta {
  illustrationGroup?: string;
  setupStep?: number;
  markerKind?: string;
  markerShortcut?: string;
  channelRole?: string;
  sourceKind?: string;
  name: string;
  tags: string[];
  import: string;
  filled: boolean;
  animations: string[];
  parts: string[];
  file?: string;
}

function readIcons(dir: string, check: (svg: string) => string[] = iconIssues): Array<{ fileName: string; svg: string; issues: string[] }> {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((file) => file.endsWith(".svg"))
    .sort()
    .map((fileName) => {
      const svg = readFileSync(join(dir, fileName), "utf8");
      return { fileName, svg, issues: check(svg) };
    });
}

function illustrationComponentName(fileName: string): string {
  const pascal = fileName
    .replace(/\.svg$/, "")
    .split("-")
    .map((part) => `${part.slice(0, 1).toUpperCase()}${part.slice(1)}`)
    .join("");
  return `${pascal}Illustration`;
}

function teachingIcons() {
  return readIcons(teachingDir);
}

function productIcons() {
  return readIcons(join(root, "svg/icons"));
}

function sceneIllustrations() {
  return readIcons(join(root, "svg/illustrations"), illustrationIssues);
}

type Pair = readonly [from: string, to: string];
const pairs: Record<"icons" | "illustrations", Pair[]> = {
  icons: [["home", "back"], ["play", "pause"], ["chevron-down", "chevron-up"], ["record", "stop"], ["link", "unlink"], ["speaker", "mute"], ["compressor", "expander"], ["mic", "mic-off"], ["input", "output"], ["scene-store", "scene-recall"], ["preset-import", "preset-export"], ["menu", "close"], ["expand", "collapse"], ["fullscreen", "fullscreen-exit"], ["visibility", "visibility-off"], ["chevron-left", "chevron-right"]],
  illustrations: [],
};

// Keep the same path nodes mounted across both states. Only d changes.
function morphComponents(family: keyof typeof pairs) {
  const wrapper = family === "icons" ? "Icon" : "Illustration";
  const read = (name: string) => readFileSync(join(root, "svg", family, name + ".svg"), "utf8");
  const signature = (svg: string) => svgElements(svg).slice(1).map(({ name, attributes }) => {
    const { d, ...paint } = attributes;
    if (name !== "path" || !d || !paint["data-part"]) throw new Error("Morphs require named paths");
    return [Object.entries(paint).sort(), d.replace(/[-+]?(?:\d*\.)?\d+/g, "#")];
  });

  return pairs[family].map(([from, to]) => {
    const start = read(from);
    const end = read(to);
    if (JSON.stringify(signature(start)) !== JSON.stringify(signature(end))) {
      throw new Error(`Incompatible paths for ${from} → ${to}`);
    }
    const prefix = to.startsWith(from + "-") ? "" : componentName(from).replace(/Icon$/, "");
    const sharedGroup = ["scene-", "preset-"].find((group) => from.startsWith(group) && to.startsWith(group));
    const target = sharedGroup ? to.slice(sharedGroup.length) : to;
    const name = prefix + componentName(target).replace(/Icon$/, "Morph");
    return `export function ${name}({ active, ...props }: ${wrapper}Props & { active: boolean }) {
  return (
    <${wrapper} {...props} data-morph="${from}-${to}" data-artwork={active ? "${to}" : "${from}"}>
${jsx(start, end)}
    </${wrapper}>
  );
}`;
  }).join("\n\n");
}

function prepare() {
  const icons = teachingIcons();
  const styleDo = icons.find((icon) => icon.fileName === "style-do.svg");
  if (!styleDo) throw new Error("svg/teaching/style-do.svg is missing");
  if (styleDo.issues.length > 0) throw new Error(`style-do.svg failed validation:\n${styleDo.issues.join("\n")}`);
  const styleDont = iconIssues(readFileSync(join(root, "fixtures/style-dont.svg"), "utf8"));
  if (styleDont.length === 0) throw new Error("fixtures/style-dont.svg must stay an invalid example");

  const product = productIcons();
  const broken = product.filter((icon) => icon.issues.length > 0);
  if (broken.length > 0) {
    throw new Error(broken.map((icon) => `${icon.fileName}: ${icon.issues.join(", ")}`).join("\n"));
  }
  const shipped = [...icons.filter((icon) => icon.issues.length === 0), ...product];
  const components = shipped
    .map((icon) => {
      const name = componentName(icon.fileName);
      const animation = svgElements(icon.svg)[0]?.attributes["data-animate"];
      const signature = animation ? `{ animate = "${animation}", ...props }` : "props";
      const animationProp = animation ? " animate={animate}" : "";
      return `export function ${name}(${signature}: IconProps) {
  return (
    <Icon${animationProp} {...props} data-artwork="${icon.fileName.slice(0, -4)}">
${jsx(icon.svg)}
    </Icon>
  );
}`;
    })
    .join("\n\n");

  writeFileSync(
    join(root, "src/generated.tsx"),
    `/** Generated from svg/. Do not edit. */\nimport { Icon, type IconProps } from "./icon";\nimport { MorphPath } from "./morph-path";\n\n${components}\n\n${morphComponents("icons")}\n`,
  );
  console.log(`icons: generated ${shipped.length} component(s)`);

  const scenes = sceneIllustrations();
  const brokenScenes = scenes.filter((scene) => scene.issues.length > 0);
  if (brokenScenes.length > 0) {
    throw new Error(brokenScenes.map((scene) => `${scene.fileName}: ${scene.issues.join(", ")}`).join("\n"));
  }
  const sceneComponents = scenes
    .map((scene) => {
      const name = illustrationComponentName(scene.fileName);
      return `export function ${name}({ animate = "enter", idle = false, ...props }: IllustrationProps) {
  return (
    <Illustration animate={animate} idle={idle} {...props} data-artwork="${scene.fileName.slice(0, -4)}">
${jsx(scene.svg)}
    </Illustration>
  );
}`;
    })
    .join("\n\n");
  writeFileSync(
    join(root, "src/generated-illustrations.tsx"),
    `/** Generated from svg/illustrations. Do not edit. */\nimport { Illustration, type IllustrationProps } from "./illustration";\nimport { MorphPath } from "./morph-path";\n\n${sceneComponents}\n\n${morphComponents("illustrations")}\n`,
  );
  console.log(`icons: generated ${scenes.length} illustration(s)`);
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
  for (const icon of productIcons()) {
    const filled = icon.fileName.includes(".filled.");
    const base = iconName(icon.fileName);
    const name = filled ? `${base}-filled` : base;
    const channelRole = roleIds[name];
    const sourceKind = sourceKinds[name];
    const markerKind = name.startsWith("marker-") ? name.slice(7) : undefined;
    const markerShortcut = markerKind && markerShortcuts[markerKind];
    const tags = new Set([base]);
    if (markerKind) tags.add(markerKind);
    if (filled) tags.add("filled");
    if (channelRole) tags.add(channelRole);
    if (sourceKind) tags.add(sourceKind);
    if (base === "network") tags.add("dante");
    if (base === "radio") tags.add("on-air");
    const rootAttrs = svgElements(icon.svg)[0]?.attributes;
    const parts = [...new Set(svgElements(icon.svg).map((element) => element.attributes["data-part"]).filter((part): part is string => part !== undefined))];
    manifest.push({
      name,
      ...(markerKind && { markerKind }),
      ...(markerShortcut && { markerShortcut }),
      ...(channelRole && { channelRole }),
      ...(sourceKind && { sourceKind }),
      tags: [...tags],
      import: `import { ${componentName(icon.fileName)} } from "@authentiq-tech/icons"`,
      filled,
      animations: rootAttrs?.["data-animate"] ? [rootAttrs["data-animate"]] : [],
      parts,
    });
  }
  for (const scene of sceneIllustrations()) {
    const name = scene.fileName.replace(/\.svg$/, "");
    const parts = [...new Set(svgElements(scene.svg).map((element) => element.attributes["data-part"]).filter((part): part is string => part !== undefined))];
    const group = illustrationGroup(name);
    const setupStep = setupSteps.findIndex((step) => name === `setup-${step}`) + 1;
    manifest.push({
      name,
      illustrationGroup: group,
      ...(setupStep && { setupStep }),
      tags: ["illustration", name, group.toLowerCase()],
      import: `import { ${illustrationComponentName(scene.fileName)} } from "@authentiq-tech/icons/illustrations"`,
      filled: false,
      animations: ["enter", ...(parts.includes("idle") ? ["idle"] : [])],
      parts,
    });
  }
  const meanings: Record<string, string> = JSON.parse(readFileSync(join(root, "meanings.json"), "utf8"));
  const entries = manifest.map((entry) => {
    const meaning = meanings[entry.name.replace(/-filled$/, "")];
    if (!meaning?.trim()) throw new Error(`Missing meaning for ${entry.name}`);
    const family = entry.tags.includes("illustration") ? "illustrations" : "icons";
    const pair = pairs[family].find(([from, to]) => entry.name === from || entry.name === to);
    if (entry.file) return { ...entry, meaning };
    const animations = [...new Set([...entry.animations, "action", "enter", "exit"])];
    return pair ? { ...entry, meaning, animations: [...animations, "morph"], morph: pair } : { ...entry, meaning, animations };
  });
  writeFileSync(join(root, "dist/manifest.json"), `${JSON.stringify({ icons: entries }, null, 2)}\n`);
  console.log(`icons: wrote dist/manifest.json (${manifest.length} entries)`);
}

const phase = process.argv[2] ?? "prepare";
if (phase === "prepare") prepare();
else if (phase === "finish") finish();
else throw new Error(`Unknown phase ${phase}`);
