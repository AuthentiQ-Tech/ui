import { useNativeCheck } from "./use-native-check";
import { useLayoutEffect, type ComponentPropsWithRef, type ReactNode } from "react";
import { Choice, choiceInput } from "./choice";

interface CheckboxOwnProps {
  /** Show a mixed selection using the native indeterminate property. */
  indeterminate?: boolean;
  /** Flag the input as invalid and use the error role. */
  error?: boolean;
  /** Target diameter. The visible box stays 18 px. */
  targetSize?: "default" | "touch";
  /** Omit for a standalone box with an accessible name. */
  children?: ReactNode;
}

export type CheckboxProps = CheckboxOwnProps & Omit<ComponentPropsWithRef<"input">, keyof CheckboxOwnProps | "type">;

export function Checkbox({
  indeterminate = false, error = false, disabled = false, targetSize = "default",
  className, children, ref, ...rest
}: CheckboxProps) {
  const {inputRef, selected, change} = useNativeCheck(ref, rest);
  // Browsers clear this property on activation. Sync it again on each render.
  useLayoutEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate;
  });
  return (
    <Choice type="checkbox" className={className} targetSize={targetSize} error={error} disabled={disabled}
      selected={indeterminate || selected}
      input={<input aria-invalid={error || undefined} {...rest}
        ref={inputRef}
        onChange={change}
        type="checkbox" disabled={disabled} className={choiceInput}/>}>
      {children}
    </Choice>
  );
}
