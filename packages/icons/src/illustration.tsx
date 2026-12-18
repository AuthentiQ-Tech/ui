import type { CSSProperties, ReactNode, SVGProps } from "react";

export interface IllustrationProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  /** An M3 color role for the primary stroke. */
  tone1?: string | undefined;
  /** An M3 color role for the secondary fill. Ignored in high contrast. */
  tone2?: string | undefined;
  /** Use action for the part gesture, enter to assemble, exit to hide, or false for a still start. */
  animate?: "action" | "enter" | "exit" | false | undefined;
  /** Opt-in idle motion for illustrations that declare an idle part. */
  idle?: boolean | undefined;
  hover?: "self" | "parent" | "grandparent" | false | undefined;
  children?: ReactNode;
}

const roleName = /^[a-z][a-z0-9-]*$/;

function roleVar(role: string | undefined): string | undefined {
  if (!role || !roleName.test(role)) return undefined;
  return `var(--md-sys-color-${role})`;
}

export function Illustration({ tone1, tone2, hover, animate = "enter", idle = false, className, children, style, ...rest }: IllustrationProps) {
  const tone1Var = roleVar(tone1);
  const tone2Var = roleVar(tone2);
  const toneStyle = {
    ...style,
    ...(tone1Var ? { "--aq-icon-tone-1-prop": tone1Var } : {}),
    ...(tone2Var ? { "--aq-icon-tone-2-prop": tone2Var } : {}),
  } as CSSProperties;
  const labelled = rest["aria-label"] !== undefined || rest["aria-labelledby"] !== undefined;
  return (
    <svg
      viewBox="0 0 320 240"
      fill="none"
      {...rest}
      className={["aq-illustration", className].filter((value) => value).join(" ")}
      data-hover={hover || undefined}
      data-animate={animate ? animate : undefined}
      data-idle={idle ? "" : undefined}
      style={toneStyle}
      aria-hidden={labelled ? undefined : true}
    >
      {children}
    </svg>
  );
}
