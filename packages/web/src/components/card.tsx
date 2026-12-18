import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithRef } from "react";
import { cn } from "../lib/cn";
import { Ripple } from "./ripple";

export const cardVariants = cva("aq-card relative rounded-medium text-on-surface", {
  variants: {
    variant: {
      filled: "bg-surface-container-highest",
      elevated: "aq-card-elevated bg-surface-container-low",
      outlined: "bg-surface outline-solid outline-1 -outline-offset-1 outline-outline-variant",
      paper: "aq-paper",
    },
    size: { sm: "p-3", default: "p-4" },
  },
  defaultVariants: { variant: "filled", size: "default" },
});

type CardVariantProps = VariantProps<typeof cardVariants>;

export interface CardProps extends ComponentPropsWithRef<"div"> {
  /** Opaque Material surface or translucent paper for floating content. */
  variant?: NonNullable<CardVariantProps["variant"]>;
  /** Inner padding, 12 or 16 px. */
  size?: NonNullable<CardVariantProps["size"]>;
  /** Make the entire subtree inert, including nested controls. */
  disabled?: boolean;
  /** Optional single action. Keep the content free of other controls in this mode. */
  action?: { label: string; onPress: () => void; selected?: boolean };
}

export function Card({ variant = "filled", size = "default", disabled = false, action,
  className, children, inert, ...rest }: CardProps) {
  return (
    <div {...rest} data-slot="card" data-size={size} data-variant={variant}
      data-disabled={disabled ? "" : undefined} inert={disabled || inert}
      data-selected={action?.selected ? "" : undefined}
      className={cn(cardVariants({ variant, size }), disabled && "pointer-events-none", className)}>
      {children}
      {action && <button type="button" aria-label={action.label} aria-pressed={action.selected}
        onClick={action.onPress} disabled={disabled}
        className="aq-card-target state-layer focus-ring absolute! inset-0 z-10 cursor-pointer rounded-[inherit]">
        <Ripple disabled={disabled}/>
      </button>}
    </div>
  );
}
