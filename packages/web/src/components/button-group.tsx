import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "../lib/cn";

/**
 * M3 Expressive button group.
 * Connected: ConnectedButtonGroupSmallTokens (2dp gap, full outer corners, small inner corners).
 * Standard: StandardButtonGroupSmallTokens (12dp gap).
 */
export const buttonGroupVariants = cva("inline-flex w-fit items-center self-start", {
  variants: {
    variant: {
      connected: [
        "gap-0.5",
        "[&>*:only-child]:rounded-full",
        "[&>*:first-child:not(:only-child)]:rounded-s-full [&>*:first-child:not(:only-child)]:rounded-e-small [&>*:first-child:not(:only-child)]:active:rounded-e-extra-small",
        "[&>*:last-child:not(:only-child)]:rounded-e-full [&>*:last-child:not(:only-child)]:rounded-s-small [&>*:last-child:not(:only-child)]:active:rounded-s-extra-small",
        "[&>*:not(:first-child):not(:last-child)]:rounded-small [&>*:not(:first-child):not(:last-child)]:active:rounded-extra-small",
        "[&>*[data-selected]]:!rounded-full",
      ],
      standard: "gap-3",
    },
  },
  defaultVariants: { variant: "connected" },
});

type ButtonGroupVariantProps = VariantProps<typeof buttonGroupVariants>;

export interface ButtonGroupProps extends Omit<ComponentPropsWithRef<"div">, "children"> {
  /** Connected shares corners. Standard leaves 12dp between actions. */
  variant?: NonNullable<ButtonGroupVariantProps["variant"]>;
  /** Each child is a Button. */
  children: ReactNode;
}

export function ButtonGroup({ variant, className, children, ...rest }: ButtonGroupProps) {
  return (
    <div {...rest} role={rest.role ?? "group"} className={cn(buttonGroupVariants({ variant }), className)}>
      {children}
    </div>
  );
}
