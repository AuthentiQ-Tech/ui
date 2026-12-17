import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithRef } from "react";
import { cn } from "../lib/cn";

/**
 * M3 card. Filled, elevated, and outlined token files: medium corner.
 * Filled is surface-container-highest. Elevated is surface-container-low at level 1.
 * Outlined is surface with an outline-variant stroke.
 */

export const cardVariants = cva("rounded-medium p-4 text-on-surface", {
  variants: {
    variant: {
      filled: "bg-surface-container-highest hover:shadow-level1",
      elevated: "bg-surface-container-low shadow-level1 hover:shadow-level2",
      outlined: "border border-outline-variant bg-surface hover:border-on-surface hover:shadow-level1",
    },
  },
  defaultVariants: { variant: "filled" },
});

type CardVariantProps = VariantProps<typeof cardVariants>;

export interface CardProps extends ComponentPropsWithRef<"div"> {
  /** Container style. */
  variant?: NonNullable<CardVariantProps["variant"]>;
  /** Lowers the container and blocks pointer events. */
  disabled?: boolean;
}

export function Card({ variant, disabled = false, className, ...rest }: CardProps) {
  return (
    <div
      {...rest}
      data-disabled={disabled ? "" : undefined}
      className={cn(
        cardVariants({ variant }),
        disabled && "pointer-events-none shadow-none",
        disabled && variant === "elevated" && "bg-surface/38",
        disabled && (variant === "filled" || variant === undefined) && "bg-surface-variant/38",
        disabled && variant === "outlined" && "border-outline/12",
        className,
      )}
    />
  );
}
