import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "../lib/cn";

const indicator = cva("aq-status inline-flex w-fit max-w-full items-center rounded-full", {
  variants: {
    status: {
      neutral: "text-on-surface-variant",
      info: "text-primary",
      success: "text-success",
      warning: "text-warning",
      error: "text-error",
    },
    size: {
      sm: "gap-1.5 text-label-medium",
      md: "gap-2 text-label-large",
      lg: "gap-2.5 text-title-medium",
    },
    variant: {
      plain: "bg-transparent",
      tonal: "px-3 py-1",
    },
  },
  compoundVariants: [
    {variant:"tonal",status:"neutral",className:"bg-surface-container-highest"},
    {variant:"tonal",status:"info",className:"bg-primary-container text-on-primary-container"},
    {variant:"tonal",status:"success",className:"bg-success-container text-on-success-container"},
    {variant:"tonal",status:"warning",className:"bg-warning-container text-on-warning-container"},
    {variant:"tonal",status:"error",className:"bg-error-container text-on-error-container"},
  ],
});

type Variants = VariantProps<typeof indicator>;

interface StatusOwnProps {
  /** Semantic state shared by the lamp and its label. */
  status?: NonNullable<Variants["status"]>;
  /** Plain text or a soft tonal surface. */
  variant?: NonNullable<Variants["variant"]>;
  /** Lamp diameter of 8, 10 or 12 px. */
  size?: NonNullable<Variants["size"]>;
  /** Disable the one-time change cue and transitions for frequent updates. */
  animate?: boolean;
}

export type StatusIndicatorProps = StatusOwnProps & Omit<ComponentPropsWithRef<"span">, "children"> &
  ({ children: ReactNode } | { children?: undefined; "aria-label": string });

export function StatusIndicator({ status = "neutral", variant = "plain", size = "md", animate = true,
  className, children, ...rest }: StatusIndicatorProps) {
  const lampOnly = children == null;
  return (
    <span {...rest} role={rest.role ?? (lampOnly ? "img" : undefined)}
      data-status={status} data-size={size} data-still={animate ? undefined : ""}
      className={cn(indicator({status, variant, size}), lampOnly && variant === "tonal" && "p-2", className)}>
      <span aria-hidden="true" className={cn("aq-status-lamp relative shrink-0 rounded-full bg-current",
        size === "sm" ? "size-2" : size === "md" ? "size-2.5" : "size-3")}>
        {animate && <span key={status} className="aq-status-change absolute inset-0 rounded-full bg-current"/>}
      </span>
      {children}
    </span>
  );
}
