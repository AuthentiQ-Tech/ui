import { useState } from "react";
import { TextField, type TextFieldProps } from "./text-field";

/**
 * Numeric inspector field. There is no M3 number-field token. It is a text
 * field with a unit suffix and arrow-key steps.
 */

export interface NumberFieldProps {
  /** Name of the field. */
  label: string;
  /** Unit drawn after the value, such as dB. */
  unit?: string;
  /** Current number. Empty when null. */
  value?: number | null;
  /** Starting number for an uncontrolled field. */
  defaultValue?: number;
  /** Called with the parsed number, or null when the field is empty. */
  onValueChange?: (value: number | null) => void;
  /** Lowest accepted number. */
  min?: number;
  /** Highest accepted number. */
  max?: number;
  /** Amount added or removed by the arrow keys. */
  step?: number;
  /** Hint under the field. */
  supportingText?: string;
  /** Paints the field with the error role. */
  error?: boolean;
  /** Replaces the supporting text while error is set. */
  errorText?: string;
  /** Outlined or filled container. */
  variant?: TextFieldProps["variant"];
  /** Blocks editing. */
  disabled?: boolean;
  /** Shows a clear button while the field has a value. */
  clearable?: boolean;
  className?: string;
  id?: string;
}

export function NumberField({
  label,
  unit,
  value,
  defaultValue,
  onValueChange,
  min,
  max,
  step = 1,
  supportingText,
  error,
  errorText,
  variant,
  disabled,
  clearable,
  className,
  id,
}: NumberFieldProps) {
  const [text, setText] = useState(defaultValue === undefined ? "" : String(defaultValue));
  const shown = value === undefined ? text : value === null ? "" : String(value);

  function commit(next: string) {
    if (value === undefined) setText(next);
    if (next.trim() === "") {
      onValueChange?.(null);
      return;
    }
    const parsed = Number(next);
    if (!Number.isNaN(parsed)) onValueChange?.(parsed);
  }

  function stepBy(direction: 1 | -1) {
    const base = Number(shown);
    let next = (Number.isNaN(base) ? 0 : base) + direction * step;
    if (min !== undefined) next = Math.max(min, next);
    if (max !== undefined) next = Math.min(max, next);
    commit(String(next));
  }

  return (
    <TextField
      id={id}
      className={className}
      label={label}
      {...(unit !== undefined ? { suffix: unit } : {})}
      {...(supportingText !== undefined ? { supportingText } : {})}
      {...(error !== undefined ? { error } : {})}
      {...(errorText !== undefined ? { errorText } : {})}
      {...(variant !== undefined ? { variant } : {})}
      {...(disabled !== undefined ? { disabled } : {})}
      {...(clearable !== undefined ? { clearable } : {})}
      inputMode="decimal"
      value={shown}
      onChange={(event) => commit(event.target.value)}
      onKeyDown={(event) => {
        if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
        event.preventDefault();
        stepBy(event.key === "ArrowUp" ? 1 : -1);
      }}
    />
  );
}
