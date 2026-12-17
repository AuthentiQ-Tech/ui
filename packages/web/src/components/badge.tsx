import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithRef } from "react";
import { cn } from "../lib/cn";

/**
 * M3 badge. BadgeTokens: 6dp dot, 16dp large badge, error container, label-small.
 */

export const badgeVariants = cva("inline-flex items-center justify-center rounded-full bg-error text-on-error", {
  variants: {
    size: {
      dot: "size-1.5",
      large: "h-4 min-w-4 px-1 text-label-small",
    },
  },
  defaultVariants: { size: "dot" },
});

type BadgeVariantProps = VariantProps<typeof badgeVariants>;

export interface BadgeProps extends Omit<ComponentPropsWithRef<"span">, "children"> {
  /** Number shown in the large badge. Omit it for a dot. */
  count?: number;
  /** Dot is 6. Large is 16 and shows the count. */
  size?: NonNullable<BadgeVariantProps["size"]>;
}

export function Badge({ count, size, className, ...rest }: BadgeProps) {
  const large = size === "large" || count !== undefined;
  const text = count === undefined ? "" : count > 999 ? "999+" : String(count);
  return (
    <span {...rest} className={cn(badgeVariants({ size: large ? "large" : "dot" }), className)}>
      {text}
    </span>
  );
}
