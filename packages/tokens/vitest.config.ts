import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    // material-color-utilities ships extensionless ESM imports; let Vite resolve them.
    server: { deps: { inline: ["@material/material-color-utilities"] } },
  },
});
