import { useSyncExternalStore } from "react";
import { cn } from "../lib/cn";

/**
 * M3 snackbar. SnackbarTokens: inverse-surface, inverse-on-surface,
 * inverse-primary action, body-medium, height 48, elevation level 3,
 * corner extra-small. One snack shows at a time. The rest wait.
 */

interface SnackAction {
  label: string;
  onClick: () => void;
}

interface Snack {
  id: number;
  message: string;
  action?: SnackAction;
  timer?: number;
}

export interface ToastOptions {
  /** Action label. Requires onAction. */
  label?: string;
  /** Called when the action is pressed. The snack then closes. */
  onAction?: () => void;
  /** How long the snack stays, in milliseconds. */
  duration?: number;
}

const listeners = new Set<() => void>();
let queue: Snack[] = [];
let nextId = 0;

function publish() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return queue[0] ?? null;
}

function getServerSnapshot() {
  return null;
}

function dismiss(id: number) {
  const snack = queue.find((item) => item.id === id);
  if (snack?.timer !== undefined) window.clearTimeout(snack.timer);
  queue = queue.filter((item) => item.id !== id);
  publish();
}

/** Drops every snack. Tests use this so a timer cannot leak into the next case. */
export function clearToasts() {
  for (const snack of queue) {
    if (snack.timer !== undefined) window.clearTimeout(snack.timer);
  }
  queue = [];
  publish();
}

/** Queues a short confirmation. Mount one Snackbar to show it. */
export function toast(message: string, options?: ToastOptions) {
  const id = ++nextId;
  const snack: Snack = { id, message };
  if (options?.label !== undefined && options.onAction !== undefined) {
    snack.action = { label: options.label, onClick: options.onAction };
  }
  const duration = options?.duration ?? 4000;
  if (duration > 0 && typeof window !== "undefined") {
    snack.timer = window.setTimeout(() => dismiss(id), duration);
  }
  queue = [...queue, snack];
  publish();
  return id;
}

export interface SnackbarProps {
  className?: string;
}

export function Snackbar({ className }: SnackbarProps) {
  const snack = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return (
    <div role="status" className={cn("w-full max-w-md", className)}>
      {snack ? (
        <div className="flex min-h-12 items-center gap-4 rounded-extra-small bg-inverse-surface px-4 py-2 text-body-medium text-inverse-on-surface shadow-level3">
          <p className="min-w-0 flex-1">{snack.message}</p>
          {snack.action ? (
            <button
              type="button"
              className="focus-ring shrink-0 text-label-large text-inverse-primary"
              onClick={() => {
                snack.action?.onClick();
                dismiss(snack.id);
              }}
            >
              {snack.action.label}
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
