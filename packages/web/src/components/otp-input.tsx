import { useId, useImperativeHandle, useLayoutEffect, useRef, useState, type ComponentPropsWithRef } from "react";
import { cn } from "../lib/cn";

interface OtpInputOwnProps {
  /** Visible name of the code. */
  label: string;
  /** Digits as a string, including any leading zeroes. */
  value: string;
  /** Called once for each accepted edit, including a complete paste. */
  onValueChange: (digits: string) => void;
  /** Number of digit slots. */
  length?: 4 | 6;
  /** Show an invalid code. Supply the explanation via aria-describedby. */
  error?: boolean;
}

export type OtpInputProps = OtpInputOwnProps & Omit<ComponentPropsWithRef<"input">,
  keyof OtpInputOwnProps | "type" | "defaultValue" | "onChange" | "maxLength" | "inputMode" | "autoComplete" | "pattern" | "size" | "children">;

const normalize = (text: string) => text.replace(/[\s-]/g, "");

// Keep one native editing buffer for autofill, assistive technology, selection
// and form submission. The slots mirror it and never take independent focus.
export function OtpInput({
  label, value, onValueChange, length = 6, error = false, disabled = false, readOnly = false,
  id, ref, className, onFocus, onBlur, onSelect, onClick, onPaste, ...rest
}: OtpInputProps) {
  const generated = useId();
  const input = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => input.current!, []);
  const [selection, setSelection] = useState<[number, number] | null>(null);
  function sync(node: HTMLInputElement) {
    setSelection([node.selectionStart ?? 0, node.selectionEnd ?? 0]);
  }
  useLayoutEffect(() => {
    const node = input.current;
    if (node && node === document.activeElement && !disabled) sync(node);
    else setSelection(null);
  }, [value, disabled, length]);

  const [start, end] = selection ?? [-1, -1];
  return (
    <div className={cn("aq-otp grid min-w-0 gap-2", className)}
      data-disabled={disabled ? "" : undefined} data-error={error ? "" : undefined}>
      <label htmlFor={id ?? generated} className={cn("text-label-large wrap-anywhere",
        disabled ? "text-on-surface/38" : error ? "text-error" : "text-on-surface-variant")}>{label}</label>
      <div dir="ltr" className="group relative min-w-0">
        <input {...rest} id={id ?? generated} ref={input} type="text" inputMode="numeric" autoComplete="one-time-code"
          pattern={"[0-9]{" + length + "}"} value={value} disabled={disabled} readOnly={readOnly}
          aria-invalid={error || rest["aria-invalid"]}
          className="absolute inset-0 h-full w-full min-w-0 cursor-text text-body-large opacity-0 disabled:cursor-default"
          onFocus={event => { sync(event.currentTarget); onFocus?.(event); }}
          onBlur={event => { setSelection(null); onBlur?.(event); }}
          onSelect={event => { sync(event.currentTarget); onSelect?.(event); }}
          onClick={event => {
            onClick?.(event);
            if (event.defaultPrevented || !event.detail) return;
            const node = event.currentTarget;
            const rect = node.getBoundingClientRect();
            const index = Math.max(0, Math.min(length - 1, Math.floor((event.clientX - rect.left) * length / rect.width)));
            node.setSelectionRange(index, index + 1);
            sync(node);
          }}
          onPaste={event => {
            onPaste?.(event);
            if (event.defaultPrevented || readOnly || disabled) return;
            const digits = normalize(event.clipboardData.getData("text/plain"));
            if (digits.length !== length || !/^\d+$/.test(digits)) return;
            event.preventDefault();
            if (digits !== value) onValueChange(digits);
            event.currentTarget.setSelectionRange(length, length);
          }}
          onChange={event => {
            const digits = normalize(event.currentTarget.value);
            if (!readOnly && !disabled && /^\d*$/.test(digits) && digits.length <= length && digits !== value)
              onValueChange(digits);
          }}/>
        <div aria-hidden="true" className="pointer-events-none flex gap-2">
          {Array.from({ length }, (_, index) => {
            const selected = start <= index && index < end;
            const caret = start === end && index === Math.min(start, length - 1);
            const active = selected || caret;
            return <span key={index} data-slot={index} data-active={active || undefined} data-selected={selected || undefined}
              className={cn("relative grid h-14 min-w-0 flex-1 place-items-center rounded-medium text-title-large tabular-nums compact:h-11",
                disabled ? "bg-on-surface/12 text-on-surface/38" :
                  selected ? "bg-primary-container text-on-primary-container" : "bg-surface text-on-surface",
                !disabled && (active ? "inset-ring-2" : "inset-ring"),
                error ? "inset-ring-error" : active ? "inset-ring-primary" : "inset-ring-outline-variant group-hover:inset-ring-outline")}>
              {value[index]}
              {caret && !readOnly && <span className={cn("absolute h-6 w-0.5",
                value[index] && (start === length ? "right-1" : "left-1"),
                error ? "bg-error" : "bg-primary")}/>}
            </span>;
          })}
        </div>
      </div>
    </div>
  );
}
