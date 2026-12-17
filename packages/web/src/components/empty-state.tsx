import type { ReactNode } from "react";
import { cn } from "../lib/cn";

/**
 * A quiet block for a list or panel with nothing to show. The media slot
 * takes an illustration from @authentiq-tech/icons/illustrations.
 */

export interface EmptyStateProps {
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

export function EmptyState({ media, title, supporting, action, className }: EmptyStateProps) {
  return (
    <div className={cn("flex flex-col items-center gap-4 px-6 py-10 text-center", className)}>
      {media ? <div className="text-on-surface-variant [&_.aq-illustration]:w-40">{media}</div> : null}
      <div className="flex flex-col gap-1">
        <p className="text-title-medium text-on-surface">{title}</p>
        {supporting ? <p className="text-body-medium text-on-surface-variant">{supporting}</p> : null}
      </div>
      {action}
    </div>
  );
}
