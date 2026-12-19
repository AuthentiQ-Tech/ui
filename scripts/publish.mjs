// pnpm pack rewrites workspace ranges. npm stages the exact tarball for maintainer approval.
import { execFileSync } from "node:child_process";
import { appendFileSync, mkdtempSync, readFileSync, readdirSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const packagesDir = join(root, "packages");
const outDir = mkdtempSync(join(tmpdir(), "authentiq-publish-"));

function run(cmd, args, cwd = root) {
  return execFileSync(cmd, args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] }).trim();
}

function isPublished(name, version) {
  try {
    const versions = run("npm", ["view", name, "versions", "--json", "--prefer-online"]);
    return JSON.parse(versions).includes(version);
  } catch (error) {
    // Only a missing package can be treated as a first publication.
    if (error.stdout && /"code"\s*:\s*"E404"/.test(error.stdout)) return false;
    throw error;
  }
}

let staged = 0;
// Publish dependencies before consumers, starting with the new icon package.
const order = ["icons", "tokens", "eslint-plugin", "web", "ui"];
for (const dir of readdirSync(packagesDir).sort((a, b) => order.indexOf(a) - order.indexOf(b))) {
  const pkgPath = join(packagesDir, dir, "package.json");
  if (!existsSync(pkgPath)) continue;
  const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
  if (pkg.private) continue;

  if (isPublished(pkg.name, pkg.version)) {
    console.log(`skip ${pkg.name}@${pkg.version} (already on npm)`);
    continue;
  }

  const tarball = run("pnpm", ["pack", "--pack-destination", outDir], join(packagesDir, dir))
    .split("\n")
    .at(-1);
  if (!tarball) throw new Error(`pnpm pack produced no tarball for ${pkg.name}`);

  const files = run("tar", ["-tzf", tarball]).split("\n");
  const extra = files.filter(file => /\.(map|tgz|tsbuildinfo)$|\/(src|test|fixtures|screenshots)\/|dist\/docs\/site.json|package\/docs\/components\//.test(file));
  if (extra.length) throw new Error("Unexpected release files: " + extra.join(", "));
  const packed = JSON.parse(run("tar", ["-xOzf", tarball, "package/package.json"]));
  if (packed.name !== pkg.name || packed.version !== pkg.version || JSON.stringify(packed.dependencies ?? {}).includes("workspace:")) {
    throw new Error("Invalid packed manifest for " + pkg.name);
  }

  const provenance = process.env.GITHUB_ACTIONS === "true" ? ["--provenance"] : [];
  execFileSync("npm", ["stage", "publish", tarball, "--access", "public", ...provenance],
    { cwd: root, stdio: "inherit" });
  staged += 1;
}

console.log(`Staged ${staged} package(s). Only approved versions are available to consumers.`);
if (staged && process.env.GITHUB_STEP_SUMMARY) {
  appendFileSync(process.env.GITHUB_STEP_SUMMARY,
    `Approve the ${staged} staged version(s) in npm account settings, then verify the public versions before tagging.\n`);
}
