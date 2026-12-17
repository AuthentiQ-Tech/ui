import { CheckIcon } from "@authentiq-tech/icons";
import { cn } from "../lib/cn";

/**
 * A short setup sequence. There is no Material stepper token file.
 * The current step uses primary. Completed steps use the primary container and a check.
 */

export interface Step {
  value: string;
  label: string;
}

export interface StepperProps {
  /** Names the sequence. */
  label: string;
  steps: readonly Step[];
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
}

export function Stepper({ label, steps, value, onValueChange, className }: StepperProps) {
  const currentIndex = Math.max(0, steps.findIndex((step) => step.value === value));
  return (
    <div role="group" aria-label={label} className={cn("flex items-start gap-2", className)}>
      {steps.map((step, index) => {
        const current = index === currentIndex;
        const complete = index < currentIndex;
        return (
          <div key={step.value} className="flex min-w-0 flex-1 items-start gap-2">
            {index > 0 ? <span aria-hidden="true" className="mt-4 min-w-4 flex-1 border-t border-outline-variant" /> : null}
            <button
              type="button"
              aria-current={current ? "step" : undefined}
              className="focus-ring flex shrink-0 flex-col items-center gap-1"
              onClick={() => onValueChange(step.value)}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-8 items-center justify-center rounded-full text-label-large",
                  current && "bg-primary text-on-primary",
                  complete && "bg-primary-container text-on-primary-container",
                  !current && !complete && "border border-outline text-on-surface-variant",
                )}
              >
                {complete ? <CheckIcon className="size-5" /> : index + 1}
              </span>
              <span className={cn("text-label-medium", current ? "text-primary" : "text-on-surface-variant")}>{step.label}</span>
            </button>
          </div>
        );
      })}
    </div>
  );
}
