import * as Separator from "@radix-ui/react-separator";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithRef } from "react";
import { cn } from "../lib/cn";

const dividerVariants = cva("aq-divider relative shrink-0", {
  variants: {
    orientation: { horizontal: "h-px w-full", vertical: "h-full w-px self-stretch" },
    variant: { full: "", inset: "aq-divider-inset", middle: "aq-divider-middle" },
  },
  defaultVariants: { orientation: "horizontal", variant: "full" },
});

export interface DividerProps extends Omit<ComponentPropsWithRef<"div">, "role" | "children"> {
  /** Axis of the rule. Vertical needs a parent with height. */
  orientation?: "horizontal" | "vertical";
  /** Full length, inset at the start, or inset at both ends. */
  variant?: NonNullable<VariantProps<typeof dividerVariants>["variant"]>;
  /** Remove redundant separators from the accessibility tree. */
  decorative?: boolean;
}

export function Divider({ orientation = "horizontal", variant = "full", decorative = false, className, ...rest }: DividerProps) {
  return (
    <Separator.Root {...rest} orientation={orientation} decorative={decorative}
      aria-orientation={decorative ? undefined : orientation}
      data-slot="divider" className={cn(dividerVariants({orientation, variant}), className)}>
      <span aria-hidden="true" className="absolute rounded-full bg-outline-variant"/>
    </Separator.Root>
  );
}
