import { Button } from "./button";
import { useEffect, useState, useSyncExternalStore, type ComponentPropsWithRef } from "react";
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
  duration: number;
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
  queue = queue.filter((item) => item.id !== id);
  publish();
}

/** Clear the current message and pending confirmations together. */
export function clearToasts() {
  queue = [];
  publish();
}

/** Queues a short confirmation. Mount one Snackbar to show it. */
export function toast(message: string, options?: ToastOptions) {
  const id = ++nextId;
  const snack: Snack = { id, message, duration: options?.duration ?? 4000 };
  if (options?.label !== undefined && options.onAction !== undefined) {
    snack.action = { label: options.label, onClick: options.onAction };
  }
  queue = [...queue, snack];
  publish();
  return id;
}

// Each visible message owns its clock. Waiting messages never run a timer.
function Message({ snack }: { snack: Snack }) {
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const paused = hover || focus;
  useEffect(() => {
    if (paused || snack.duration <= 0) return;
    const timer = window.setTimeout(() => dismiss(snack.id), snack.duration);
    return () => window.clearTimeout(timer);
  }, [paused, snack]);

  return (
    <div className="aq-snack" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}>
      <p dir="auto" className="min-w-0 flex-1 basis-40 wrap-anywhere">{snack.message}</p>
      {snack.action && (
        <Button variant="text" size="xs" onClick={() => {
          snack.action?.onClick();
          dismiss(snack.id);
        }}>{snack.action.label}</Button>
      )}
    </div>
  );
}

export interface SnackbarProps extends Omit<ComponentPropsWithRef<"div">, "children"> {
  className?: string;
}

export function Snackbar({ className, ...rest }: SnackbarProps) {
  const snack = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return (
    <div {...rest} role="status" className={cn("w-full max-w-md", className)}>
      {snack && <Message key={snack.id} snack={snack} />}
    </div>
  );
}
