import { ScrollView } from "./scroll-view";
import { useNavigationLayout } from "../lib/use-navigation-layout";
import type { ReactNode, KeyboardEvent } from "react";
import { Ripple } from "./ripple";
import { cn } from "../lib/cn";

/**
 * Primary navigation tabs. PrimaryNavigationTabTokens: height 48, label title-small,
 * active primary, inactive on-surface-variant, indicator primary.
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

  const list = useNavigationLayout<HTMLDivElement>("horizontal");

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
    <ScrollView.Viewport axis="horizontal">
      <div
        ref={list}
        role="tablist"
        aria-label={label}
        aria-orientation="horizontal"
        className={cn("relative flex min-w-0", className)}
        onKeyDown={onKeyDown}
      >
        {items.map((item) => {
          const selected = item.value === value && !item.disabled;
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
                "aq-tab state-layer focus-ring inline-flex h-12 shrink-0 cursor-pointer items-center gap-2 rounded-small text-title-small",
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
            </button>
          );
        })}
        {current?.value === value && (
          <span aria-hidden="true" className="aq-tab-line pointer-events-none absolute bottom-1.5">
            <span className="aq-nav-mark mx-3 block h-full rounded-full bg-primary" />
          </span>
        )}
      </div>
    </ScrollView.Viewport>
  );
}
