/** Machine-readable token names and the Tailwind utilities they produce. */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { elevationNames } from "../src/elevation";
import { motionTokens } from "../src/motion";
import { allColorRoles } from "../src/roles";
import { shapeNames } from "../src/shape";
import { typeUtilityNames } from "../src/typography";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const tokens = [
  { name: "paper", kind: "surface", utilities: ["aq-paper"] },
  ...allColorRoles.map((name) => ({
    name,
    kind: "color",
    utilities: [`bg-${name}`, `text-${name}`, `border-${name}`],
  })),
  ...typeUtilityNames.map((name) => ({
    name,
    kind: "type",
    utilities: [`text-${name}`],
  })),
  ...shapeNames.map((name) => ({
    name,
    kind: "shape",
    utilities: [`rounded-${name}`],
  })),
  ...elevationNames.map((name) => ({
    name,
    kind: "elevation",
    utilities: [`shadow-${name}`],
  })),
  ...motionTokens.map((name) => ({
    name,
    kind: "motion",
    utilities: [`motion-${name}`],
  })),
];

mkdirSync(join(root, "dist"), { recursive: true });
writeFileSync(join(root, "dist/tokens.json"), `${JSON.stringify({ tokens }, null, 2)}\n`);
console.log(`tokens: wrote dist/tokens.json (${tokens.length} tokens)`);
