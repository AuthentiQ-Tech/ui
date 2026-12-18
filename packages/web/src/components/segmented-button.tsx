import { CheckIcon } from "@authentiq-tech/icons";
import { useState, type ComponentPropsWithRef, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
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

interface SegmentedButtonBase extends Omit<ComponentPropsWithRef<"div">, "children" | "onChange" | "role"> {
  /** Name of the set, announced with the group. */
  "aria-label": string;
  /** Segments, in order. */
  items: readonly SegmentedButtonItem[];
  /** Disables every segment. */
  disabled?: boolean;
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
  const { items, disabled = false, className, selection, value, onValueChange, onKeyDown: onKey, style, ...rest } = props;
  const index = selection === "single" ? items.findIndex(item => item.value === value) : -1;
  const [focusValue, setFocusValue] = useState<string | undefined>(undefined);

  const enabled = items.filter((item) => !item.disabled && !disabled);
  const selectedTab =
    selection === "single" && enabled.some((item) => item.value === props.value)
      ? props.value
      : selection === "multiple" && focusValue && enabled.some((item) => item.value === focusValue)
        ? focusValue
        : enabled.find((item) => isSelected(props, item.value))?.value ?? enabled[0]?.value;

  function activate(itemValue: string) {
    if (disabled || items.find((item) => item.value === itemValue)?.disabled) return;
    if (selection === "single") {
      if (value !== itemValue) onValueChange(itemValue);
      return;
    }
    setFocusValue(itemValue);
    const next = value.includes(itemValue)
      ? value.filter((entry) => entry !== itemValue)
      : [...value, itemValue];
    onValueChange(next);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    onKey?.(event);
    if (event.defaultPrevented) return;
    if (!["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"].includes(event.key)) return;
    const buttons = [...event.currentTarget.querySelectorAll<HTMLButtonElement>("button:not(:disabled)")];
    if (buttons.length === 0) return;
    event.preventDefault();
    const current = buttons.findIndex((button) => button === document.activeElement);
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
    const previous = rtl ? "ArrowRight" : "ArrowLeft";
    const following = rtl ? "ArrowLeft" : "ArrowRight";
    let nextIndex = 0;
    if (event.key === "End") nextIndex = buttons.length - 1;
    else if (event.key === previous || event.key === "ArrowUp") nextIndex = current <= 0 ? buttons.length - 1 : current - 1;
    else if (event.key === following || event.key === "ArrowDown") nextIndex = current < 0 ? 0 : (current + 1) % buttons.length;
    const next = buttons[nextIndex];
    const nextValue = next?.dataset.value;
    if (!next || nextValue === undefined) return;
    next.focus();
    if (selection === "single") activate(nextValue);
    else setFocusValue(nextValue);
  }

  return (
    <div
      {...rest}
      role={selection === "single" ? "radiogroup" : "group"}
      style={{ "--aq-count": Math.max(1, items.length), "--aq-index": Math.max(0, index), ...style } as CSSProperties}
      data-indicator={index >= 0 && !items[index]?.disabled && !disabled ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
      className={cn(
        "aq-segments relative isolate inline-grid h-10 w-fit min-w-max grid-flow-col auto-cols-fr items-stretch self-start rounded-full border border-outline-variant",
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
              "aq-segment state-layer focus-ring inline-flex items-center justify-center gap-2 px-3 text-label-large whitespace-nowrap",
              "first:rounded-s-full last:rounded-e-full focus-visible:z-10",
              "[&_svg]:size-4.5",
              selected ? "text-on-secondary-container" : "text-on-surface",
              "data-disabled:text-on-surface/38",
            )}
            onClick={() => activate(item.value)}
          >
            <Ripple disabled={itemDisabled} />
            <span aria-hidden="true" className="aq-segment-icon grid size-4.5 place-items-center">
              <span className="aq-check"><CheckIcon animate={false} /></span>
              {item.icon}
            </span>
            <span className={item.icon ? undefined : "aq-segment-label"}>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
