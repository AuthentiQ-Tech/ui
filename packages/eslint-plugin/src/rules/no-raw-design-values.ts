import type { Rule } from "eslint";
import type { Node as EsNode } from "estree";
import { findViolations, type Violation } from "../classes";

const DEFAULT_CALLEES = ["cn", "clsx", "cx", "cva", "twMerge", "twJoin", "tv"];

const messages: Record<Violation["kind"], string> = {
  arbitrary: '"{{token}}" uses an arbitrary value. Use a design token utility; if none fits, add the token to @authentiq-tech/tokens.',
  palette: '"{{token}}" is a raw palette color. Use an M3 color role (e.g. bg-primary, text-on-surface, bg-surface-container-low).',
  "text-size": '"{{token}}" is a default text size. Use an M3 type role (text-body-medium, text-title-large, text-label-large, ...).',
  radius: '"{{token}}" is a default radius. Use an M3 shape (rounded-small, rounded-medium, rounded-extra-large, rounded-full).',
  shadow: '"{{token}}" is a default shadow. Prefer tonal surfaces; if it must float use shadow-level1..level5.',
  "dark-override": '"{{token}}" overrides a color for dark mode. M3 roles already adapt; pick the right role instead.',
};

interface Options {
  callees?: string[];
}

type JsxAttributeNode = {
  type: "JSXAttribute";
  name: { type: string; name: unknown };
  value: { type: string; value?: unknown; expression?: EsNode } | null;
};

export const noRawDesignValues: Rule.RuleModule = {
  meta: {
    type: "problem",
    docs: { description: "Class names must use @authentiq-tech design tokens, not raw Tailwind values." },
    schema: [
      {
        type: "object",
        properties: { callees: { type: "array", items: { type: "string" } } },
        additionalProperties: false,
      },
    ],
    messages,
  },
  create(context) {
    const options = (context.options[0] ?? {}) as Options;
    const callees = new Set(options.callees ?? DEFAULT_CALLEES);

    function checkString(node: EsNode, value: string) {
      for (const violation of findViolations(value)) {
        context.report({ node: node as Rule.Node, messageId: violation.kind, data: { token: violation.token } });
      }
    }

    /** Walks expressions that can contain class strings: literals, templates, arrays, objects, conditionals. */
    function visit(node: EsNode | null | undefined): void {
      if (!node) return;
      switch (node.type) {
        case "Literal":
          if (typeof node.value === "string") checkString(node, node.value);
          return;
        case "TemplateLiteral":
          for (const quasi of node.quasis) checkString(node, quasi.value.cooked ?? quasi.value.raw);
          for (const expression of node.expressions) visit(expression);
          return;
        case "ArrayExpression":
          for (const element of node.elements) if (element && element.type !== "SpreadElement") visit(element);
          return;
        case "ObjectExpression":
          for (const property of node.properties) {
            if (property.type !== "Property") continue;
            if (property.key.type === "Literal" && typeof property.key.value === "string") checkString(property.key, property.key.value);
            visit(property.value as EsNode);
          }
          return;
        case "ConditionalExpression":
          visit(node.consequent);
          visit(node.alternate);
          return;
        case "LogicalExpression":
          visit(node.right);
          return;
        case "CallExpression":
          if (node.callee.type === "Identifier" && callees.has(node.callee.name)) {
            for (const argument of node.arguments) if (argument.type !== "SpreadElement") visit(argument);
          }
          return;
        default:
          return;
      }
    }

    return {
      JSXAttribute(node: unknown) {
        const attribute = node as JsxAttributeNode;
        if (attribute.name.type !== "JSXIdentifier") return;
        if (attribute.name.name !== "className" && attribute.name.name !== "class") return;
        const value = attribute.value;
        if (!value) return;
        if (value.type === "Literal" && typeof value.value === "string") checkString(value as unknown as EsNode, value.value);
        else if (value.type === "JSXExpressionContainer") visit(value.expression);
      },
      CallExpression(node) {
        const parent = (node as Rule.Node).parent as { type: string } | undefined;
        // Calls inside className are handled by the JSXAttribute visitor.
        if (parent?.type === "JSXExpressionContainer") return;
        if (node.callee.type === "Identifier" && callees.has(node.callee.name)) {
          for (const argument of node.arguments) if (argument.type !== "SpreadElement") visit(argument);
        }
      },
    } as Rule.RuleListener;
  },
};
