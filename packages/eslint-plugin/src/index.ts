import { version } from "../package.json";
import type { ESLint, Linter } from "eslint";
import { noForeignUi } from "./rules/no-foreign-ui";
import { noInlineSvg } from "./rules/no-inline-svg";
import { noRawDesignValues } from "./rules/no-raw-design-values";

const plugin: ESLint.Plugin & { configs: { recommended: Linter.Config } } = {
  meta: { name: "@authentiq-tech/eslint-plugin", version },
  rules: {
    "no-foreign-ui": noForeignUi,
    "no-inline-svg": noInlineSvg,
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
    "@authentiq-tech/no-inline-svg": "error",
    "@authentiq-tech/no-raw-design-values": "error",
  },
};

export default plugin;
export { findViolations, splitClass, type Violation } from "./classes";
