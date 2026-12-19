import { studies } from "./src/studyCatalog";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";

interface SitePage {
  route: string;
  markdown: string;
  html: string;
}

// Files in the npm package and directory URLs on Pages have different roots.
const sourceDocs = "https://github.com/AuthentiQ-Tech/ui/blob/main/packages/web/docs/";
function hostedLinks(text: string) {
  return text.replace(/(\]\(|href=")([.\w/-]+)\.md(?=[)#"])/g, (link, prefix: string, path: string) => {
    const slug = path.split("/").pop() ?? "";
    if (Object.hasOwn(studies, slug)) return prefix + "/ui/components/" + slug + "/index.md";
    if (slug === "index") return link;
    if (path.includes("review/")) return prefix + sourceDocs + "review/" + slug + ".md";
    return prefix + sourceDocs + "foundations/" + slug + ".md";
  });
}

function prerenderDocs(): Plugin {
  let dist: string;
  let building = false;
  return {
    name: "prerender-docs",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = req.url?.split("?")[0];
        if (!path?.endsWith("/index.md")) return next();
        const pages = JSON.parse(readFileSync(new URL("../../packages/web/dist/docs/site.json", import.meta.url), "utf8")) as SitePage[];
        const page = pages.find(item => "/ui" + (item.route === "/" ? "" : item.route) + "/index.md" === path);
        if (!page) return next();
        res.setHeader("Content-Type", "text/markdown; charset=utf-8");
        res.end(hostedLinks(page.markdown));
      });
    },
    configResolved(config) {
      building = config.command === "build";
      dist = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      if (!building) return;
      const shell = readFileSync(resolve(dist, "index.html"), "utf8");
      writeFileSync(resolve(dist, "404.html"), shell);
      writeFileSync(resolve(dist, ".nojekyll"), "");
      copyFileSync(resolve(dist, "../node_modules/@fontsource-variable/roboto-flex/LICENSE"),
        resolve(dist, "Roboto-Flex-LICENSE.txt"));
      for (const route of ["icons", "illustrations", "showcase", "components/benchmark"]) {
        mkdirSync(resolve(dist, route), { recursive: true });
        writeFileSync(resolve(dist, route, "index.html"), shell);
      }
      const sitePath = resolve(dirname(fileURLToPath(import.meta.url)), "../../packages/web/dist/docs/site.json");
      const pages = JSON.parse(readFileSync(sitePath, "utf8")) as SitePage[];
      for (const page of pages) {
        const article = `<main id="prerender"><p><a href="index.md">Markdown</a></p>\n${hostedLinks(page.html)}\n</main>`;
        if (!shell.includes('<div id="root"></div>')) throw new Error("docs shell is missing #root");
        const html = shell.replace('<div id="root"></div>', `${article}\n    <div id="root"></div>`);
        if (page.route === "/") {
          writeFileSync(resolve(dist, "index.html"), html);
          writeFileSync(resolve(dist, "index.md"), hostedLinks(page.markdown));
          continue;
        }
        const directory = resolve(dist, page.route.slice(1));
        mkdirSync(directory, { recursive: true });
        writeFileSync(resolve(directory, "index.html"), html);
        writeFileSync(resolve(directory, "index.md"), hostedLinks(page.markdown));
      }
      const repo = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
      for (const file of ["llms.txt", "llms-full.txt"]) {
        const content = readFileSync(resolve(repo, "packages/web/dist", file), "utf8");
        writeFileSync(resolve(dist, file), hostedLinks(content));
      }
      copyFileSync(resolve(repo, "packages/web/dist/components.json"), resolve(dist, "components.json"));
      copyFileSync(resolve(repo, "packages/tokens/dist/tokens.json"), resolve(dist, "tokens.json"));
      const inventory = readFileSync(resolve(repo, "docs/INVENTORY.md"), "utf8");
      copyFileSync(resolve(repo, "docs/INVENTORY.md"), resolve(dist, "INVENTORY.md"));
      const escaped = inventory.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
      const inventoryDir = resolve(dist, "inventory");
      mkdirSync(inventoryDir, { recursive: true });
      writeFileSync(resolve(inventoryDir, "index.md"), inventory);
      writeFileSync(
        resolve(inventoryDir, "index.html"),
        shell.replace('<div id="root"></div>', `<main id="prerender"><pre>${escaped}</pre></main>\n    <div id="root"></div>`),
      );
    },
  };
}

const catalogPath = new URL("../../packages/web/dist/components.json", import.meta.url);
const catalog = JSON.parse(readFileSync(catalogPath, "utf8")) as {
  version: string;
  components: { slug: string; name: string; category: string; when: string }[];
};
const components = catalog.components.map(({ slug, name, category, when: usage }) => {
  if (!Object.hasOwn(studies, slug)) throw new Error("Missing live study for " + slug);
  return { slug, name, category, when: usage };
});

export default defineConfig({
  define: { __DIRECTORY__: JSON.stringify({ version: catalog.version, components }) },
  base: "/ui/",
  plugins: [react(), tailwindcss(), prerenderDocs()],
});
