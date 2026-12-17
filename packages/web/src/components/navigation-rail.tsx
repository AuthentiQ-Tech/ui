import type { ReactNode } from "react";
import { cn } from "../lib/cn";

/**
 * Collapsed navigation rail. NavigationRailCollapsedTokens: surface, width 96, top space 44.
 * The active indicator is secondary-container, corner full. The selected item can show a filled icon.
 */

export interface NavigationRailItem {
  value: string;
  label: string;
  icon: ReactNode;
  /** Filled glyph used while this destination is selected. */
  selectedIcon?: ReactNode;
}

export interface NavigationRailProps {
  /** Names the rail. */
  label: string;
  items: readonly NavigationRailItem[];
  value: string;
  onValueChange: (value: string) => void;
  /** A menu button or FAB above the destinations. */
  header?: ReactNode;
  className?: string;
}

export function NavigationRail({ label, items, value, onValueChange, header, className }: NavigationRailProps) {
  return (
    <nav aria-label={label} className={cn("flex w-24 shrink-0 flex-col items-center gap-1 bg-surface pt-11", className)}>
      {header ? <div className="mb-2">{header}</div> : null}
      {items.map((item) => {
        const selected = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            aria-current={selected ? "page" : undefined}
            className="state-layer focus-ring flex h-16 w-full flex-col items-center justify-center gap-2"
            onClick={() => onValueChange(item.value)}
          >
            <span
              aria-hidden="true"
              className={cn(
                "flex h-8 items-center justify-center rounded-full px-4 [&_svg]:size-6",
                selected ? "bg-secondary-container text-on-secondary-container" : "text-on-surface-variant",
              )}
            >
              {selected && item.selectedIcon ? item.selectedIcon : item.icon}
            </span>
            <span className={cn("text-label-medium", selected ? "text-secondary" : "text-on-surface-variant")}>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
