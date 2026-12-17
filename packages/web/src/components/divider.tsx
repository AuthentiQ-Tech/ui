import type { ComponentPropsWithRef } from "react";
import { cn } from "../lib/cn";

/**
 * M3 divider. DividerTokens: 1dp outline-variant.
 */

export interface DividerProps extends Omit<ComponentPropsWithRef<"div">, "role"> {
  /** Horizontal spans the width. Vertical spans the height. */
  orientation?: "horizontal" | "vertical";
}

export function Divider({ orientation = "horizontal", className, ...rest }: DividerProps) {
  const vertical = orientation === "vertical";
  return (
    <div
      {...rest}
      role="separator"
      aria-orientation={vertical ? "vertical" : "horizontal"}
      className={cn("shrink-0 bg-outline-variant", vertical ? "h-full w-px" : "h-px w-full", className)}
    />
  );
}
