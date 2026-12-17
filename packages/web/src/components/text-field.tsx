import { ClearIcon, ErrorIcon, VisibilityIcon, VisibilityOffIcon } from "@authentiq-tech/icons";
import { useId, useState, type ComponentPropsWithRef, type ReactNode } from "react";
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

export function TextField({
  label,
  supportingText,
  error = false,
  errorText,
  variant = "outlined",
  leading,
  trailing,
  clearable = false,
  prefix,
  suffix,
  disabled = false,
  className,
  id,
  value,
  defaultValue,
  onChange,
  type = "text",
  ref,
  ...rest
}: TextFieldProps) {
  const generated = useId();
  const fieldId = id ?? generated;
  const supportId = `${fieldId}-support`;
  const [node, setNode] = useState<HTMLInputElement | null>(null);
  const [uncontrolled, setUncontrolled] = useState(defaultValue === undefined ? "" : String(defaultValue));
  const [revealed, setRevealed] = useState(false);
  const current = value !== undefined ? String(value) : uncontrolled;
  const password = type === "password";
  const message = error && errorText !== undefined ? errorText : supportingText;
  const filled = variant === "filled";

  function clear() {
    if (!node) return;
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
    setter?.call(node, "");
    node.dispatchEvent(new Event("input", { bubbles: true }));
    node.focus();
  }

  return (
    <div className={cn("flex w-full min-w-60 flex-col gap-1", className)} data-disabled={disabled ? "" : undefined}>
      <div
        className={cn(
          "relative flex h-14 items-center gap-2 px-4",
          filled
            ? "rounded-t-extra-small border-b border-on-surface-variant bg-surface-container-highest hover:border-on-surface"
            : "rounded-extra-small border border-outline bg-transparent hover:border-on-surface",
          filled ? "focus-within:border-b-2" : "focus-within:border-2",
          error ? "border-error hover:border-error focus-within:border-error" : "focus-within:border-primary",
          disabled && filled && "border-on-surface/38 bg-on-surface/4",
          disabled && !filled && "border-on-surface/12",
          disabled && "pointer-events-none",
        )}
      >
        {leading ? <span className="text-on-surface-variant [&_svg]:size-6">{leading}</span> : null}
        {prefix ? <span className="text-body-large text-on-surface-variant">{prefix}</span> : null}
        <input
          {...rest}
          {...(value !== undefined ? { value } : { defaultValue })}
          ref={(next) => {
            setNode(next);
            if (typeof ref === "function") ref(next);
            else if (ref) ref.current = next;
          }}
          id={fieldId}
          type={password && revealed ? "text" : type}
          disabled={disabled}
          placeholder=" "
          aria-invalid={error || undefined}
          aria-describedby={message ? supportId : undefined}
          className="peer h-full min-w-0 flex-1 bg-transparent pt-4 text-body-large text-on-surface caret-primary outline-none placeholder:text-transparent disabled:text-on-surface/38"
          onChange={(event) => {
            if (value === undefined) setUncontrolled(event.target.value);
            onChange?.(event);
          }}
        />
        <label
          htmlFor={fieldId}
          className={cn(
            "pointer-events-none absolute start-4 top-4 text-body-large text-on-surface-variant",
            "peer-focus:top-1 peer-focus:text-body-small",
            "peer-[:not(:placeholder-shown)]:top-1 peer-[:not(:placeholder-shown)]:text-body-small",
            error ? "text-error peer-focus:text-error" : "peer-focus:text-primary",
            leading && "start-12",
            disabled && "text-on-surface/38",
          )}
        >
          {label}
        </label>
        {suffix ? <span className="text-body-large text-on-surface-variant">{suffix}</span> : null}
        {clearable && current.length > 0 ? (
          <button type="button" aria-label="Clear" className="focus-ring rounded-full text-on-surface-variant" onClick={clear}>
            <ClearIcon className="size-6" />
          </button>
        ) : null}
        {password ? (
          <button
            type="button"
            aria-label={revealed ? "Hide password" : "Show password"}
            className="focus-ring rounded-full text-on-surface-variant"
            onClick={() => setRevealed((shown) => !shown)}
          >
            {revealed ? <VisibilityOffIcon animate={false} className="size-6" /> : <VisibilityIcon animate={false} className="size-6" />}
          </button>
        ) : null}
        {error && trailing === undefined ? <ErrorIcon className="size-6 text-error" /> : null}
        {trailing ? <span className="text-on-surface-variant [&_svg]:size-6">{trailing}</span> : null}
      </div>
      {message ? (
        <p id={supportId} className={cn("px-4 text-body-small text-on-surface-variant", error && "text-error", disabled && "text-on-surface/38")}>
          {message}
        </p>
      ) : null}
    </div>
  );
}
