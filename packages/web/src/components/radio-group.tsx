import { cva } from "class-variance-authority";
import { useId, type ComponentPropsWithRef } from "react";
import { cn } from "../lib/cn";
import { Choice, choiceInput } from "./choice";

const layout = cva("inline-flex min-w-0 w-fit max-w-full border-0 p-0", {
  variants: {
    orientation: {
      vertical: "flex-col gap-1 compact:gap-0",
      horizontal: "flex-row flex-wrap gap-x-5 gap-y-1 compact:gap-x-2",
    },
  },
});

export interface RadioGroupItem {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface RadioGroupProps extends Omit<ComponentPropsWithRef<"fieldset">, "children" | "role"> {
  /** Accessible group name. */
  "aria-label": string;
  /** Options with unique values, in keyboard order. */
  items: readonly RadioGroupItem[];
  /** Controlled selection. An unmatched value leaves the group empty. */
  value: string;
  /** Called once when a different enabled option is chosen. */
  onValueChange: (value: string) => void;
  /** Shared input name. Generated when omitted. */
  name?: string;
  /** Disable every option. */
  disabled?: boolean;
  /** Stack options or wrap them in a row. */
  orientation?: "vertical" | "horizontal";
  /** Target diameter. The visible ring stays 20 px. */
  targetSize?: "default" | "touch";
  /** Mark the group invalid. */
  error?: boolean;
  /** Require one choice for native form submission. */
  required?: boolean;
}

export function RadioGroup({ "aria-label": label, items, value, onValueChange, name,
  disabled = false, orientation = "vertical", targetSize = "default", error = false,
  required = false, className, ...rest }: RadioGroupProps) {
  const generated = useId();
  return (
    <fieldset {...rest} role="radiogroup" aria-label={label} aria-orientation={orientation}
      aria-invalid={error || undefined} aria-required={required || undefined}
      data-disabled={disabled ? "" : undefined} data-error={error ? "" : undefined}
      className={cn(layout({orientation}), className)} disabled={disabled}>
      {items.map(item => {
        const unavailable = disabled || item.disabled === true;
        const selected = item.value === value;
        return (
          <Choice key={item.value} type="radio" targetSize={targetSize} selected={selected}
            error={error} disabled={unavailable}
            input={<input type="radio" className={choiceInput} name={name ?? generated} form={rest.form}
              value={item.value} checked={selected} disabled={unavailable} required={required}
              onChange={() => onValueChange(item.value)}/>}>
            {item.label}
          </Choice>
        );
      })}
    </fieldset>
  );
}
