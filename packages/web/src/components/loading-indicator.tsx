import { SpinnerIcon } from "@authentiq-tech/icons";
import { cn } from "../lib/cn";

/**
 * LoadingIndicatorTokens: 48 container, primary indicator, contained
 * primary-container. The morphing polygon is the loop spinner.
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
        "inline-flex size-12 items-center justify-center rounded-full",
        contained ? "bg-primary-container text-on-primary-container" : "text-primary",
        className,
      )}
    >
      <SpinnerIcon className="size-10" />
    </div>
  );
}
