import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "../lib/cn";

/**
 * Custom status lamp. Built from the success, warning, error, and primary roles.
 * There is no M3 status-indicator token file.
 */

const statusIndicatorVariants = cva("inline-flex w-fit items-center gap-2 text-label-large", {
  variants: {
    status: {
      neutral: "text-on-surface-variant",
      info: "text-primary",
      success: "text-success",
      warning: "text-warning",
      error: "text-error",
    },
  },
  defaultVariants: { status: "neutral" },
});

type StatusVariantProps = VariantProps<typeof statusIndicatorVariants>;

interface StatusOwnProps {
  /** Color of the lamp. */
  status?: NonNullable<StatusVariantProps["status"]>;
}

type StatusSpanProps = Omit<ComponentPropsWithRef<"span">, "children">;

export type StatusIndicatorProps = StatusOwnProps &
  StatusSpanProps &
  ({ children: ReactNode } | { children?: undefined; "aria-label": string });

export function StatusIndicator({ status, className, children, ...rest }: StatusIndicatorProps) {
  return (
    <span {...rest} className={cn(statusIndicatorVariants({ status }), className)}>
      <span aria-hidden="true" className="size-2.5 rounded-full bg-current" />
      {children}
    </span>
  );
}
