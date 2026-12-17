import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { cn } from "../lib/cn";

/**
 * M3 menu. MenuTokens: surface-container, corner extra-small, elevation level 2.
 * Items use the 48 list height. The menu token file does not set an item height.
 */

export interface MenuItem {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface MenuProps {
  /** Name of the trigger. */
  label: string;
  items: readonly MenuItem[];
  /** Called with the item value. */
  onSelect: (value: string) => void;
  /** Replaces the text trigger. The label stays the accessible name. */
  trigger?: ReactNode;
  className?: string;
}

export function MenuPanel({
  id,
  label,
  items,
  onSelect,
  onClose,
}: {
  id: string;
  label: string;
  items: readonly MenuItem[];
  onSelect: (value: string) => void;
  onClose: () => void;
}) {
  return (
    <ul id={id} role="menu" aria-label={label} className="absolute start-0 top-full z-10 mt-1 min-w-48 rounded-extra-small bg-surface-container py-2 shadow-level2">
      {items.map((item) => (
        <li key={item.value} role="presentation">
          <button
            type="button"
            role="menuitem"
            disabled={item.disabled}
            className="focus-ring flex min-h-12 w-full items-center px-3 text-start text-body-large text-on-surface disabled:text-on-surface/38"
            onClick={() => {
              if (item.disabled) return;
              onSelect(item.value);
              onClose();
            }}
          >
            {item.label}
          </button>
        </li>
      ))}
    </ul>
  );
}

export function Menu({ label, items, onSelect, trigger, className }: MenuProps) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={cn("relative inline-flex w-fit", className)}>
      <button
        type="button"
        className={cn("focus-ring", trigger ? undefined : "state-layer inline-flex h-10 items-center rounded-full bg-secondary-container px-4 text-label-large text-on-secondary-container")}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        {...(trigger ? { "aria-label": label } : {})}
        onClick={() => setOpen((value) => !value)}
      >
        {trigger ?? label}
      </button>
      {open ? <MenuPanel id={menuId} label={label} items={items} onSelect={onSelect} onClose={() => setOpen(false)} /> : null}
    </div>
  );
}
