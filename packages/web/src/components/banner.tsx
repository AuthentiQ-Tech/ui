import type { ReactNode } from "react";
import { cn } from "../lib/cn";

/**
 * A page-level message. There is no single banner token. Info uses
 * surface-container. Success, warning, and error use their container roles.
 */

const tones = {
  info: "bg-surface-container text-on-surface",
  success: "bg-success-container text-on-success-container",
  warning: "bg-warning-container text-on-warning-container",
  error: "bg-error-container text-on-error-container",
} as const;

export interface BannerProps {
  /** Severity. */
  tone?: keyof typeof tones;
  /** The message. */
  children: ReactNode;
  /** Optional action at the end. */
  action?: ReactNode;
  className?: string;
}

export function Banner({ tone = "info", children, action, className }: BannerProps) {
  return (
    <div role="status" className={cn("flex items-center gap-4 rounded-large px-4 py-3 text-body-medium", tones[tone], className)}>
      <p className="min-w-0 flex-1">{children}</p>
      {action}
    </div>
  );
}
