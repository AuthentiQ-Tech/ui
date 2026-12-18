import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "../lib/cn";

/**
 * A quiet block for a list or panel with nothing to show. The media slot
 * takes an illustration from @authentiq-tech/icons/illustrations.
 */

export interface EmptyStateProps extends Omit<ComponentPropsWithRef<"div">, "title" | "children"> {
  /** Illustration or icon. */
  media?: ReactNode;
  /** Short title. */
  title: string;
  /** One sentence of help. */
  supporting?: string;
  /** The next action. */
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ media, title, supporting, action, className, ...rest }: EmptyStateProps) {
  return (
    <div {...rest} className={cn("aq-empty flex min-w-0 wrap-anywhere compact:gap-3 compact:px-3 compact:py-5 flex-col items-center gap-4 px-6 py-10 text-center", className)}>
      {media ? <div className="aq-empty-media max-w-full text-on-surface-variant [&_.aq-illustration]:w-40 [&_svg]:max-w-full compact:[&_.aq-illustration]:w-24">{media}</div> : null}
      <div className="flex w-full max-w-sm flex-col gap-1 text-balance">
        <p dir="auto" className="text-title-medium text-on-surface">{title}</p>
        {supporting ? <p dir="auto" className="text-body-medium text-on-surface-variant">{supporting}</p> : null}
      </div>
      {action}
    </div>
  );
}
