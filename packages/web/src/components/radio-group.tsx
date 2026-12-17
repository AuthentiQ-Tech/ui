import { useId } from "react";
import { cn } from "../lib/cn";

/**
 * M3 radio button. RadioButtonTokens: 20dp icon, 40dp state layer.
 * Selected mark is primary. Unselected outline is on-surface-variant.
 */

export interface RadioGroupItem {
  /** Value reported to onValueChange. */
  value: string;
  /** Visible label. */
  label: string;
  /** Removes the option from selection. */
  disabled?: boolean;
}

export interface RadioGroupProps {
  /** Name of the set, announced with the group. */
  "aria-label": string;
  /** Options, in order. */
  items: readonly RadioGroupItem[];
  /** Selected value. */
  value: string;
  /** Called with the next value. */
  onValueChange: (value: string) => void;
  /** Shared input name. Generated when omitted. */
  name?: string;
  /** Disables every option. */
  disabled?: boolean;
  className?: string;
}

export function RadioGroup({ "aria-label": label, items, value, onValueChange, name, disabled = false, className }: RadioGroupProps) {
  const generated = useId();
  const groupName = name ?? generated;
  return (
    <fieldset className={cn("inline-flex w-fit flex-col gap-1 border-0 p-0", className)} disabled={disabled}>
      <legend className="sr-only">{label}</legend>
      {items.map((item) => {
        const itemDisabled = disabled || item.disabled === true;
        return (
          <label
            key={item.value}
            className={cn("inline-flex items-center gap-3 text-body-large text-on-surface", "data-disabled:text-on-surface/38")}
            data-disabled={itemDisabled ? "" : undefined}
          >
            <span className="relative grid size-10 place-items-center">
              <input
                type="radio"
                name={groupName}
                value={item.value}
                checked={value === item.value}
                disabled={itemDisabled}
                className="peer sr-only"
                onChange={() => onValueChange(item.value)}
              />
              <span aria-hidden="true" className="state-layer absolute size-10 rounded-full peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-secondary" />
              <span
                aria-hidden="true"
                className={cn(
                  "col-start-1 row-start-1 size-5 rounded-full border-2 border-on-surface-variant",
                  "peer-checked:border-primary",
                  "peer-disabled:border-on-surface/38",
                )}
              />
              <span
                aria-hidden="true"
                className="col-start-1 row-start-1 size-2.5 scale-0 rounded-full bg-primary peer-checked:scale-100 peer-disabled:bg-on-surface/38"
              />
            </span>
            {item.label}
          </label>
        );
      })}
    </fieldset>
  );
}
