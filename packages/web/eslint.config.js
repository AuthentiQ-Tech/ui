import plugin from "@authentiq-tech/eslint-plugin";
import tseslint from "typescript-eslint";

export default tseslint.config({
  files: ["src/**/*.{ts,tsx}"],
  languageOptions: {
    parser: tseslint.parser,
    parserOptions: { ecmaFeatures: { jsx: true } },
  },
  plugins: { "@authentiq-tech": plugin },
  rules: {
    "@authentiq-tech/no-foreign-ui": ["error", { allow: ["@radix-ui/react-dropdown-menu", "@radix-ui/react-popover", "@radix-ui/react-scroll-area", "@radix-ui/react-separator", "@radix-ui/react-slot", "@radix-ui/react-tooltip"] }],
    "@authentiq-tech/no-inline-svg": "error",
    "@authentiq-tech/no-raw-design-values": "error",
  },
});
