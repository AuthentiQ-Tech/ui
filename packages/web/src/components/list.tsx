import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "../lib/cn";

/**
 * M3 list. ListTokens: one line 56, two lines 72, leading icon 24,
 * label body-large, selected container secondary-container, corner large.
 */

export interface ListProps extends Omit<ComponentPropsWithRef<"ul">, "children"> {
  /** The rows. */
  children?: ReactNode;
}

export function List({ className, ...rest }: ListProps) {
  return <ul className={cn("flex w-full flex-col gap-1", className)} {...rest} />;
}

export interface ListItemProps extends Omit<ComponentPropsWithRef<"button">, "children"> {
  /** Primary line. */
  headline: string;
  /** Second line. Switches the row to the 72dp height. */
  supporting?: string;
  /** Leading icon or avatar. */
  leading?: ReactNode;
  /** Trailing icon or value. */
  trailing?: ReactNode;
  /** Selected row. */
  selected?: boolean;
}

export function ListItem({ headline, supporting, leading, trailing, selected = false, className, disabled, ...rest }: ListItemProps) {
  return (
    <li>
      <button
        type="button"
        disabled={disabled}
        aria-current={selected ? "true" : undefined}
        data-selected={selected ? "" : undefined}
        className={cn(
          "state-layer focus-ring flex w-full items-center gap-4 rounded-large px-4 text-start text-body-large text-on-surface",
          supporting ? "min-h-18" : "min-h-14",
          "data-selected:bg-secondary-container data-selected:text-on-secondary-container",
          "disabled:pointer-events-none disabled:text-on-surface/38",
          className,
        )}
        {...rest}
      >
        {leading ? <span className="text-on-surface-variant [&_svg]:size-6">{leading}</span> : null}
        <span className="flex min-w-0 flex-1 flex-col">
          <span>{headline}</span>
          {supporting ? <span className="text-body-medium text-on-surface-variant">{supporting}</span> : null}
        </span>
        {trailing ? <span className="text-on-surface-variant [&_svg]:size-6">{trailing}</span> : null}
      </button>
    </li>
  );
}
