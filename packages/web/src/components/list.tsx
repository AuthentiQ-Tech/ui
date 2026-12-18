import { CheckIcon } from "@authentiq-tech/icons";
import { cva } from "class-variance-authority";
import { Ripple } from "./ripple";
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
  return <ul className={cn("aq-list flex w-full min-w-0 flex-col gap-1", className)} {...rest} />;
}

export interface ListItemProps extends Omit<ComponentPropsWithRef<"button">, "children"> {
  /** Primary line. */
  headline: string;
  /** Second line. Raises the minimum height to 72 px or 60 px in compact density. */
  supporting?: string;
  /** Leading icon or avatar. */
  leading?: ReactNode;
  /** Trailing icon or value. */
  trailing?: ReactNode;
  /** Selected row. */
  selected?: boolean;
}

const item = cva(
  "aq-list-item state-layer focus-ring flex w-full cursor-pointer items-center gap-4 rounded-medium px-4 py-1 text-start text-body-large text-on-surface compact:gap-3 compact:px-3 compact:py-0.5 disabled:cursor-default",
  { variants: { selected: { true: "rounded-large bg-secondary-container text-on-secondary-container" } } },
);

export function ListItem({ headline, supporting, leading, trailing, selected = false, className, disabled, ...rest }: ListItemProps) {
  return (
    <li className="min-w-0">
      <button type="button" {...rest} disabled={disabled}
        aria-current={selected ? "true" : rest["aria-current"]}
        data-selected={selected || undefined} data-disabled={disabled || undefined}
        data-supporting={!!supporting || undefined} className={cn(item({selected}), className)}>
        {leading != null && leading !== false && <span className="aq-list-detail shrink-0 [&_svg]:size-6">{leading}</span>}
        <span className="aq-list-copy min-w-0 flex-1 wrap-anywhere">
          <span className="block">{headline}</span>
          <span className="aq-list-support grid text-body-medium">
            <span className="aq-list-detail overflow-hidden">{supporting}</span>
          </span>
        </span>
        <span className="aq-list-end flex max-w-1/2 shrink-0 items-center gap-2">
          <CheckIcon aria-hidden="true" animate={false} className="aq-current-mark size-5 shrink-0"/>
          {trailing != null && trailing !== false && <span className="aq-list-detail min-w-0 wrap-anywhere text-label-medium tabular-nums [&_svg]:size-6">{trailing}</span>}
        </span>
        <Ripple disabled={!!disabled}/>
      </button>
    </li>
  );
}
