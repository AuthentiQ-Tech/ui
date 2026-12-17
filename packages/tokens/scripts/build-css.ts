import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { renderTailwindThemeCss, renderTokensCss } from "../src/css";

const dist = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
mkdirSync(dist, { recursive: true });
writeFileSync(join(dist, "tokens.css"), renderTokensCss());
writeFileSync(join(dist, "theme.css"), renderTailwindThemeCss());
console.log("tokens: wrote dist/tokens.css and dist/theme.css");
