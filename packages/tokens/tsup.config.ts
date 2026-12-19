import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts", "src/meta.ts"],
  format: ["esm"],
  dts: true,
  clean: true,
  sourcemap: false,
  target: "es2022",
  // Bundled on purpose: material-color-utilities 0.4.0 ships extensionless ESM imports
  // that Node cannot resolve. Bundling keeps runtime theming working in SSR and Node.
  noExternal: ["@material/material-color-utilities"],
});
