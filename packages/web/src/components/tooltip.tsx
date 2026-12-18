import { ScrollView } from "./scroll-view";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import * as Popover from "@radix-ui/react-popover";
import { hint } from "@authentiq-tech/tokens/meta";
import { cva } from "class-variance-authority";
import { useCallback, useState, type ReactNode } from "react";
import { cn } from "../lib/cn";

/**
 * M3 tooltip. PlainTooltipTokens: inverse surface, extra-small corner, body-small.
 * RichTooltipTokens: surface-container, medium corner, level 2, title-small and body-medium.
 */

interface TooltipBase {
  /** The control the tip describes. One element that accepts a ref. */
  children: ReactNode;
  /** Preferred side before viewport collision handling. */
  side?: "top" | "right" | "bottom" | "left";
  /** Compact reduces padding around the same text. */
  size?: "compact" | "default";
  /** Use opaque rich help over a moving backdrop. */
  solid?: boolean;
  /** Forces the tip open. */
  open?: boolean;
  /** Called when the tip opens or closes. */
  onOpenChange?: (open: boolean) => void;
}

export type TooltipProps = TooltipBase &
  (
    | {
        /** Plain hint or titled rich help. */
        variant?: "plain";
        title?: never;
        action?: never;
        /** Tip text. */
        content: ReactNode;
      }
    | {
        /** Titled tip with optional action. */
        variant: "rich";
        /** Required for rich tips only. */
        title: string;
        /** Body of the tip. */
        content: ReactNode;
        /** A focusable action opens rich help as a dialog. */
        action?: ReactNode;
      }
  );

export const tooltipVariants = cva("aq-tip z-50", {
  variants: {
    variant: {
      plain: "min-w-10 rounded-extra-small bg-inverse-surface text-body-small text-inverse-on-surface",
      rich: "aq-paper rounded-medium text-on-surface-variant",
    },
    size: { compact: "", default: "" },
  },
  compoundVariants: [
    { variant: "plain", size: "default", className: "min-h-6 px-2 py-1" },
    { variant: "plain", size: "compact", className: "min-h-5 px-1.5 py-0.5" },
    { variant: "rich", size: "default", className: "p-4" },
    { variant: "rich", size: "compact", className: "p-3" },
  ],
  defaultVariants: { variant: "plain", size: "default" },
});

export function Tooltip({ children, open, onOpenChange, content, side = "top", size = "default", solid, ...rest }: TooltipProps) {
  const rich = rest.variant === "rich";
  const [container, setContainer] = useState<HTMLElement | null>(null);
  const anchor = useCallback((node: HTMLElement | null) => {
    const scope = node?.closest<HTMLElement>("[data-theme], [data-tenant]");
    setContainer(scope && scope !== node?.ownerDocument.documentElement ? scope : null);
  }, []);
  const options = {
    side, sideOffset: hint.offset, collisionPadding: hint.viewportInset,
    "data-raised": rich ? "" : undefined,
    "data-solid": solid ? "" : undefined,
    className: cn(tooltipVariants({ variant: rest.variant ?? "plain", size })),
  };
  const title = rich && <span className="text-title-small text-on-surface">{rest.title}</span>;
  const description = <span className="text-body-medium">{content}</span>;
  const stack = "flex flex-col items-start gap-1";

  // Focusable help needs its own focus scope. Passive descriptions stay on the trigger.
  if (rich && rest.action) {
    return (
      <Popover.Root open={open} onOpenChange={onOpenChange}>
        <Popover.Trigger asChild ref={anchor}>{children}</Popover.Trigger>
        <Popover.Portal container={container}>
          <Popover.Content {...options}>
            <ScrollView role="presentation" aria-label={rest.title} tabIndex={-1} className="aq-tip-scroll" contentClassName={stack}>
              <Popover.Title asChild>{title}</Popover.Title>
              <Popover.Description asChild>{description}</Popover.Description>
              <div className="mt-1 text-label-large text-primary">{rest.action}</div>
            </ScrollView>
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    );
  }
  return (
    <TooltipPrimitive.Provider delayDuration={hint.delay}>
      <TooltipPrimitive.Root open={open} onOpenChange={onOpenChange}>
        <TooltipPrimitive.Trigger asChild ref={anchor}>{children}</TooltipPrimitive.Trigger>
        <TooltipPrimitive.Portal container={container}>
          <TooltipPrimitive.Content {...options}>
            <ScrollView.Viewport axis="vertical">
              <span className="aq-tip-scroll block">{rich ? <span className={stack}>{title}{description}</span> : content}</span>
            </ScrollView.Viewport>
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  );
}
