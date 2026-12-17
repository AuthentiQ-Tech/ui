import { CheckIcon, CloseIcon } from "@authentiq-tech/icons";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "../lib/cn";

/**
 * M3 chips. Assist, filter, input, and suggestion token files: 32dp height,
 * corner small, label-large, 18dp icons.
 */

export const chipVariants = cva(
  "focus-ring inline-flex h-8 items-center gap-2 rounded-small px-3 text-label-large disabled:pointer-events-none disabled:text-on-surface/38 [&_svg]:size-4.5",
  {
    variants: {
      variant: {
        assist: "border border-outline-variant bg-transparent text-on-surface",
        filter: "border border-outline-variant bg-transparent text-on-surface-variant data-selected:border-transparent data-selected:bg-secondary-container data-selected:text-on-secondary-container",
        input: "bg-secondary-container text-on-secondary-container",
        suggestion: "border border-outline-variant bg-transparent text-on-surface-variant",
      },
    },
    defaultVariants: { variant: "assist" },
  },
);

type ChipVariantProps = VariantProps<typeof chipVariants>;

interface ChipBase extends Omit<ComponentPropsWithRef<"button">, "children"> {
  /** Chip kind. */
  variant?: NonNullable<ChipVariantProps["variant"]>;
  /** Label. */
  children?: ReactNode;
}

export type ChipProps = ChipBase &
  (
    | { variant?: "assist" | "suggestion" | "filter"; selected?: boolean; onRemove?: never }
    | { variant: "input"; selected?: never; onRemove: () => void }
  );

export function Chip(props: ChipProps) {
  if (props.variant === "input") {
    const { className, children, disabled, onRemove, onClick, variant, ...rest } = props;
    return (
      <button
        {...rest}
        type="button"
        disabled={disabled}
        className={cn(chipVariants({ variant }), className)}
        onClick={(event) => {
          onRemove();
          onClick?.(event);
        }}
      >
        {children}
        <CloseIcon className="size-4.5" aria-hidden="true" />
      </button>
    );
  }

  const { variant = "assist", className, children, disabled, selected, onClick, ...rest } = props;
  const pressed = variant === "filter" && selected === true;
  return (
    <button
      {...rest}
      type="button"
      disabled={disabled}
      aria-pressed={variant === "filter" ? pressed : undefined}
      data-selected={pressed ? "" : undefined}
      className={cn(chipVariants({ variant }), disabled && "border-on-surface/12", className)}
      onClick={onClick}
    >
      {pressed ? <CheckIcon animate={false} /> : null}
      {children}
    </button>
  );
}
