import { useEffect, useImperativeHandle, useRef, useState, type ComponentPropsWithRef } from "react";

export function useNativeCheck(ref: ComponentPropsWithRef<"input">["ref"],
  {checked, defaultChecked, form: formId, onChange}: ComponentPropsWithRef<"input">) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [nativeChecked, setNativeChecked] = useState(defaultChecked ?? false);
  useImperativeHandle(ref, () => inputRef.current!, []);
  // Keep the label state in step with uncontrolled form resets.
  useEffect(() => {
    const input = inputRef.current;
    const form = input?.form;
    if (!input || !form || checked !== undefined) return;
    const reset = () => queueMicrotask(() => setNativeChecked(input.checked));
    form.addEventListener("reset", reset);
    return () => form.removeEventListener("reset", reset);
  }, [checked, formId]);
  const change: NonNullable<ComponentPropsWithRef<"input">["onChange"]> = event => {
    if (checked === undefined) setNativeChecked(event.currentTarget.checked);
    onChange?.(event);
  };
  return {inputRef, selected: checked ?? nativeChecked, change};
}
