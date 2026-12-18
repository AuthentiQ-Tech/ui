import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithRef } from "react";
import { cn } from "../lib/cn";

const cap = cva("aq-kbd inline-flex shrink-0 items-center justify-center whitespace-nowrap font-sans tabular-nums", {
  variants: {
    variant: {
      soft: "bg-surface-container text-on-surface-variant",
      tonal: "bg-secondary-container text-on-secondary-container",
      inverse: "bg-inverse-surface text-inverse-on-surface",
    },
    size: {
      sm: "h-5 min-w-5 rounded-extra-small px-1 text-label-small",
      md: "h-6 min-w-6 rounded-extra-small px-1.5 text-label-small",
      lg: "h-8 min-w-8 rounded-small px-2 text-label-large",
    },
  },
});

export interface KbdProps extends ComponentPropsWithRef<"kbd"> {
  /** Surface for a shortcut label. */
  variant?: NonNullable<VariantProps<typeof cap>["variant"]>;
  /** Height of 20, 24 or 32 px. */
  size?: NonNullable<VariantProps<typeof cap>["size"]>;
  /** Reflect a held key without installing a keyboard listener. */
  pressed?: boolean;
  /** Dim the hint when its command is unavailable. */
  disabled?: boolean;
}

export function Kbd({ className, variant = "soft", size = "md", pressed = false, disabled = false, ...rest }: KbdProps) {
  return (
    <kbd {...rest} data-pressed={pressed && !disabled ? "" : undefined} data-disabled={disabled ? "" : undefined}
      className={cn(cap({variant, size}), className)}/>
  );
}
