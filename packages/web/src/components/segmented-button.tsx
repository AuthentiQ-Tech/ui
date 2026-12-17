import { CheckIcon } from "@authentiq-tech/icons";
import { useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "../lib/cn";
import { Ripple } from "./ripple";

/**
 * M3 outlined segmented button.
 * Spec: OutlinedSegmentedButtonTokens. Height 40, full shape, 1dp outline,
 * selected container secondary-container.
 */

export interface SegmentedButtonItem {
  /** Value reported to onValueChange. */
  value: string;
  /** Visible label. */
  label: string;
  /** Optional leading icon. A check replaces it while selected. */
  icon?: ReactNode;
  /** Removes the segment from keyboard movement. */
  disabled?: boolean;
}

interface SegmentedButtonBase {
  /** Name of the set, announced with the group. */
  "aria-label": string;
  /** Segments, in order. */
  items: readonly SegmentedButtonItem[];
  /** Disables every segment. */
  disabled?: boolean;
  className?: string;
}

export type SegmentedButtonProps = SegmentedButtonBase &
  (
    | {
        /** One segment stays selected. */
        selection: "single";
        /** Selected value. */
        value: string;
        /** Called with the next value. Arrow keys and clicks both call this. */
        onValueChange: (value: string) => void;
      }
    | {
        /** Each segment toggles on its own. */
        selection: "multiple";
        /** Selected values. */
        value: readonly string[];
        /** Called with the next list. */
        onValueChange: (value: string[]) => void;
      }
  );

function isSelected(props: SegmentedButtonProps, itemValue: string): boolean {
  return props.selection === "single" ? props.value === itemValue : props.value.includes(itemValue);
}

export function SegmentedButton(props: SegmentedButtonProps) {
  const { items, disabled = false, className, selection } = props;
  const [focusValue, setFocusValue] = useState<string | undefined>(undefined);
  const label = props["aria-label"];

  const enabled = items.filter((item) => !item.disabled && !disabled);
  const selectedTab =
    selection === "single" && enabled.some((item) => item.value === props.value)
      ? props.value
      : selection === "multiple" && focusValue && enabled.some((item) => item.value === focusValue)
        ? focusValue
        : enabled.find((item) => isSelected(props, item.value))?.value ?? enabled[0]?.value;

  function activate(itemValue: string) {
    if (disabled || items.find((item) => item.value === itemValue)?.disabled) return;
    if (props.selection === "single") {
      if (props.value !== itemValue) props.onValueChange(itemValue);
      return;
    }
    const next = props.value.includes(itemValue)
      ? props.value.filter((entry) => entry !== itemValue)
      : [...props.value, itemValue];
    props.onValueChange(next);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"].includes(event.key)) return;
    const buttons = [...event.currentTarget.querySelectorAll<HTMLButtonElement>("button:not(:disabled)")];
    if (buttons.length === 0) return;
    event.preventDefault();
    const current = buttons.findIndex((button) => button === document.activeElement);
    let nextIndex = 0;
    if (event.key === "End") nextIndex = buttons.length - 1;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = current <= 0 ? buttons.length - 1 : current - 1;
    else if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = current < 0 ? 0 : (current + 1) % buttons.length;
    const next = buttons[nextIndex];
    const nextValue = next?.dataset.value;
    if (!next || !nextValue) return;
    next.focus();
    if (selection === "single") activate(nextValue);
    else setFocusValue(nextValue);
  }

  return (
    <div
      role={selection === "single" ? "radiogroup" : "group"}
      aria-label={label}
      data-disabled={disabled ? "" : undefined}
      className={cn(
        "inline-flex h-10 w-fit items-stretch self-start rounded-full border border-outline",
        "data-disabled:border-on-surface/12",
        className,
      )}
      onKeyDown={onKeyDown}
    >
      {items.map((item) => {
        const selected = isSelected(props, item.value);
        const itemDisabled = disabled || item.disabled === true;
        return (
          <button
            key={item.value}
            type="button"
            role={selection === "single" ? "radio" : undefined}
            aria-checked={selection === "single" ? selected : undefined}
            aria-pressed={selection === "multiple" ? selected : undefined}
            data-value={item.value}
            data-selected={selected ? "" : undefined}
            data-disabled={itemDisabled ? "" : undefined}
            disabled={itemDisabled}
            tabIndex={item.value === selectedTab ? 0 : -1}
            className={cn(
              "state-layer focus-ring inline-flex items-center justify-center gap-2 px-4 text-label-large whitespace-nowrap",
              "border-s border-outline first:rounded-s-full first:border-s-0 last:rounded-e-full",
              "[&_svg]:size-5",
              selected ? "bg-secondary-container text-on-secondary-container" : "bg-transparent text-on-surface",
              "data-disabled:text-on-surface/38",
            )}
            onClick={() => activate(item.value)}
          >
            <Ripple disabled={itemDisabled} />
            {selected ? <CheckIcon animate={false} /> : item.icon}
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
