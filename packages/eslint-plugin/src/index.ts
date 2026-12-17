import type { ESLint, Linter } from "eslint";
import { noForeignUi } from "./rules/no-foreign-ui";
import { noRawDesignValues } from "./rules/no-raw-design-values";

const plugin: ESLint.Plugin & { configs: { recommended: Linter.Config } } = {
  meta: { name: "@authentiq-tech/eslint-plugin", version: "0.0.0" },
  rules: {
    "no-foreign-ui": noForeignUi,
    "no-raw-design-values": noRawDesignValues,
  },
  configs: {} as { recommended: Linter.Config },
};

plugin.configs.recommended = {
  name: "@authentiq-tech/recommended",
  files: ["**/*.{js,jsx,ts,tsx,mjs,cjs}"],
  plugins: { "@authentiq-tech": plugin },
  rules: {
    "@authentiq-tech/no-foreign-ui": "error",
    "@authentiq-tech/no-raw-design-values": "error",
  },
};

export default plugin;
export { findViolations, splitClass, type Violation } from "./classes";
