import { ScrollView } from "./scroll-view";
import { menu } from "@authentiq-tech/tokens/meta";
import * as Dropdown from "@radix-ui/react-dropdown-menu";
import { ChevronDownIcon } from "@authentiq-tech/icons";
import { useEffect, useRef, useState, type ComponentPropsWithRef, type ReactElement, type ReactNode } from "react";
import { cn } from "../lib/cn";
import { Button, type ButtonProps } from "./button";
import { Ripple } from "./ripple";

export interface MenuItem {
  value: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface MenuProps extends Omit<ComponentPropsWithRef<"div">, "children" | "onSelect"> {
  /** Accessible name of the trigger. */
  label: string;
  /** Ordered commands with unique values. */
  items: readonly MenuItem[];
  /** Called with the chosen command value. */
  onSelect: (value: string) => void;
  /** Non-interactive content for a custom trigger, such as a More icon. */
  trigger?: ReactNode;
  /** Trigger size. Menu rows keep their 48 px minimum height. */
  size?: NonNullable<ButtonProps["size"]>;
  /** Prevent opening the menu. */
  disabled?: boolean;
  /** Logical edge of the trigger to align with. */
  align?: "start" | "end";
}

interface PopupProps extends Pick<MenuProps, "items" | "onSelect"> {
  children: ReactElement;
  disabled: boolean;
  align: "start" | "end";
}

/** Shared by both triggers. Portal outside scrolling examples but inside the theme. */
export function MenuPopup({ children, items, onSelect, disabled, align }: PopupProps) {
  const trigger = useRef<HTMLButtonElement>(null);
  const inactive = disabled || items.length === 0;
  const [popup, setPopup] = useState<{
    open: boolean;
    container: HTMLElement | null;
    dir: "ltr" | "rtl";
  }>({open: false, container: null, dir: "ltr"});
  function changeOpen(open: boolean) {
    const anchor = trigger.current;
    if (open && anchor) {
      const scope = anchor.closest<HTMLElement>("[data-theme], [data-tenant]");
      setPopup({open, container: scope === anchor.ownerDocument.documentElement ? null : scope,
        dir: getComputedStyle(anchor).direction === "rtl" ? "rtl" : "ltr"});
    } else {
      setPopup(previous => ({...previous, open: false}));
    }
  }
  useEffect(() => {
    if (inactive && popup.open) changeOpen(false);
  }, [inactive, popup.open]);
  return (
    <Dropdown.Root modal={false} open={popup.open && !inactive} onOpenChange={changeOpen} dir={popup.dir}>
      <Dropdown.Trigger asChild ref={trigger} disabled={inactive}>
        {children}
      </Dropdown.Trigger>
      <Dropdown.Portal container={popup.container}>
        <Dropdown.Content className="aq-menu aq-paper z-50 rounded-large outline-none"
          data-raised="" align={align} sideOffset={menu.offset} collisionPadding={menu.viewportInset} loop>
          <ScrollView role="presentation" aria-label="Commands" tabIndex={-1} className="aq-menu-scroll"
            viewportClassName="overscroll-contain" contentClassName="p-2">
            {items.map(item => (
              <Dropdown.Item asChild key={item.value} textValue={item.label} disabled={item.disabled}
                onSelect={() => onSelect(item.value)}>
                <button type="button" disabled={item.disabled} data-disabled={item.disabled || undefined}
                  className="aq-menu-item state-layer focus-ring flex min-h-12 w-full items-center gap-3 rounded-medium px-3 text-start text-body-large disabled:text-on-surface/38">
                  <Ripple disabled={!!item.disabled} />
                  {item.icon && <span aria-hidden="true" className="inline-flex shrink-0 [&_svg]:size-5">{item.icon}</span>}
                  {item.label}
                </button>
              </Dropdown.Item>
            ))}
          </ScrollView>
        </Dropdown.Content>
      </Dropdown.Portal>
    </Dropdown.Root>
  );
}

export function Menu({ label, items, onSelect, trigger, size = "sm", disabled = false, align = "start", className, ...rest }: MenuProps) {
  const inactive = disabled || items.length === 0;
  return (
    <div {...rest} className={cn("inline-flex w-fit", className)}>
      <MenuPopup items={items} onSelect={onSelect} disabled={inactive} align={align}>
        {trigger != null ?
          <Button aria-label={label} variant="text" size={size} disabled={inactive} className="aq-menu-custom">
            {trigger}
          </Button> :
          <Button variant="tonal" size={size} disabled={inactive} trailingIcon={<ChevronDownIcon className="aq-chevron" animate={false}/>}>
            {label}
          </Button>}
      </MenuPopup>
    </div>
  );
}
