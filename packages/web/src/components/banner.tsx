import { ErrorIcon, InfoIcon, SuccessIcon, WarningIcon } from "@authentiq-tech/icons";
import { cva } from "class-variance-authority";
import type { ComponentPropsWithRef, ReactNode } from "react";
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

const marks = { info: InfoIcon, success: SuccessIcon, warning: WarningIcon, error: ErrorIcon };
const banner = cva(
  "aq-banner flex flex-wrap items-center gap-3 rounded-large px-4 py-3 text-body-medium compact:gap-2 compact:px-3 compact:py-2",
  { variants: { tone: tones } },
);

export interface BannerProps extends ComponentPropsWithRef<"div"> {
  /** Severity. */
  tone?: keyof typeof tones;
  /** The message. */
  children: ReactNode;
  /** Optional action at the end. */
  action?: ReactNode;
  className?: string;
}

export function Banner({ tone = "info", children, action, className, ...rest }: BannerProps) {
  const Mark = marks[tone];
  return (
    <div {...rest} data-tone={tone} role="status" className={cn(banner({ tone }), className)}>
      <div className="flex min-w-0 flex-1 basis-40 items-start gap-2">
        <Mark animate={false} aria-hidden="true" className="size-5 shrink-0" />
        <p dir="auto" className="min-w-0 wrap-anywhere">{children}</p>
      </div>
      {action != null && action !== false && <div className="ms-auto min-w-0 max-w-full">{action}</div>}
    </div>
  );
}
