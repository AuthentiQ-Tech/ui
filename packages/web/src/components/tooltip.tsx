import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import type { ReactNode } from "react";
import { cn } from "../lib/cn";

/**
 * M3 tooltip. PlainTooltipTokens: inverse surface, extra-small corner, body-small.
 * RichTooltipTokens: surface-container, medium corner, level 2, title-small and body-medium.
 */

interface TooltipBase {
  /** The control the tip describes. One element that accepts a ref. */
  children: ReactNode;
  /** Forces the tip open. */
  open?: boolean;
  /** Called when the tip opens or closes. */
  onOpenChange?: (open: boolean) => void;
}

export type TooltipProps = TooltipBase &
  (
    | {
        /** Short hint. */
        variant?: "plain";
        /** Tip text. */
        content: ReactNode;
      }
    | {
        /** Titled tip with optional action. */
        variant: "rich";
        /** Title of the tip. */
        title: string;
        /** Body of the tip. */
        content: ReactNode;
        /** Action under the body. */
        action?: ReactNode;
      }
  );

export function Tooltip({ children, open, onOpenChange, content, ...rest }: TooltipProps) {
  const rich = rest.variant === "rich";
  return (
    <TooltipPrimitive.Provider delayDuration={400}>
      <TooltipPrimitive.Root open={open} onOpenChange={onOpenChange}>
        <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
        <TooltipPrimitive.Portal>
          <TooltipPrimitive.Content
            sideOffset={4}
            className={cn(
              "z-10 max-w-80",
              rich
                ? "rounded-medium bg-surface-container p-4 text-on-surface-variant shadow-level2"
                : "min-h-6 min-w-10 rounded-extra-small bg-inverse-surface px-2 py-1 text-body-small text-inverse-on-surface",
            )}
          >
            {rich ? (
              <span className="flex flex-col gap-1">
                <span className="text-title-small">{rest.title}</span>
                <span className="text-body-medium">{content}</span>
                {rest.action ? <span className="text-label-large text-primary">{rest.action}</span> : null}
              </span>
            ) : (
              content
            )}
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  );
}
