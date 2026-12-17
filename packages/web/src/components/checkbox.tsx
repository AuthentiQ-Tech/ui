import { CheckIcon, IndeterminateIcon } from "@authentiq-tech/icons";
import { useEffect, useRef, type ComponentPropsWithRef, type ReactNode } from "react";
import { cn } from "../lib/cn";

/**
 * M3 checkbox. CheckboxTokens: 18dp box, 2dp corner (rounded-extra-small is the
 * nearest shape), 40dp state layer, 2dp outline.
 */

interface CheckboxOwnProps {
  /** Draws a dash instead of a check. Sets the indeterminate DOM property. */
  indeterminate?: boolean;
  /** Uses the error color for the box. */
  error?: boolean;
  /** Label beside the box. */
  children?: ReactNode;
}

export type CheckboxProps = CheckboxOwnProps & Omit<ComponentPropsWithRef<"input">, keyof CheckboxOwnProps | "type">;

export function Checkbox({
  indeterminate = false,
  error = false,
  disabled = false,
  className,
  children,
  ref,
  ...rest
}: CheckboxProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <label
      className={cn(
        "group inline-flex w-fit items-center gap-3 text-body-large text-on-surface",
        "data-disabled:text-on-surface/38",
        className,
      )}
      data-error={error ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
    >
      <span className="relative grid size-10 place-items-center">
        <input
          {...rest}
          ref={(node) => {
            inputRef.current = node;
            if (typeof ref === "function") ref(node);
            else if (ref) ref.current = node;
            if (node) node.indeterminate = indeterminate;
          }}
          type="checkbox"
          disabled={disabled}
          className="peer sr-only"
        />
        <span aria-hidden="true" className="state-layer absolute size-10 rounded-full peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-secondary" />
        <span
          aria-hidden="true"
          className={cn(
            "size-4.5 rounded-extra-small border-2 border-on-surface-variant",
            "peer-checked:border-transparent peer-checked:bg-primary",
            "peer-indeterminate:border-transparent peer-indeterminate:bg-primary",
            "peer-disabled:border-on-surface/38",
            "peer-checked:peer-disabled:bg-on-surface/38 peer-indeterminate:peer-disabled:bg-on-surface/38",
            "group-data-error:border-error",
            "peer-checked:group-data-error:bg-error peer-indeterminate:group-data-error:bg-error",
          )}
        />
        <CheckIcon
          animate={false}
          aria-hidden="true"
          className="pointer-events-none invisible absolute size-4.5 text-on-primary peer-checked:visible peer-indeterminate:invisible peer-disabled:text-surface"
        />
        <IndeterminateIcon
          aria-hidden="true"
          className="pointer-events-none invisible absolute size-4.5 text-on-primary peer-indeterminate:visible peer-disabled:text-surface"
        />
      </span>
      {children}
    </label>
  );
}
