import { useRef, type KeyboardEvent } from "react";
import { cn } from "../lib/cn";

/**
 * Primary navigation tabs. PrimaryNavigationTabTokens: height 48, label title-small,
 * active primary, inactive on-surface-variant, indicator primary.
 * The 3dp indicator is drawn at 4 because the spacing scale has no 3 step.
 */

export interface TabItem {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface TabsProps {
  /** Names the tab list. */
  label: string;
  items: readonly TabItem[];
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
}

export function Tabs({ label, items, value, onValueChange, className }: TabsProps) {
  const listRef = useRef<HTMLDivElement>(null);

  function move(next: string) {
    onValueChange(next);
    queueMicrotask(() => {
      listRef.current?.querySelector<HTMLElement>(`[data-value="${next}"]`)?.focus();
    });
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const enabled = items.filter((item) => !item.disabled);
    const index = enabled.findIndex((item) => item.value === value);
    const last = enabled.length - 1;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      const next = enabled[(index + 1) % enabled.length];
      if (next) move(next.value);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      const next = enabled[(index - 1 + enabled.length) % enabled.length];
      if (next) move(next.value);
    } else if (event.key === "Home") {
      event.preventDefault();
      const first = enabled[0];
      if (first) move(first.value);
    } else if (event.key === "End") {
      event.preventDefault();
      const end = enabled[last];
      if (end) move(end.value);
    }
  }

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={label}
      aria-orientation="horizontal"
      className={cn("flex h-12 items-stretch bg-surface", className)}
      onKeyDown={onKeyDown}
    >
      {items.map((item) => {
        const selected = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            data-value={item.value}
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            disabled={item.disabled}
            className={cn(
              "state-layer focus-ring relative inline-flex items-center px-4 text-title-small",
              selected ? "text-primary" : "text-on-surface-variant",
              "disabled:pointer-events-none disabled:text-on-surface/38",
            )}
            onClick={() => {
              if (!item.disabled) onValueChange(item.value);
            }}
          >
            {item.label}
            {selected ? <span className="absolute inset-x-3 bottom-0 h-1 rounded-full bg-primary" /> : null}
          </button>
        );
      })}
    </div>
  );
}
