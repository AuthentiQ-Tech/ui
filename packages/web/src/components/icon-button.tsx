import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "../lib/cn";
import { Ripple } from "./ripple";

/**
 * M3 Expressive icon button: standard, filled, tonal, outlined; XS–XL; optional toggle.
 * Toggle buttons morph shape when selected (round ↔ square), per M3 Expressive.
 */
export const iconButtonVariants = cva(
  [
    "state-layer focus-ring relative inline-flex shrink-0 cursor-pointer select-none items-center justify-center",
    "aq-action",
    "data-disabled:pointer-events-none data-disabled:cursor-default data-disabled:text-on-surface/38!",
  ],
  {
    variants: {
      variant: {
        standard: "bg-transparent text-on-surface-variant data-selected:text-primary",
        filled: [
          "bg-primary text-on-primary",
          "data-toggle:not-data-selected:bg-surface-container data-toggle:not-data-selected:text-on-surface-variant",
          "data-selected:bg-primary data-selected:text-on-primary",
          "data-disabled:bg-on-surface/12!",
        ],
        tonal: [
          "bg-secondary-container text-on-secondary-container",
          "data-selected:bg-secondary data-selected:text-on-secondary",
          "data-disabled:bg-on-surface/12!",
        ],
        outlined: [
          "border border-outline-variant bg-transparent text-on-surface-variant",
          "data-selected:border-transparent data-selected:bg-inverse-surface data-selected:text-inverse-on-surface",
          "data-disabled:bg-transparent! data-disabled:border-on-surface/12!",
        ],
      },
      size: {
        xs: "aq-action-xs size-8 [&_svg]:size-5",
        sm: "aq-action-sm size-10 [&_svg]:size-6",
        md: "aq-action-md size-14 [&_svg]:size-6",
        lg: "aq-action-lg size-24 [&_svg]:size-8",
        xl: "aq-action-xl size-34 [&_svg]:size-10",
      },
      shape: {
        round: "rounded-full",
        square: "",
      },
    },
    compoundVariants: [
      { shape: "square", size: ["xs", "sm"], className: "rounded-medium data-selected:rounded-full" },
      { shape: "square", size: "md", className: "rounded-large data-selected:rounded-full" },
      { shape: "square", size: ["lg", "xl"], className: "rounded-extra-large data-selected:rounded-full" },
      { shape: "round", size: ["xs", "sm"], className: "data-selected:rounded-medium" },
      { shape: "round", size: "md", className: "data-selected:rounded-large" },
      { shape: "round", size: ["lg", "xl"], className: "data-selected:rounded-extra-large" },
    ],
    defaultVariants: { variant: "standard", size: "sm", shape: "round" },
  },
);

type IconButtonVariantProps = VariantProps<typeof iconButtonVariants>;

export interface IconButtonProps
  extends Omit<ComponentPropsWithRef<"button">, "children" | "aria-label" | "aria-pressed"> {
  /** Accessible name. Icon buttons have no visible text. */
  "aria-label": string;
  /** Icon shown in the resting state. */
  icon: ReactNode;
  /** Emphasis level. */
  variant?: NonNullable<IconButtonVariantProps["variant"]>;
  /** 32, 40, 56, 96, and 136. */
  size?: NonNullable<IconButtonVariantProps["size"]>;
  /** Selected state morphs the corner. */
  shape?: NonNullable<IconButtonVariantProps["shape"]>;
  /** Pass a boolean to make it a toggle button (sets `aria-pressed`). Leave undefined for a plain action. */
  selected?: boolean;
  /**
   * Icon shown while selected. M3 uses a filled glyph.
   * @default icon
   */
  selectedIcon?: ReactNode;
}

export function IconButton(props: IconButtonProps) {
  return renderIconButton(props, props.selected);
}

// Commands change their name to the next action. Only stable-name toggles
// announce a pressed state, even when the two share visual treatment.
export function CommandIconButton({ active, ...props }: Omit<IconButtonProps, "selected" | "selectedIcon"> & { active: boolean }) {
  return renderIconButton({ ...props, selected: active }, undefined);
}

function renderIconButton({
  icon,
  selectedIcon,
  selected,
  variant,
  size,
  shape,
  disabled = false,
  className,
  ...rest
}: IconButtonProps, pressed: boolean | undefined) {
  const isToggle = selected !== undefined;
  return (
    <button
      type="button"
      {...rest}
      disabled={disabled}
      aria-pressed={pressed}
      data-toggle={isToggle ? "" : undefined}
      data-selected={selected ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
      className={cn(iconButtonVariants({ variant, size, shape }), className)}
    >
      <Ripple disabled={disabled} />
      {selectedIcon ? (
        <span key={selected ? "on" : "off"} aria-hidden="true" className="aq-action-glyph inline-flex">
          {selected ? selectedIcon : icon}
        </span>
      ) : icon}
    </button>
  );
}
