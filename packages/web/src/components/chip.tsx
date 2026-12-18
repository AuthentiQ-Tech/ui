import { CheckIcon, CloseIcon } from "@authentiq-tech/icons";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "../lib/cn";
import { Ripple } from "./ripple";

export const chipVariants = cva(
  "aq-chip state-layer focus-ring inline-flex max-w-full cursor-pointer items-center justify-center gap-2 rounded-small border px-3 text-label-large disabled:cursor-default [&_svg]:size-4.5",
  {
    variants: {
      variant: {
        assist: "text-on-surface",
        filter: "text-on-surface-variant data-selected:border-transparent data-selected:bg-secondary-container data-selected:text-on-secondary-container",
        input: "border-transparent bg-secondary-container text-on-secondary-container",
        suggestion: "text-on-surface-variant",
      },
      elevated: { true: "aq-chip-raised border-transparent bg-surface-container-low", false: "" },
      size: { default: "", touch: "aq-chip-touch" },
    },
    compoundVariants: [{ variant: ["assist", "filter", "suggestion"], elevated: false, className: "border-outline-variant" }],
    defaultVariants: { variant: "assist", elevated: false, size: "default" },
  },
);

type Variants = VariantProps<typeof chipVariants>;

interface ChipBase extends Omit<ComponentPropsWithRef<"button">, "children"> {
  /** Chip kind. */
  variant?: NonNullable<Variants["variant"]>;
  /** Action or value label. */
  children?: ReactNode;
  /** Default 32 px or touch 44 px. */
  size?: NonNullable<Variants["size"]>;
  /** Decorative leading icon. The selected filter replaces it with a check. */
  leadingIcon?: ReactNode;
}

export type ChipProps = ChipBase &
  (
    | { variant?: "assist" | "suggestion" | "filter"; selected?: boolean; onRemove?: never; elevated?: boolean }
    | { variant: "input"; selected?: never; onRemove: () => void; elevated?: never }
  );

export function Chip(props: ChipProps) {
  const { variant = "assist", className, children, disabled = false, selected, onClick,
    onKeyDown, onRemove, size = "default", leadingIcon, elevated = false, ...rest } = props;
  const filter = variant === "filter";
  const pressed = filter && selected === true;
  return (
    <button {...rest} type="button" disabled={disabled}
      aria-pressed={filter ? pressed : undefined}
      data-variant={variant} data-disabled={disabled ? "" : undefined}
      data-selected={pressed ? "" : undefined}
      data-reserved={filter && !leadingIcon ? "" : undefined}
      className={cn(chipVariants({variant, size, elevated}), className)}
      onKeyDown={event => {
        onKeyDown?.(event);
        if (onRemove && !event.defaultPrevented && (event.key === "Delete" || event.key === "Backspace")) {
          event.preventDefault();
          if (!event.repeat) event.currentTarget.click();
        }
      }}
      onClick={event => {
        onRemove?.();
        onClick?.(event);
      }}>
      <Ripple disabled={disabled}/>
      {(filter || leadingIcon) && <span aria-hidden="true" className="aq-chip-icon grid size-4.5 shrink-0 place-items-center">
        {leadingIcon && <span className="inline-flex">{leadingIcon}</span>}
        {filter && <CheckIcon className="aq-chip-check" animate={false}/>}
      </span>}
      <span className="aq-chip-label min-w-0 truncate">{children}</span>
      {variant === "input" && <CloseIcon animate={false} className="shrink-0" aria-hidden="true"/>}
    </button>
  );
}
