import { ChevronDownIcon } from "@authentiq-tech/icons";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "../lib/cn";
import { Button, type ButtonProps } from "./button";
import { ButtonGroup } from "./button-group";
import { MenuPopup, type MenuItem } from "./menu";

const splitVariants = cva("aq-split", {
  variants: {
    size: { xs: "aq-split-xs", sm: "aq-split-sm", md: "aq-split-md", lg: "aq-split-lg", xl: "aq-split-xl" },
  },
  defaultVariants: { size: "sm" },
});

export interface SplitButtonProps extends Omit<ComponentPropsWithRef<"div">, "children" | "onClick" | "onSelect"> {
  /** Primary action label. */
  label: string;
  /** Run the primary action without opening the menu. */
  onClick: () => void;
  /** Alternate commands. An empty list disables the chevron. */
  items: readonly MenuItem[];
  /** Called with the selected alternate value. */
  onSelect: (value: string) => void;
  /** Emphasis shared by both targets. */
  variant?: Exclude<ButtonProps["variant"], "text" | undefined>;
  /** Height of both controls. */
  size?: NonNullable<VariantProps<typeof splitVariants>["size"]>;
  /** Optional icon before the label. */
  leadingIcon?: ReactNode;
  /** Disable both halves. */
  disabled?: boolean;
  /** Disable just the primary action. */
  primaryDisabled?: boolean;
  /** Localized accessible name for the chevron. */
  menuLabel?: string;
}

export function SplitButton({
  label, onClick, items, onSelect, className, variant = "filled", size = "sm", disabled = false,
  primaryDisabled = false, leadingIcon, menuLabel, ...rest
}: SplitButtonProps) {
  const inactive = disabled || items.length === 0;
  return (
    <ButtonGroup aria-label={label} {...rest} data-disabled={disabled || undefined}
      className={cn(splitVariants({size}), className)}>
      <Button size={size} variant={variant} leadingIcon={leadingIcon} disabled={disabled || primaryDisabled} onClick={onClick}>
        {label}
      </Button>
      <MenuPopup items={items} onSelect={onSelect} align="end" disabled={inactive}>
        <Button aria-label={menuLabel ?? `${label} menu`} size={size} variant={variant} disabled={inactive}>
          <ChevronDownIcon className="aq-chevron" animate={false}/>
        </Button>
      </MenuPopup>
    </ButtonGroup>
  );
}
