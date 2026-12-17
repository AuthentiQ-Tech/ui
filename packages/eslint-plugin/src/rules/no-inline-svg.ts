import type { Rule } from "eslint";

export const noInlineSvg: Rule.RuleModule = {
  meta: {
    type: "problem",
    docs: {
      description: "Product icons come from @authentiq-tech/icons, not inline SVG.",
    },
    schema: [],
    messages: {
      inline: "Inline <svg> is not allowed. Use @authentiq-tech/icons. A chart file may disable this rule.",
    },
  },
  create(context): Rule.RuleListener {
    const listener = {
      JSXOpeningElement(node: Rule.Node) {
        const opening = node as Rule.Node & { name?: { type?: string; name?: string } };
        if (opening.name?.type === "JSXIdentifier" && opening.name.name === "svg") context.report({ node, messageId: "inline" });
      },
    };
    return listener as Rule.RuleListener;
  },
};
