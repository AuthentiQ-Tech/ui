import { useLayoutEffect, useRef, type ReactNode, type KeyboardEvent } from "react";
import { Ripple } from "./ripple";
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
  icon?: ReactNode;
  panelId?: string;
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
  const current = items.find(item => item.value === value && !item.disabled) ?? items.find(item => !item.disabled);

  const list = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const strip = list.current;
    const tab = strip?.querySelector<HTMLElement>('[tabindex="0"]');
    if (!strip || !tab || strip.scrollWidth <= strip.clientWidth) return;
    const bounds = strip.getBoundingClientRect();
    const target = tab.getBoundingClientRect();
    strip.scrollLeft += Math.min(0, target.left - bounds.left) + Math.max(0, target.right - bounds.right);
  });

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const enabled = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]:enabled'));
    const index = enabled.indexOf(event.target as HTMLButtonElement);
    if (index < 0) return;
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
    let next: number;
    switch (event.key) {
      case "Home": next = 0; break;
      case "End": next = enabled.length - 1; break;
      case "ArrowRight": next = index + (rtl ? -1 : 1); break;
      case "ArrowLeft": next = index + (rtl ? 1 : -1); break;
      case "ArrowDown": next = index + 1; break;
      case "ArrowUp": next = index - 1; break;
      default: return;
    }
    event.preventDefault();
    const target = enabled[(next + enabled.length) % enabled.length];
    target?.focus();
    if (target?.dataset.value !== undefined) onValueChange(target.dataset.value);
  }

  return (
    <div
      ref={list}
      role="tablist"
      aria-label={label}
      aria-orientation="horizontal"
      className={cn("flex min-w-0 overflow-x-auto", className)}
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
            aria-controls={item.panelId}
            data-selected={selected ? "" : undefined}
            data-disabled={item.disabled ? "" : undefined}
            tabIndex={item === current ? 0 : -1}
            disabled={item.disabled}
            className={cn(
              "aq-tab state-layer focus-ring inline-flex h-12 max-w-full shrink-0 cursor-pointer items-center gap-2 rounded-small text-title-small",
              selected ? "text-primary" : "text-on-surface-variant",
              "disabled:pointer-events-none disabled:text-on-surface/38",
            )}
            onClick={() => {
              if (!item.disabled) onValueChange(item.value);
            }}
          >
            <Ripple disabled={!!item.disabled}/>
            {item.icon && <span aria-hidden="true" className="shrink-0 [&_svg]:size-6">{item.icon}</span>}
            <span className="truncate" dir="auto" title={item.label}>{item.label}</span>
            <span aria-hidden="true" className="aq-nav-mark absolute inset-x-3 bottom-1.5 h-1 rounded-full bg-primary" />
          </button>
        );
      })}
    </div>
  );
}
