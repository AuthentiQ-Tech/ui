// Publishes every public workspace package whose current version is not yet on npm.
// Packs with pnpm (rewrites workspace: ranges) and publishes the tarball with npm,
// so npm's OIDC trusted publishing and provenance apply. No npm token is stored anywhere.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const packagesDir = join(root, "packages");
const outDir = mkdtempSync(join(tmpdir(), "authentiq-publish-"));

function run(cmd, args, cwd = root) {
  return execFileSync(cmd, args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] }).trim();
}

function isPublished(name, version) {
  try {
    run("npm", ["view", `${name}@${version}`, "version"]);
    return true;
  } catch {
    return false;
  }
}

let published = 0;
for (const dir of readdirSync(packagesDir)) {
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

  // Provenance needs the CI OIDC token; the very first (manual) publish runs without it.
  const provenance = process.env.GITHUB_ACTIONS === "true" ? ["--provenance"] : [];
  // Inherit stdio so a manual publish can answer npm's 2FA / web-login prompt.
  execFileSync("npm", ["publish", tarball, "--access", "public", ...provenance], { cwd: root, stdio: "inherit" });
  const tag = `${pkg.name}@${pkg.version}`;
  run("git", ["tag", tag]);
  console.log(`New tag: ${tag}`);
  published += 1;
}

console.log(`published ${published} package(s)`);
