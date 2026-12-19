// Verify the actual publish directory without Vite's SPA fallback.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const dist = fileURLToPath(new URL("../apps/docs/dist/", import.meta.url));
const read = file => readFileSync(resolve(dist, file), "utf8");
const { components } = JSON.parse(read("components.json"));
const routes = ["", "icons/", "illustrations/", "showcase/", "inventory/", "components/benchmark/"];
for (const { slug } of components) {
  const route = "components/" + slug + "/";
  routes.push(route);
  const markdown = read(route + "index.md");
  if (!markdown.includes("```tsx") || markdown.includes("<!-- example:")) throw Error("Missing example in " + route);
}
for (const route of routes) {
  if (!read(route + "index.html").includes('src="/ui/assets/')) throw Error("Invalid Pages base at " + route);
}
for (const file of readdirSync(dist, { recursive: true })) {
  if (!/\.(html|md|txt)$/.test(file)) continue;
  const links = file.endsWith(".html") ? /(?:href|src)="([^"]+)"/g : /\]\(([^)]+)\)/g;
  for (const [, target] of read(file).matchAll(links)) {
    const url = new URL(target, "https://authentiq-tech.github.io/ui/" + file);
    if (url.origin !== "https://authentiq-tech.github.io") continue;
    if (!url.pathname.startsWith("/ui/") || !existsSync(resolve(dist, url.pathname.slice(4)))) {
      throw Error(file + " links to missing " + target);
    }
  }
}
console.log("Verified Pages entries, links and examples for " + components.length + " components.");
