import { useState } from "react";
import { TextField, type TextFieldProps } from "./text-field";

type NumericValue = number | null;
export interface NumberFieldProps extends Omit<TextFieldProps, "type" | "inputMode" | "value" | "defaultValue" |
  "onChange" | "min" | "max" | "step" | "suffix" | "onCommit"> {
  /** Accessible name and floating label. */
  label: string;
  /** Outlined or filled surface. */
  variant?: "outlined" | "filled";
  /** Default or compact height. */
  size?: "default" | "compact";
  /** Supporting hint below the input. */
  supportingText?: string;
  /** Mark the value invalid. */
  error?: boolean;
  /** Replacement hint when invalid. */
  errorText?: string;
  /** Offer a clear action when editable. */
  clearable?: boolean;
  /** Current number. Null displays an empty field. */
  value?: NumericValue;
  /** Initial uncontrolled value. */
  defaultValue?: number;
  /** Unit displayed and announced with the value. */
  unit?: string;
  /** Reports finite drafts and empty input immediately. */
  onValueChange?: (value: NumericValue) => void;
  /** Reports the normalized value once on Enter or blur after an edit. */
  onCommit?: (value: NumericValue) => void;
  /** Use a numeric fallback for required inspector fields. Otherwise empty commits null. */
  emptyValue?: number;
  /** Lower bound for steps and commits. */
  min?: number;
  /** Upper bound for steps and commits. */
  max?: number;
  /** Arrow increment. Explicit positive steps round commits by default. */
  step?: number;
  /** Set false when step controls only the arrow keys. */
  snapOnCommit?: boolean;
}

function parse(text: string) {
  if (!text.trim()) return null;
  return /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(text.trim()) ? Number(text) : NaN;
}

export function NumberField({
  value, defaultValue, unit, onValueChange, onCommit, emptyValue, min, max, step, snapOnCommit = true,
  onFocus, onBlur, onKeyDown, disabled, readOnly, ...props
}: NumberFieldProps) {
  const [saved,setSaved] = useState<NumericValue>(defaultValue ?? null);
  const external = value === undefined ? saved : value;
  const [draft,setDraft] = useState<string | null>(null);
  const [seen,setSeen] = useState(external);
  const [initial,setInitial] = useState(external);
  const shown = draft ?? String(external ?? "");

  // Keep a decimal point or trailing zeros when a controlled parent echoes a draft.
  if (!Object.is(external, seen)) {
    setSeen(external);
    if (draft !== null && parse(draft) !== external) {
      setDraft(null);
      setInitial(external);
    }
  }

  function normalize(n: number, snap = true) {
    const clamp = (v:number) => Math.min(max ?? Infinity, Math.max(min ?? -Infinity, v));
    const bounded = clamp(n);
    if (!snap || !step || step <= 0 || !Number.isFinite(step)) return bounded;
    const rounded = Math.round(bounded / step) * step;
    return Number.isFinite(rounded) ? clamp(Number(rounded.toPrecision(15))) : bounded;
  }

  function edit(next: string) {
    setDraft(next);
    const parsed = parse(next);
    if (parsed === null || Number.isFinite(parsed)) onValueChange?.(parsed);
  }

  function finish(cancel: boolean) {
    if (draft === null) return;
    setDraft(null);
    if (disabled || readOnly) return;
    const parsed = parse(draft);
    const valid = parsed === null || Number.isFinite(parsed);
    const raw = parsed ?? emptyValue ?? null;
    const next = cancel || !valid ? initial : raw === null ? null : normalize(raw, snapOnCommit);
    if (value === undefined) setSaved(next);
    if (next !== parsed) onValueChange?.(next);
    if (!cancel && valid) onCommit?.(next);
  }

  return (
    <TextField {...props} {...(unit !== undefined ? {suffix: unit} : {})}
      inputMode="decimal" value={shown} disabled={disabled} readOnly={readOnly}
      onChange={event=>edit(event.target.value)}
      onFocus={event=>{setInitial(external); onFocus?.(event);}}
      onBlur={event=>{finish(false); onBlur?.(event);}}
      onKeyDown={event=>{
        onKeyDown?.(event);
        if (event.defaultPrevented || event.nativeEvent.isComposing || readOnly || disabled) return;
        if (event.key === "Enter" || event.key === "Escape") {
          event.preventDefault();
          if (event.key === "Escape") finish(true);
          else event.currentTarget.blur();
          return;
        }
        if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
        event.preventDefault();
        const base = parse(shown);
        const increment = step && step > 0 && Number.isFinite(step) ? step : 1;
        const next = (base !== null && Number.isFinite(base) ? base : 0) + (event.key === "ArrowUp" ? increment : -increment);
        edit(String(normalize(next)));
      }}
    />
  );
}
