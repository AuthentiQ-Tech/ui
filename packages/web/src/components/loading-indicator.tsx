import { SpinnerIcon } from "@authentiq-tech/icons";
import { cn } from "../lib/cn";

/**
 * LoadingIndicatorTokens: 48 container, primary indicator, contained
 * primary-container. The shared arc rotates inside a fixed slot.
 */

export interface LoadingIndicatorProps {
  /** Accessible name. */
  label?: string;
  /** Draws the 48 primary-container disc behind the spinner. */
  contained?: boolean;
  className?: string;
}

export function LoadingIndicator({ label = "Loading", contained = false, className }: LoadingIndicatorProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className={cn(
        "inline-flex size-12 shrink-0 items-center justify-center rounded-full",
        contained ? "bg-primary-container text-on-primary-container" : "text-primary",
        className,
      )}
    >
      <SpinnerIcon animate={false} className="aq-progress-spin size-10" />
    </div>
  );
}
