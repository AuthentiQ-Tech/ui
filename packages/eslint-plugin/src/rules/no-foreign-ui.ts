import type { Rule } from "eslint";

const FOREIGN_PACKAGES: ReadonlyArray<{ pattern: RegExp; label: string }> = [
  { pattern: /^@radix-ui\//, label: "Radix primitives" },
  { pattern: /^radix-ui$/, label: "Radix primitives" },
  { pattern: /^@base-ui-components\//, label: "Base UI" },
  { pattern: /^@mui\//, label: "MUI" },
  { pattern: /^@heroui\//, label: "HeroUI" },
  { pattern: /^@nextui-org\//, label: "NextUI" },
  { pattern: /^@chakra-ui\//, label: "Chakra UI" },
  { pattern: /^@mantine\//, label: "Mantine" },
  { pattern: /^antd(\/|$)/, label: "Ant Design" },
  { pattern: /^@headlessui\//, label: "Headless UI" },
  { pattern: /^daisyui(\/|$)/, label: "daisyUI" },
  { pattern: /^@material\/web(\/|$)/, label: "Material Web" },
  { pattern: /(^|\/)components\/ui(\/|$)/, label: "shadcn/ui components" },
];

interface Options {
  allow?: string[];
}

export const noForeignUi: Rule.RuleModule = {
  meta: {
    type: "problem",
    docs: {
      description: "Product UI must come from @authentiq-tech/web, not other component kits or copied shadcn components.",
    },
    schema: [
      {
        type: "object",
        properties: { allow: { type: "array", items: { type: "string" } } },
        additionalProperties: false,
      },
    ],
    messages: {
      foreign:
        '"{{source}}" ({{label}}) is not allowed. Use @authentiq-tech/web. If the component is missing, load the m3-create-component skill and add it to the library.',
    },
  },
  create(context) {
    const options = (context.options[0] ?? {}) as Options;
    const allow = new Set(options.allow ?? []);

    function checkSource(node: Rule.Node, source: unknown) {
      if (typeof source !== "string" || allow.has(source)) return;
      const match = FOREIGN_PACKAGES.find(({ pattern }) => pattern.test(source));
      if (match) context.report({ node, messageId: "foreign", data: { source, label: match.label } });
    }

    return {
      ImportDeclaration(node) {
        checkSource(node as Rule.Node, node.source.value);
      },
      ExportNamedDeclaration(node) {
        if (node.source) checkSource(node as Rule.Node, node.source.value);
      },
      ExportAllDeclaration(node) {
        checkSource(node as Rule.Node, node.source.value);
      },
      ImportExpression(node) {
        if (node.source.type === "Literal") checkSource(node as Rule.Node, node.source.value);
      },
    };
  },
};
