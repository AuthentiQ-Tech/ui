import { useId, useMemo, useState } from "react";
import { cn } from "../lib/cn";

/**
 * Filterable list. There is no M3 combobox token. The field follows the outlined
 * text field, and the menu uses surface-container.
 */

export interface ComboboxItem {
  /** Value reported when the option is chosen. */
  value: string;
  /** Visible label. The field filters on this text. */
  label: string;
}

export interface ComboboxProps {
  /** Name of the field. */
  label: string;
  /** Options to filter. */
  items: readonly ComboboxItem[];
  /** Selected value. */
  value: string;
  /** Called with the chosen value. */
  onValueChange: (value: string) => void;
  /** Blocks the field. */
  disabled?: boolean;
  className?: string;
}

export function Combobox({ label, items, value, onValueChange, disabled = false, className }: ComboboxProps) {
  const fieldId = useId();
  const listId = useId();
  const selected = items.find((item) => item.value === value);
  const [query, setQuery] = useState(selected?.label ?? "");
  const [open, setOpen] = useState(false);
  const matches = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (needle.length === 0) return items;
    return items.filter((item) => item.label.toLowerCase().includes(needle));
  }, [items, query]);

  return (
    <div className={cn("relative w-full min-w-60", className)}>
      <label htmlFor={fieldId} className="sr-only">
        {label}
      </label>
      <input
        id={fieldId}
        role="combobox"
        disabled={disabled}
        aria-expanded={open}
        aria-controls={listId}
        aria-autocomplete="list"
        value={query}
        placeholder={label}
        className={cn(
          "focus-ring h-14 w-full rounded-extra-small border border-outline bg-transparent px-4 text-body-large text-on-surface",
          "placeholder:text-on-surface-variant hover:border-on-surface focus:border-primary",
          "disabled:border-on-surface/12 disabled:text-on-surface/38",
        )}
        onChange={(event) => {
          setQuery(event.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(event) => {
          if (event.key === "Escape") setOpen(false);
          if (event.key === "Enter" && matches[0]) {
            event.preventDefault();
            onValueChange(matches[0].value);
            setQuery(matches[0].label);
            setOpen(false);
          }
        }}
      />
      {open && matches.length > 0 ? (
        <ul id={listId} role="listbox" className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-extra-small bg-surface-container py-2 shadow-level2">
          {matches.map((item) => (
            <li key={item.value} role="presentation">
              <button
                type="button"
                role="option"
                aria-selected={item.value === value}
                className={cn(
                  "flex h-12 w-full items-center px-4 text-body-large text-on-surface hover:bg-surface-container-highest",
                  item.value === value && "bg-secondary-container text-on-secondary-container",
                )}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  onValueChange(item.value);
                  setQuery(item.label);
                  setOpen(false);
                }}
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
