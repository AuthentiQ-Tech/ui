import { ScrollView } from "./scroll-view";
import { useNavigationLayout } from "../lib/use-navigation-layout";
import type { ReactNode } from "react";
import { ButtonMarkRipple } from "./ripple";
import { cn } from "../lib/cn";

/**
 * Collapsed navigation rail. NavigationRailCollapsedTokens: surface, width 96, top space 44.
 * The active indicator is secondary-container, corner full. The selected item can show a filled icon.
 */

export interface NavigationRailItem {
  value: string;
  label: string;
  icon: ReactNode;
  disabled?: boolean;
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
  const rail = useNavigationLayout<HTMLElement>("vertical");
  return (
    <ScrollView.Viewport axis="vertical">
      <nav ref={rail} aria-label={label} className={cn("relative flex min-h-0 w-24 shrink-0 flex-col items-center gap-1 pt-11", className)}>
        {header ? <div className="mb-2 shrink-0">{header}</div> : null}
        {items.map((item) => {
          const selected = item.value === value;
          return (
            <button
              key={item.value}
              type="button"
              aria-current={selected ? "page" : undefined}
              disabled={item.disabled}
              data-disabled={item.disabled ? "" : undefined}
              data-selected={selected ? "" : undefined}
              className="aq-rail-item flex h-16 w-full shrink-0 cursor-pointer flex-col items-center justify-center disabled:cursor-default"
              onClick={() => onValueChange(item.value)}
            >
              <span aria-hidden="true" className="aq-rail-target relative isolate grid h-8 w-14 place-items-center rounded-full [&_svg]:size-6">
                <span className="aq-nav-mark absolute inset-0 -z-10 rounded-full bg-secondary-container"/>
                <ButtonMarkRipple disabled={!!item.disabled}/>
                {item.selectedIcon ? (
                  <>
                    <span className="aq-rail-glyph col-start-1 row-start-1">{item.icon}</span>
                    <span className="aq-rail-glyph col-start-1 row-start-1">{item.selectedIcon}</span>
                  </>
                ) : item.icon}
              </span>
              <span dir="auto" title={item.label} className="max-w-full truncate px-1 text-label-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </ScrollView.Viewport>
  );
}
