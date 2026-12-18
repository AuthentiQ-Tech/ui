import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "../lib/cn";

/**
 * M3 Expressive button group.
 * Connected: ConnectedButtonGroupSmallTokens (2dp gap, full outer corners, small inner corners).
 * Standard: StandardButtonGroupSmallTokens (12dp gap).
 */
export const buttonGroupVariants = cva("aq-button-group inline-flex w-fit items-center self-start", {
  variants: {
    variant: {
      connected: "aq-connected gap-0.5",
      standard: "gap-3",
    },
  },
  defaultVariants: { variant: "connected" },
});

type ButtonGroupVariantProps = VariantProps<typeof buttonGroupVariants>;

export interface ButtonGroupProps extends Omit<ComponentPropsWithRef<"div">, "children"> {
  /** Connected shares corners. Standard leaves 12dp between actions. */
  variant?: NonNullable<ButtonGroupVariantProps["variant"]>;
  /** Direct Button or IconButton children own their actions and sizes. */
  children: ReactNode;
}

export function ButtonGroup({ variant, className, children, ...rest }: ButtonGroupProps) {
  return (
    <div {...rest} role={rest.role ?? "group"} className={cn(buttonGroupVariants({ variant }), className)}>
      {children}
    </div>
  );
}
