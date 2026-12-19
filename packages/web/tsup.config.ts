import { defineConfig } from "tsup";

const shared = {
  format: ["esm" as const],
  dts: true,
  sourcemap: false,
  target: "es2022",
  external: ["react", "react-dom", "@authentiq-tech/tokens", "@authentiq-tech/icons"],
};

export default defineConfig([
  {
    ...shared,
    entry: { index: "src/index.ts" },
    clean: true,
    // Components use hooks; mark the client entry for React Server Components.
    banner: { js: '"use client";' },
  },
  {
    ...shared,
    entry: { server: "src/server.tsx" },
    clean: false,
  },
  {
    ...shared,
    entry: { audio: "src/audio/index.ts" },
    clean: false,
    banner: { js: '"use client";' },
  },
]);
