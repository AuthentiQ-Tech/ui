import { ChevronDownIcon } from "@authentiq-tech/icons";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "../lib/cn";

/**
 * Exposed dropdown. There is no single select token file. The field follows the
 * outlined text field, and the menu uses surface-container.
 */

export interface SelectItem {
  /** Value reported to onValueChange. */
  value: string;
  /** Visible label. */
  label: string;
  /** Removes the option from selection. */
  disabled?: boolean;
}

export interface SelectProps {
  /** Name of the field. */
  label: string;
  /** Options, in order. */
  items: readonly SelectItem[];
  /** Selected value. */
  value: string;
  /** Called with the next value. */
  onValueChange: (value: string) => void;
  /** Blocks the control. */
  disabled?: boolean;
  className?: string;
}

export function Select({ label, items, value, onValueChange, disabled = false, className }: SelectProps) {
  const fieldId = useId();
  const listId = useId();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const selected = items.find((item) => item.value === value);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  function choose(next: string) {
    onValueChange(next);
    setOpen(false);
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (disabled) return;
    const enabled = items.filter((item) => item.disabled !== true);
    const index = enabled.findIndex((item) => item.value === value);
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      const next = enabled[(index + direction + enabled.length) % enabled.length];
      if (next) onValueChange(next.value);
      setOpen(true);
    } else if (event.key === "Escape") setOpen(false);
    else if (event.key === "Enter" || event.key === " ") setOpen((current) => !current);
  }

  return (
    <div ref={rootRef} className={cn("relative w-full min-w-60", className)}>
      <button
        type="button"
        id={fieldId}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        className={cn(
          "focus-ring flex h-14 w-full items-center justify-between rounded-extra-small border border-outline bg-transparent px-4 text-body-large text-on-surface",
          "hover:border-on-surface",
          disabled && "border-on-surface/12 text-on-surface/38",
        )}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={onKeyDown}
      >
        <span className="flex flex-col items-start">
          <span className="text-body-small text-on-surface-variant">{label}</span>
          <span>{selected?.label ?? label}</span>
        </span>
        <ChevronDownIcon className="size-6 text-on-surface-variant" />
      </button>
      {open ? (
        <ul
          id={listId}
          role="listbox"
          aria-labelledby={fieldId}
          className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-extra-small bg-surface-container py-2 shadow-level2"
        >
          {items.map((item) => (
            <li key={item.value} role="presentation">
              <button
                type="button"
                role="option"
                aria-selected={item.value === value}
                disabled={item.disabled === true}
                className={cn(
                  "flex h-12 w-full items-center px-4 text-body-large text-on-surface",
                  item.value === value && "bg-secondary-container text-on-secondary-container",
                  "hover:bg-surface-container-highest disabled:text-on-surface/38",
                )}
                onClick={() => choose(item.value)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
