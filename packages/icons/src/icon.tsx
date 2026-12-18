import type { CSSProperties, ReactNode, SVGProps } from "react";

export type IconAnimation = "action" | "draw" | "pop" | "loop" | "morph" | "enter" | "exit";

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  /** An M3 color role. Maps to var(--md-sys-color-*). Raw colors are ignored. */
  tone1?: string | undefined;
  /** An M3 color role. Ignored when data-contrast is high, because tone-2 collapses to tone-1. */
  tone2?: string | undefined;
  /** Use action for the authored gesture. false skips automatic playback. Hover is independent. */
  animate?: IconAnimation | false | undefined;
  hover?: "self" | "parent" | "grandparent" | false | undefined;
  children?: ReactNode;
}

const roleName = /^[a-z][a-z0-9-]*$/;

function roleVar(role: string | undefined): string | undefined {
  if (!role || !roleName.test(role)) return undefined;
  return `var(--md-sys-color-${role})`;
}

export function Icon({ tone1, tone2, hover, animate, className, children, style, ...rest }: IconProps) {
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
      viewBox="0 0 24 24"
      fill="none"
      {...rest}
      className={["aq-icon", className].filter((value) => value).join(" ")}
      data-hover={hover || undefined}
      data-animate={animate ? animate : undefined}
      style={toneStyle}
      aria-hidden={labelled ? undefined : true}
    >
      {children}
    </svg>
  );
}

export function AnimatedIcon({ kind, ...props }: IconProps & { kind: IconAnimation }) {
  return <Icon {...props} animate={kind} />;
}
