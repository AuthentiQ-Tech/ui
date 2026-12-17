import { Slot, Slottable } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "../lib/cn";
import { Ripple } from "./ripple";

/**
 * M3 Expressive common button.
 * Spec: sizes XS–XL (32/40/56/96/136dp), round or square shape, square corners morph
 * tighter while pressed, five color styles.
 */
export const buttonVariants = cva(
  [
    "state-layer focus-ring relative inline-flex shrink-0 cursor-pointer select-none items-center justify-center whitespace-nowrap",
    "transition-[border-radius,box-shadow,background-color,color] motion-fast-spatial",
    "data-disabled:pointer-events-none data-disabled:cursor-default",
  ],
  {
    variants: {
      variant: {
        filled: [
          "bg-primary text-on-primary hover:shadow-level1",
          "data-toggle:bg-surface-container data-toggle:text-on-surface-variant data-toggle:shadow-none",
          "data-selected:bg-primary data-selected:text-on-primary",
          "data-disabled:bg-on-surface/12 data-disabled:text-on-surface/38 data-disabled:shadow-none",
        ],
        tonal: [
          "bg-secondary-container text-on-secondary-container hover:shadow-level1",
          "data-selected:bg-secondary data-selected:text-on-secondary",
          "data-disabled:bg-on-surface/12 data-disabled:text-on-surface/38 data-disabled:shadow-none",
        ],
        elevated: [
          "bg-surface-container-low text-primary shadow-level1 hover:shadow-level2",
          "data-selected:bg-primary data-selected:text-on-primary",
          "data-disabled:bg-on-surface/12 data-disabled:text-on-surface/38 data-disabled:shadow-none",
        ],
        outlined: [
          "border border-outline-variant bg-transparent text-on-surface-variant",
          "data-selected:border-transparent data-selected:bg-inverse-surface data-selected:text-inverse-on-surface",
          "data-disabled:border-on-surface/12 data-disabled:text-on-surface/38",
        ],
        text: [
          "bg-transparent text-primary",
          "data-selected:bg-secondary-container data-selected:text-on-secondary-container",
          "data-disabled:text-on-surface/38",
        ],
      },
      size: {
        xs: "h-8 gap-1 px-3 text-label-large [&_svg]:size-5",
        sm: "h-10 gap-2 px-4 text-label-large [&_svg]:size-5",
        md: "h-14 gap-2 px-6 text-title-medium [&_svg]:size-6",
        lg: "h-24 gap-3 px-12 text-headline-small [&_svg]:size-8",
        xl: "h-34 gap-4 px-16 text-headline-large [&_svg]:size-10",
      },
      shape: {
        round: "rounded-full",
        square: "",
      },
    },
    compoundVariants: [
      { shape: "square", size: ["xs", "sm"], className: "rounded-medium active:rounded-small data-selected:rounded-full" },
      { shape: "square", size: "md", className: "rounded-large active:rounded-medium data-selected:rounded-full" },
      { shape: "square", size: ["lg", "xl"], className: "rounded-extra-large active:rounded-large data-selected:rounded-full" },
      { shape: "round", size: ["xs", "sm"], className: "active:rounded-small data-selected:rounded-medium" },
      { shape: "round", size: "md", className: "active:rounded-medium data-selected:rounded-large" },
      { shape: "round", size: ["lg", "xl"], className: "active:rounded-large data-selected:rounded-extra-large" },
    ],
    defaultVariants: { variant: "filled", size: "sm", shape: "round" },
  },
);

type ButtonVariantProps = VariantProps<typeof buttonVariants>;

interface ButtonOwnProps {
  /** Emphasis level. */
  variant?: NonNullable<ButtonVariantProps["variant"]>;
  /** Heights 32, 40, 56, 96, and 136. */
  size?: NonNullable<ButtonVariantProps["size"]>;
  /** Square corners morph tighter while pressed. */
  shape?: NonNullable<ButtonVariantProps["shape"]>;
  /** Icon before the label. */
  leadingIcon?: ReactNode;
  /** Icon after the label. */
  trailingIcon?: ReactNode;
  /** Sets disabled, or aria-disabled when asChild. */
  disabled?: boolean;
  /** Pass a boolean to make it a toggle button (sets aria-pressed). Leave undefined for a plain action. */
  selected?: boolean;
}

export type ButtonProps =
  | (ButtonOwnProps & Omit<ComponentPropsWithRef<"button">, keyof ButtonOwnProps> & { asChild?: false })
  | (ButtonOwnProps &
      Omit<ComponentPropsWithRef<"a">, keyof ButtonOwnProps> & {
        /** Render the single child element (e.g. a Next.js `<Link>`) with button styling. */
        asChild: true;
      });

export function Button(props: ButtonProps) {
  const { variant, size, shape, leadingIcon, trailingIcon, disabled = false, selected, className, children, asChild, ...rest } = props;
  const classes = cn(buttonVariants({ variant, size, shape }), className);
  const isToggle = selected !== undefined;

  if (asChild) {
    return (
      <Slot
        {...rest}
        className={classes}
        aria-disabled={disabled || undefined}
        aria-pressed={isToggle ? selected : undefined}
        data-toggle={isToggle ? "" : undefined}
        data-selected={selected ? "" : undefined}
        data-disabled={disabled ? "" : undefined}
        tabIndex={disabled ? -1 : (rest as ComponentPropsWithRef<"a">).tabIndex}
      >
        <Ripple disabled={disabled} />
        {leadingIcon}
        <Slottable>{children}</Slottable>
        {trailingIcon}
      </Slot>
    );
  }

  const buttonRest = rest as Omit<ComponentPropsWithRef<"button">, keyof ButtonOwnProps>;
  return (
    <button
      type="button"
      {...buttonRest}
      className={classes}
      disabled={disabled}
      aria-pressed={isToggle ? selected : undefined}
      data-toggle={isToggle ? "" : undefined}
      data-selected={selected ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
    >
      <Ripple disabled={disabled} />
      {leadingIcon}
      {children}
      {trailingIcon}
    </button>
  );
}
