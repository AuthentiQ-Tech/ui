import { ClearIcon, ErrorIcon, VisibilityOffMorph } from "@authentiq-tech/icons";
import { useId, useImperativeHandle, useRef, useState, type ComponentPropsWithRef, type ReactNode } from "react";
import { cva } from "class-variance-authority";
import { cn } from "../lib/cn";

/**
 * M3 text field. OutlinedTextFieldTokens and FilledTextFieldTokens: 56dp field,
 * extra-small corner, body-large input, body-small supporting text.
 */

interface TextFieldOwnProps {
  /** Name of the field. */
  label: string;
  /** Hint under the field. */
  supportingText?: string;
  /** Paints the outline, label, and supporting text in the error role. */
  error?: boolean;
  /** Replaces the supporting text while error is set. */
  errorText?: string;
  /** Outlined draws a full stroke. Filled draws a top-rounded container and a bottom stroke. */
  variant?: "outlined" | "filled";
  /** Height of 56 px or 44 px for a compact inspector. */
  size?: "default" | "compact";
  /** Icon before the value. */
  leading?: ReactNode;
  /** Icon after the value. */
  trailing?: ReactNode;
  /** Shows a clear button while the field has a value. */
  clearable?: boolean;
  /** Text before the value. */
  prefix?: string;
  /** Text after the value, such as a unit. */
  suffix?: string;
}

export type TextFieldProps = TextFieldOwnProps & Omit<ComponentPropsWithRef<"input">, keyof TextFieldOwnProps | "size">;

export const fieldShell = cva("aq-field-box relative flex min-w-0 items-center gap-2 rounded-medium text-on-surface-variant", {
  variants: {
    variant: {
      outlined: "aq-field-outline",
      filled: "aq-field-fill",
    },
    size: {
      default: "px-4 compact:px-3",
      compact: "px-3",
    },
  },
});

export function TextField({
  label, supportingText, error = false, errorText, variant = "outlined", size = "default",
  leading, trailing, clearable = false, prefix, suffix, disabled = false, readOnly = false,
  className, id, type = "text", placeholder, ref, "aria-describedby": describedBy, ...rest
}: TextFieldProps) {
  const generated = useId();
  const fieldId = id ?? generated;
  const supportId = `${fieldId}-support`;
  const input = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => input.current!, []);
  const [revealed, setRevealed] = useState(false);
  const password = type === "password";
  if (!password && revealed) setRevealed(false);
  const message = error && errorText !== undefined ? errorText : supportingText;
  const description = [describedBy, prefix && fieldId+"-prefix", suffix && fieldId+"-suffix", message && supportId]
    .filter(Boolean).join(" ");

  function clear() {
    const node = input.current;
    if (!node || disabled || readOnly) return;
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
    setter?.call(node, "");
    node.dispatchEvent(new Event("input", { bubbles: true }));
    node.focus();
  }

  const icon = "aq-field-icon inline-flex shrink-0";
  const action = "aq-field-action focus-ring relative inline-grid shrink-0 place-items-center rounded-full";
  return (
    <div className={cn("aq-field flex w-full min-w-0 flex-col gap-1", className)}
      data-size={size} data-disabled={disabled ? "" : undefined}
      data-error={error ? "" : undefined} data-readonly={readOnly ? "" : undefined}>
      <div className={fieldShell({variant,size})} onClick={event=>{
        if (!(event.target as Element).closest("button, a, input")) input.current?.focus();
      }}>
        {leading && <span className={icon}>{leading}</span>}
        <div className="relative flex h-full min-w-0 flex-1 items-center gap-1">
          <label htmlFor={fieldId} className="aq-field-label pointer-events-none absolute start-0 w-full truncate text-body-large">{label}</label>
          {prefix && <span id={fieldId+"-prefix"} className="aq-field-affix aq-prefix text-body-large">{prefix}</span>}
          <input {...rest} ref={input} id={fieldId} type={password && revealed ? "text" : type}
            disabled={disabled} readOnly={readOnly} placeholder={placeholder || " "}
            aria-invalid={error || rest["aria-invalid"]} aria-describedby={description || undefined}
            className="aq-field-input h-full w-0 min-w-0 flex-1 bg-transparent text-body-large text-on-surface outline-none"/>
        </div>
        {suffix && <span id={fieldId+"-suffix"} className="aq-field-affix text-body-large">{suffix}</span>}
        {clearable && !readOnly && !disabled && (
          <button type="button" aria-label="Clear" className={cn(action,"aq-field-clear")}
            onMouseDown={e=>e.preventDefault()} onClick={clear}>
            <ClearIcon/>
          </button>
        )}
        {password && (
          <button type="button" aria-label={revealed ? "Hide password" : "Show password"}
            className={action} disabled={disabled} onMouseDown={e=>e.preventDefault()}
            onClick={() => setRevealed(shown => !shown)}>
            <VisibilityOffMorph active={revealed} hover="parent"/>
          </button>
        )}
        {error && trailing === undefined && <span aria-hidden="true" className={cn(icon,"aq-field-error")}><ErrorIcon/></span>}
        {trailing && <span className={icon}>{trailing}</span>}
      </div>
      {message && <p id={supportId} className="aq-field-message px-3 text-body-small text-on-surface-variant">{message}</p>}
    </div>
  );
}
