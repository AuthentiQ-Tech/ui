import { CheckIcon } from "@authentiq-tech/icons";
import type { ComponentPropsWithRef } from "react";
import { cn } from "../lib/cn";
import { ButtonMarkRipple } from "./ripple";

export interface Step {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface StepperProps extends Omit<ComponentPropsWithRef<"div">, "children"> {
  /** Names the sequence. */
  label: string;
  steps: readonly Step[];
  value: string;
  onValueChange: (value: string) => void;
}

export function Stepper({ label, steps, value, onValueChange, className, ...rest }: StepperProps) {
  const currentIndex = Math.max(0, steps.findIndex(step => step.value === value));
  return (
    <div {...rest} role="group" aria-label={label} className={cn("aq-stepper flex w-full items-start", className)}>
      {steps.map((step, index) => {
        const current = index === currentIndex;
        const complete = index < currentIndex;
        return (
          <div key={step.value} className="relative min-w-0 flex-1">
            {index > 0 && <span aria-hidden="true" className="aq-link" data-filled={index <= currentIndex || undefined}/>}
            <button type="button" disabled={step.disabled} data-disabled={step.disabled || undefined}
              aria-current={current ? "step" : undefined} data-selected={current || undefined}
              data-complete={complete || undefined}
              className="aq-step relative flex w-full cursor-pointer flex-col items-center gap-1 px-1 compact:gap-0 disabled:cursor-default"
              onClick={() => onValueChange(step.value)}>
              <span aria-hidden="true" className="aq-step-target relative grid place-items-center rounded-full">
                <span className="aq-disc grid place-items-center text-label-large tabular-nums">
                  <span>{index + 1}</span>
                  <CheckIcon animate={false} className="size-5"/>
                </span>
                <ButtonMarkRipple disabled={!!step.disabled}/>
              </span>
              <span className="max-w-full text-label-medium wrap-anywhere">{step.label}</span>
            </button>
          </div>
        );
      })}
    </div>
  );
}
