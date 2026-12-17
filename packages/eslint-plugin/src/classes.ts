/** Splits a class token into variants and the utility, respecting brackets. */
export function splitClass(token: string): { variants: string[]; utility: string } {
  const parts: string[] = [];
  let depth = 0;
  let current = "";
  for (const char of token) {
    if (char === "[" || char === "(") depth += 1;
    if (char === "]" || char === ")") depth = Math.max(0, depth - 1);
    if (char === ":" && depth === 0) {
      parts.push(current);
      current = "";
      continue;
    }
    current += char;
  }
  parts.push(current);
  const utility = parts.pop() ?? "";
  return { variants: parts, utility: utility.replace(/^!|!$/g, "").replace(/^-/, "") };
}

const PALETTE =
  "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|black|white";
const COLOR_PREFIX =
  "bg|text|border|border-[trblxyse]|ring|ring-offset|outline|fill|stroke|from|via|to|decoration|divide|placeholder|caret|accent|shadow|inset-shadow|drop-shadow";

const PALETTE_COLOR = new RegExp(`^(?:${COLOR_PREFIX})-(?:${PALETTE})(?:-\\d{2,3})?(?:/\\d+)?$`);
const DEFAULT_TEXT_SIZE = /^text-(?:xs|sm|base|lg|xl|[2-9]xl)(?:\/.+)?$/;
const DEFAULT_RADIUS = /^rounded(?:-[trblse]{1,2})?(?:-(?:xs|sm|md|lg|xl|2xl|3xl|4xl))?$/;
const DEFAULT_SHADOW = /^(?:shadow|inset-shadow|drop-shadow)(?:-(?:2xs|xs|sm|md|lg|xl|2xl))?$/;
const COLOR_UTILITY = new RegExp(`^(?:${COLOR_PREFIX})-`);

/** Rare layout utilities that have no token: inherited radius, and transition property lists. */
function isLayoutMechanic(utility: string): boolean {
  return utility === "rounded-[inherit]" || /^transition-\[[a-z,-]+\]$/.test(utility);
}

export type Violation =
  | { kind: "arbitrary"; token: string }
  | { kind: "palette"; token: string }
  | { kind: "text-size"; token: string }
  | { kind: "radius"; token: string }
  | { kind: "shadow"; token: string }
  | { kind: "dark-override"; token: string };

export function findViolations(classString: string): Violation[] {
  const violations: Violation[] = [];
  for (const token of classString.split(/\s+/).filter(Boolean)) {
    const { variants, utility } = splitClass(token);
    if (/\[|\(/.test(utility) && !isLayoutMechanic(utility)) violations.push({ kind: "arbitrary", token });
    else if (PALETTE_COLOR.test(utility)) violations.push({ kind: "palette", token });
    else if (DEFAULT_TEXT_SIZE.test(utility)) violations.push({ kind: "text-size", token });
    else if (DEFAULT_RADIUS.test(utility)) violations.push({ kind: "radius", token });
    else if (DEFAULT_SHADOW.test(utility)) violations.push({ kind: "shadow", token });
    else if (variants.includes("dark") && COLOR_UTILITY.test(utility)) violations.push({ kind: "dark-override", token });
  }
  return violations;
}
