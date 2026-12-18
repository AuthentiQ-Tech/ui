import { CheckIcon } from "@authentiq-tech/icons";
import type { ComponentPropsWithRef } from "react";
import { cn } from "../lib/cn";
import { Ripple } from "./ripple";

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
    <div {...rest} role="group" aria-label={label} className={cn("flex w-full items-start", className)}>
      {steps.map((step, index) => {
        const current = index === currentIndex;
        const complete = index < currentIndex;
        return (
          <div key={step.value} className="relative min-w-0 flex-1">
            {index > 0 && <span aria-hidden="true" className={cn(
              "aq-link absolute top-4 start-0 h-px w-full -translate-x-1/2 rtl:translate-x-1/2",
              index <= currentIndex ? "bg-primary" : "bg-outline-variant"
            )}/>}
            <button type="button" disabled={step.disabled} data-disabled={step.disabled || undefined}
              aria-current={current ? "step" : undefined} data-selected={current || undefined}
              className="aq-step state-layer focus-ring flex w-full cursor-pointer flex-col items-center gap-2 rounded-medium px-1 compact:gap-1 disabled:cursor-default"
              onClick={() => onValueChange(step.value)}>
              <span aria-hidden="true" className={cn(
                "aq-disc relative grid size-8 place-items-center rounded-full text-label-large",
                step.disabled ? "bg-surface-container-highest text-on-surface/38" :
                current ? "bg-primary text-on-primary" : complete ? "bg-primary-container text-on-primary-container" :
                "bg-surface-container-high text-on-surface-variant"
              )}>
                {complete ? <CheckIcon animate={false} className="size-5"/> : index + 1}
              </span>
              <span className={cn("max-w-full text-label-medium wrap-anywhere",
                step.disabled ? "text-on-surface/38" : current ? "text-primary" : "text-on-surface-variant")}>{step.label}</span>
              <Ripple disabled={!!step.disabled}/>
            </button>
          </div>
        );
      })}
    </div>
  );
}
