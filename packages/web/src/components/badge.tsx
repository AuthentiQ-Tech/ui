import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithRef } from "react";
import { cn } from "../lib/cn";

export const badgeVariants = cva("aq-badge relative inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full tabular-nums", {
  variants: {
    size: {
      dot: "size-1.5",
      large: "h-4 min-w-4 px-1 text-label-small",
      label: "h-5 px-2 text-label-medium",
    },
    tone: {
      error: "bg-error text-on-error",
      primary: "bg-primary text-on-primary",
      neutral: "bg-surface-container-highest text-on-surface-variant",
    },
  },
  defaultVariants: { size: "dot", tone: "error" },
});

type Variants = VariantProps<typeof badgeVariants>;

interface BadgeBase extends Omit<ComponentPropsWithRef<"span">, "children"> {
  /** Error for notifications by default. Text badges default to neutral. */
  tone?: NonNullable<Variants["tone"]>;
  /** Hide without shifting neighboring content. */
  visible?: boolean;
  /** Disable decorative motion for diagnostic values. */
  animate?: boolean;
}

export type BadgeProps = BadgeBase & (
  | {
      /** A numeric notification. Values above 999 display as 999+. */
      count?: number;
      /** A count always selects large. */
      size?: "dot" | "large";
      children?: never;
    }
  | {
      /** Short, exact text such as a CPU percentage. */
      children: string;
      count?: never;
      size?: never;
    }
);

export function Badge({ count, size, children, tone, visible = true, animate = true, className, ...rest }: BadgeProps) {
  const kind = children !== undefined ? "label" : count !== undefined ? "large" : size ?? "dot";
  const capped = count !== undefined && count > 999;
  const text = children ?? (count === undefined ? "" : capped ? "999+" : String(count));
  const name = rest["aria-label"] ?? (capped ? String(count) : undefined);
  return (
    <span {...rest} role={rest.role ?? (name ? "img" : undefined)} aria-label={name}
      aria-hidden={visible ? rest["aria-hidden"] : true}
      data-size={kind} data-still={animate ? undefined : ""} data-hidden={visible ? undefined : ""}
      data-digits={kind === "large" ? text.length : undefined}
      className={cn(
        badgeVariants({ size: kind, tone: tone ?? (kind === "label" ? "neutral" : "error") }),
        !text && tone === "neutral" && "bg-on-surface-variant",
        className,
      )}>
      {text}
      {animate && visible && count !== undefined && <span key={text} aria-hidden="true" className="aq-badge-change absolute inset-0 rounded-full bg-current"/>}
    </span>
  );
}
