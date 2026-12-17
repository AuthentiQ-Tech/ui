import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "../lib/cn";
import { Ripple } from "./ripple";

/**
 * M3 Expressive FAB.
 * Sizes from FabSmallTokens, FabBaselineTokens, FabMediumTokens, and FabLargeTokens.
 * Color and elevation from FabPrimaryTokens, FabPrimaryContainerTokens, and FabSecondaryContainerTokens.
 */
export const fabVariants = cva(
  [
    "state-layer focus-ring relative inline-flex shrink-0 cursor-pointer items-center justify-center",
    "shadow-level3 hover:shadow-level4 active:shadow-level3",
    "transition-[box-shadow,background-color,color] motion-fast-spatial",
    "data-disabled:pointer-events-none data-disabled:cursor-default data-disabled:bg-on-surface/12 data-disabled:text-on-surface/38 data-disabled:shadow-none",
  ],
  {
    variants: {
      variant: {
        primary: "bg-primary text-on-primary",
        "primary-container": "bg-primary-container text-on-primary-container",
        "secondary-container": "bg-secondary-container text-on-secondary-container",
      },
      size: {
        sm: "size-10 rounded-medium [&_svg]:size-6",
        md: "size-14 rounded-large [&_svg]:size-6",
        lg: "size-20 rounded-large-increased [&_svg]:size-7",
        xl: "size-24 rounded-extra-large [&_svg]:size-9",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type FabVariantProps = VariantProps<typeof fabVariants>;

export interface FabProps extends Omit<ComponentPropsWithRef<"button">, "children" | "aria-label"> {
  /** Accessible name. A FAB has no visible text. */
  "aria-label": string;
  /** The action icon. */
  icon: ReactNode;
  /** Container color. */
  variant?: NonNullable<FabVariantProps["variant"]>;
  /** 40, 56, 80, and 96. */
  size?: NonNullable<FabVariantProps["size"]>;
}

export function Fab({ icon, variant, size, disabled = false, className, ...rest }: FabProps) {
  return (
    <button
      type="button"
      {...rest}
      disabled={disabled}
      data-disabled={disabled ? "" : undefined}
      className={cn(fabVariants({ variant, size }), className)}
    >
      <Ripple disabled={disabled} />
      {icon}
    </button>
  );
}
