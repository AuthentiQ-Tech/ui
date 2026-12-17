import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";

interface SitePage {
  route: string;
  markdown: string;
  html: string;
}

function prerenderDocs(): Plugin {
  return {
    name: "prerender-docs",
    apply: "build",
    closeBundle() {
      const dist = resolve("dist");
      const shell = readFileSync(resolve(dist, "index.html"), "utf8");
      writeFileSync(resolve(dist, "404.html"), shell);
      const sitePath = resolve(dirname(fileURLToPath(import.meta.url)), "../../packages/web/dist/docs/site.json");
      const pages = JSON.parse(readFileSync(sitePath, "utf8")) as SitePage[];
      for (const page of pages) {
        const article = `<main id="prerender"><p><a href="index.md">Markdown</a></p>\n${page.html}\n</main>`;
        if (!shell.includes('<div id="root"></div>')) throw new Error("docs shell is missing #root");
        const html = shell.replace('<div id="root"></div>', `${article}\n    <div id="root"></div>`);
        if (page.route === "/") {
          writeFileSync(resolve(dist, "index.html"), html);
          writeFileSync(resolve(dist, "index.md"), page.markdown);
          continue;
        }
        const directory = resolve(dist, page.route.slice(1));
        mkdirSync(directory, { recursive: true });
        writeFileSync(resolve(directory, "index.html"), html);
        writeFileSync(resolve(directory, "index.md"), page.markdown);
      }
    },
  };
}

export default defineConfig({
  base: "/ui/",
  plugins: [react(), tailwindcss(), prerenderDocs()],
});
