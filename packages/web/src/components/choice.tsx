import { CheckIcon, IndeterminateIcon } from "@authentiq-tech/icons";
import { cva } from "class-variance-authority";
import type { ReactElement, ReactNode } from "react";
import { cn } from "../lib/cn";
import { ChoiceRipple } from "./ripple";

const target = cva("aq-choice-target relative grid shrink-0 place-items-center rounded-full", {
  variants: { targetSize: { default: "size-10", touch: "size-11" } },
});

interface ChoiceProps {
  input: ReactElement;
  type: "checkbox" | "radio";
  targetSize: "default" | "touch";
  error: boolean;
  disabled: boolean;
  selected: boolean;
  className?: string | undefined;
  children?: ReactNode;
}

/** Keep the native control, visible mark and bounded feedback on one label. */
export function Choice({ input, type, targetSize, error, disabled, selected, children, className }: ChoiceProps) {
  return (
    <label className={cn("aq-choice inline-flex w-fit max-w-full items-center gap-3 compact:gap-1 text-body-large text-on-surface", className)}
      data-disabled={disabled ? "" : undefined} data-error={error ? "" : undefined}
      data-selected={selected ? "" : undefined}>
      <span className={target({targetSize})}>
        {input}
        <span aria-hidden="true" className="aq-choice-halo state-layer absolute! inset-0 rounded-full">
          <ChoiceRipple disabled={disabled}/>
        </span>
        {type === "checkbox" ? (
          <span aria-hidden="true" className="aq-choice-box relative grid size-4.5 place-items-center rounded-extra-small">
            <CheckIcon animate={false} className="aq-choice-check absolute size-4.5"/>
            <IndeterminateIcon animate={false} className="aq-choice-dash absolute size-4.5"/>
          </span>
        ) : (
          <span aria-hidden="true" className="aq-choice-ring relative grid size-5 place-items-center rounded-full">
            <span className="aq-choice-dot size-2.5 rounded-full"/>
          </span>
        )}
      </span>
      {children != null && <span className="min-w-0 wrap-anywhere">{children}</span>}
    </label>
  );
}

export const choiceInput = "absolute inset-0 z-10 size-full cursor-pointer opacity-0 disabled:cursor-default";
