import { CheckIcon, CloseIcon } from "@authentiq-tech/icons";
import { cva } from "class-variance-authority";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "../lib/cn";
import { ChoiceRipple } from "./ripple";
import { useNativeCheck } from "./use-native-check";

const switchTarget = cva("aq-switch-target relative grid shrink-0 place-items-center rounded-full", {
  variants: { targetSize: { default: "h-10", touch: "h-11" } },
});

interface SwitchOwnProps {
  /** Label beside the track. Supply aria-label if omitted. */
  children?: ReactNode;
  /** Track size. Numeric values retain the native input size attribute. */
  size?: "sm" | "default" | number;
  /** Minimum target height, independent of track size. */
  targetSize?: "default" | "touch";
  /** Show a check when on, optionally paired with a cross when off. */
  icons?: "none" | "selected" | "both";
  /** Boolean callback for settings that take effect immediately. */
  onCheckedChange?: (checked: boolean) => void;
}

export type SwitchProps = SwitchOwnProps & Omit<ComponentPropsWithRef<"input">, keyof SwitchOwnProps | "type" | "role">;

export function Switch({ disabled = false, className, children, ref, size = "default",
  targetSize = "default", icons = "none", onCheckedChange, ...rest }: SwitchProps) {
  const {inputRef, selected, change} = useNativeCheck(ref, rest);
  return (
    <label className={cn("aq-switch inline-flex w-fit max-w-full items-center gap-3 compact:gap-2 text-body-large text-on-surface", className)}
      data-size={size === "sm" ? "sm":"default"} data-icons={icons}
      data-disabled={disabled ? "" : undefined} data-selected={selected ? "" : undefined}>
      <span className={switchTarget({targetSize})}>
        <input {...rest} ref={inputRef} size={typeof size === "number" ? size : undefined}
          type="checkbox" role="switch" disabled={disabled}
          className="absolute inset-0 z-10 size-full cursor-pointer opacity-0 disabled:cursor-default"
          onChange={event => {
            const next = event.currentTarget.checked;
            change(event);
            onCheckedChange?.(next);
          }}/>
        <span aria-hidden="true" className="aq-switch-track w-full rounded-full"/>
        <span aria-hidden="true" className="aq-switch-slide absolute grid place-items-center">
          <span className="aq-switch-halo state-layer absolute! size-10 rounded-full">
            <ChoiceRipple disabled={disabled}/>
          </span>
          <span className="aq-switch-thumb relative grid place-items-center rounded-full">
            <CloseIcon className="aq-switch-off absolute" animate={false}/>
            <CheckIcon className="aq-switch-on absolute" animate={false}/>
          </span>
        </span>
      </span>
      {children != null && <span className="min-w-0 wrap-anywhere">{children}</span>}
    </label>
  );
}
