import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "../lib/cn";

/**
 * M3 switch. SwitchTokens: track 52×32, unselected handle 16, selected handle 24,
 * pressed handle 28. Track and handle are fully round.
 */

interface SwitchOwnProps {
  /** Label beside the track. */
  children?: ReactNode;
}

export type SwitchProps = SwitchOwnProps & Omit<ComponentPropsWithRef<"input">, keyof SwitchOwnProps | "type" | "role">;

export function Switch({ disabled = false, className, children, ...rest }: SwitchProps) {
  return (
    <label
      className={cn(
        "inline-flex w-fit items-center gap-3 text-body-large text-on-surface",
        "data-disabled:text-on-surface/38",
        className,
      )}
      data-disabled={disabled ? "" : undefined}
    >
      <span className="relative grid h-10 w-13 place-items-center">
        <input {...rest} type="checkbox" role="switch" disabled={disabled} className="peer sr-only" />
        <span aria-hidden="true" className="state-layer absolute size-10 rounded-full peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-secondary" />
        <span
          aria-hidden="true"
          className={cn(
            "flex h-8 w-13 items-center rounded-full border-2 border-outline bg-surface-container-highest",
            "peer-checked:border-transparent peer-checked:bg-primary",
            "peer-disabled:border-on-surface/12 peer-disabled:bg-on-surface/12",
            "peer-checked:peer-disabled:bg-on-surface/12",
            "peer-checked:[&>span]:ms-auto peer-checked:[&>span]:me-1 peer-checked:[&>span]:size-6 peer-checked:[&>span]:bg-on-primary",
            "peer-active:[&>span]:size-7",
            "peer-disabled:[&>span]:bg-on-surface/38",
            "peer-checked:peer-disabled:[&>span]:bg-surface",
          )}
        >
          <span className="ms-2 size-4 rounded-full bg-outline motion-fast-spatial transition-[margin,width,height,background-color]" />
        </span>
      </span>
      {children}
    </label>
  );
}
