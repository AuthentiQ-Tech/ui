import { defineConfig } from "tsup";

export default defineConfig({
  entry: { index: "src/index.ts", illustrations: "src/illustrations.ts" },
  format: ["esm"],
  dts: true,
  clean: true,
  sourcemap: false,
  target: "es2022",
  external: ["react", "react-dom"],
  banner: { js: '"use client";' },
});
