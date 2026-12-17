import { useEffect, useId, useRef, useState } from "react";
import { ChevronDownIcon } from "@authentiq-tech/icons";
import { cn } from "../lib/cn";
import { Button } from "./button";
import { ButtonGroup } from "./button-group";
import { IconButton } from "./icon-button";
import { MenuPanel, type MenuItem } from "./menu";

/**
 * A primary action plus a menu of related actions. The menu follows MenuTokens.
 */

export interface SplitButtonProps {
  /** Primary action label. */
  label: string;
  /** Primary action. */
  onClick: () => void;
  /** Extra actions in the menu. */
  items: readonly MenuItem[];
  /** Called with the menu item value. */
  onSelect: (value: string) => void;
  className?: string;
}

export function SplitButton({ label, onClick, items, onSelect, className }: SplitButtonProps) {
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
      <ButtonGroup>
        <Button onClick={onClick}>{label}</Button>
        <IconButton
          aria-label={`${label} menu`}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls={menuId}
          variant="filled"
          icon={<ChevronDownIcon className="size-6" />}
          onClick={() => setOpen((value) => !value)}
        />
      </ButtonGroup>
      {open ? (
        <MenuPanel
          id={menuId}
          label={`${label} menu`}
          items={items}
          onSelect={onSelect}
          onClose={() => setOpen(false)}
        />
      ) : null}
    </div>
  );
}
