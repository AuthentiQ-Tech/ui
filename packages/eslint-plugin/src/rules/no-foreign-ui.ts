import type { Rule } from "eslint";

const FOREIGN_PACKAGES: ReadonlyArray<{ pattern: RegExp; label: string; kind: "ui" | "icon" }> = [
  { pattern: /^@radix-ui\//, label: "Radix primitives", kind: "ui" },
  { pattern: /^radix-ui$/, label: "Radix primitives", kind: "ui" },
  { pattern: /^@base-ui-components\//, label: "Base UI", kind: "ui" },
  { pattern: /^@mui\/icons-material(\/|$)/, label: "Material Icons", kind: "icon" },
  { pattern: /^@mui\//, label: "MUI", kind: "ui" },
  { pattern: /^@heroui\//, label: "HeroUI", kind: "ui" },
  { pattern: /^@nextui-org\//, label: "NextUI", kind: "ui" },
  { pattern: /^@chakra-ui\//, label: "Chakra UI", kind: "ui" },
  { pattern: /^@mantine\//, label: "Mantine", kind: "ui" },
  { pattern: /^antd(\/|$)/, label: "Ant Design", kind: "ui" },
  { pattern: /^@headlessui\//, label: "Headless UI", kind: "ui" },
  { pattern: /^daisyui(\/|$)/, label: "daisyUI", kind: "ui" },
  { pattern: /^@material\/web(\/|$)/, label: "Material Web", kind: "ui" },
  { pattern: /(^|\/)components\/ui(\/|$)/, label: "shadcn/ui components", kind: "ui" },
  { pattern: /^lucide-react$/, label: "Lucide", kind: "icon" },
  { pattern: /^@heroicons\//, label: "Heroicons", kind: "icon" },
  { pattern: /^react-icons(\/|$)/, label: "React Icons", kind: "icon" },
  { pattern: /^@material-symbols\//, label: "Material Symbols", kind: "icon" },
  { pattern: /^material-symbols(\/|$)/, label: "Material Symbols", kind: "icon" },
  { pattern: /^@phosphor-icons\//, label: "Phosphor", kind: "icon" },
  { pattern: /^@tabler\/icons/, label: "Tabler", kind: "icon" },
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
      icon: '"{{source}}" ({{label}}) is not allowed. Use @authentiq-tech/icons.',
    },
  },
  create(context) {
    const options = (context.options[0] ?? {}) as Options;
    const allow = new Set(options.allow ?? []);

    function checkSource(node: Rule.Node, source: unknown) {
      if (typeof source !== "string" || allow.has(source)) return;
      const match = FOREIGN_PACKAGES.find(({ pattern }) => pattern.test(source));
      if (match) context.report({ node, messageId: match.kind === "icon" ? "icon" : "foreign", data: { source, label: match.label } });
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
