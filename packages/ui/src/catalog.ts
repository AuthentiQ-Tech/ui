import { existsSync, readFileSync, realpathSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { UiCliError } from "./errors";

export interface PropDoc {
  name: string;
  type: string;
  required: boolean;
  defaultValue: string;
  description: string;
}

export interface ComponentRecord {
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

export interface FoundationRecord {
  title: string;
  doc: string;
  headings: string[];
  body: string;
}

export interface TokenRecord {
  name: string;
  kind: string;
  utilities: string[];
}

export interface IconRecord {
  name: string;
  tags: string[];
  meaning?: string;
  import: string;
}

export interface Catalog {
  components: ComponentRecord[];
  foundations: FoundationRecord[];
  tokens: TokenRecord[];
  icons: IconRecord[];
}

export interface SearchHit {
  title: string;
  detail: string;
  path: string;
  score: number;
}

const workspaceFolder: Record<string, string> = {
  "@authentiq-tech/web": "web",
  "@authentiq-tech/tokens": "tokens",
  "@authentiq-tech/icons": "icons",
};

function namedPackage(dir: string, name: string): string | undefined {
  if (!existsSync(join(dir, "package.json"))) return undefined;
  const parsed = JSON.parse(readFileSync(join(dir, "package.json"), "utf8")) as { name?: string };
  return parsed.name === name ? realpathSync(dir) : undefined;
}

function findPackage(cwd: string, name: string): string | undefined {
  for (let dir = resolve(cwd); ; dir = dirname(dir)) {
    const installed = namedPackage(join(dir, "node_modules", name), name);
    if (installed) return installed;
    const folder = workspaceFolder[name];
    if (folder && existsSync(join(dir, "pnpm-workspace.yaml"))) {
      const workspace = namedPackage(join(dir, "packages", folder), name);
      if (workspace) return workspace;
    }
    if (dirname(dir) === dir) return undefined;
  }
}

export function loadInstalledCatalog(cwd: string): Catalog {
  const web = findPackage(cwd, "@authentiq-tech/web");
  if (!web) throw new UiCliError("@authentiq-tech/web is not installed. Run: pnpm add @authentiq-tech/web");
  const componentsPath = join(web, "dist/components.json");
  if (!existsSync(componentsPath)) throw new UiCliError(`${componentsPath} is missing. Upgrade @authentiq-tech/web.`);
  const parsed = JSON.parse(readFileSync(componentsPath, "utf8")) as { components: ComponentRecord[]; foundations: FoundationRecord[] };

  const tokensRoot = findPackage(cwd, "@authentiq-tech/tokens") ?? findPackage(web, "@authentiq-tech/tokens");
  const tokensPath = tokensRoot ? join(tokensRoot, "dist/tokens.json") : "";
  if (!tokensRoot || !existsSync(tokensPath)) throw new UiCliError("dist/tokens.json is missing from @authentiq-tech/tokens.");
  const tokens = JSON.parse(readFileSync(tokensPath, "utf8")) as { tokens: TokenRecord[] };

  const iconsRoot = findPackage(cwd, "@authentiq-tech/icons") ?? findPackage(web, "@authentiq-tech/icons");
  const manifestPath = iconsRoot ? join(iconsRoot, "dist/manifest.json") : "";
  const icons = iconsRoot && existsSync(manifestPath) ? ((JSON.parse(readFileSync(manifestPath, "utf8")) as { icons?: IconRecord[] }).icons ?? []) : [];

  return { components: parsed.components, foundations: parsed.foundations, tokens: tokens.tokens, icons };
}

function matches(text: string, terms: string[]): boolean {
  const haystack = text.toLowerCase();
  return terms.every((term) => haystack.includes(term));
}

export function searchCatalog(catalog: Catalog, query: string): SearchHit[] {
  const terms = query.toLowerCase().split(/\s+/).filter((term) => term.length > 0);
  if (terms.length === 0) return [];
  const hits: SearchHit[] = [];

  for (const component of catalog.components) {
    const fields: Array<[string, number]> = [
      [component.name, 100],
      [component.when, 60],
      [component.summary, 50],
      [component.headings.join("\n"), 40],
      [component.doDont, 30],
    ];
    let score = fields.reduce((total, [text, weight]) => (matches(text, terms) ? total + weight : total), 0);
    if (component.name.toLowerCase() === terms.join(" ")) score += 100;
    if (score > 0) hits.push({ title: component.name, detail: component.when, path: `@authentiq-tech/web/${component.doc}`, score });
  }

  for (const foundation of catalog.foundations) {
    const fields: Array<[string, number]> = [
      [foundation.title, 40],
      [foundation.headings.join("\n"), 40],
      [foundation.body, 20],
    ];
    const score = fields.reduce((total, [text, weight]) => (matches(text, terms) ? total + weight : total), 0);
    const matchedHeading = foundation.headings.find((heading) => matches(heading, terms));
    if (score > 0) hits.push({ title: foundation.title, detail: matchedHeading ?? foundation.title, path: `@authentiq-tech/web/${foundation.doc}`, score });
  }

  for (const token of catalog.tokens) {
    let score = 0;
    if (token.name.toLowerCase() === terms.join(" ")) score += 100;
    if (matches(token.name, terms)) score += 80;
    if (matches(token.utilities.join(" "), terms)) score += 70;
    if (score > 0) hits.push({ title: token.name, detail: token.utilities.join(" "), path: "@authentiq-tech/tokens/dist/tokens.json", score });
  }

  for (const icon of catalog.icons) {
    const haystack = [icon.name, icon.tags.join(" "), icon.meaning, icon.import].join("\n");
    if (!matches(haystack, terms)) continue;
    const score = icon.name.toLowerCase() === terms.join(" ") ? 100 : 60;
    hits.push({ title: icon.name, detail: [icon.meaning, icon.import].filter(Boolean).join(" — "), path: "@authentiq-tech/icons/dist/manifest.json", score });
  }

  return hits.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title)).slice(0, 8);
}

export function showComponent(catalog: Catalog, name: string): string {
  const found = catalog.components.find((component) => component.name.toLowerCase() === name.toLowerCase());
  if (!found) throw new UiCliError(`No component named ${name}. Try: authentiq-ui search ${name}`);
  return found.markdown;
}
