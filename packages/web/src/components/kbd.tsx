import type { ComponentPropsWithRef } from "react";
import { cn } from "../lib/cn";

/**
 * Custom keycap. There is no M3 keyboard token. The cap uses the surface
 * container, outline-variant, and label-small.
 */

export type KbdProps = ComponentPropsWithRef<"kbd">;

export function Kbd({ className, ...rest }: KbdProps) {
  return (
    <kbd
      {...rest}
      className={cn(
        "inline-flex h-6 min-w-6 items-center justify-center rounded-extra-small border border-outline-variant bg-surface-container px-1.5 text-label-small text-on-surface-variant",
        className,
      )}
    />
  );
}
