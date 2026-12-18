import { CheckIcon, LockIcon, LockFilledIcon } from "@authentiq-tech/icons";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import { Ripple } from "./ripple";
import { cn } from "../lib/cn";

export function Cue({id, label, selectedId, disabled, onSelect, leading, time, track}: {
  id: string;
  label: string;
  selectedId: string | undefined;
  disabled: boolean | undefined;
  onSelect: ((id: string) => void) | undefined;
  leading?: ReactNode;
  time?: string | undefined;
  track?: ReactNode;
}) {
  const locked = disabled || !onSelect;
  // A live-input round trip invalidates a press even if the button is
  // available again by the time the browser dispatches its click.
  const space = useRef(false);
  const pointer = useRef(false);
  useLayoutEffect(() => {
    if (locked) {
      space.current = false;
      pointer.current = false;
    }
  }, [locked]);
  const current = id === selectedId;
  const Mark = locked ? (current ? LockFilledIcon : LockIcon) : CheckIcon;
  return (
    <button type="button" aria-current={current || undefined}
      data-selected={current || undefined} data-disabled={locked || undefined}
      aria-disabled={locked || undefined} tabIndex={locked ? -1 : undefined}
      onKeyDown={event => {
        if (event.key === " " && !event.repeat) space.current = !locked;
        if (event.key === "Enter" && event.repeat) event.preventDefault();
      }}
      onKeyUp={event => {
        if (event.key !== " ") return;
        if (!space.current) event.preventDefault();
        space.current = false;
      }}
      onPointerDown={event => { if (event.isPrimary) pointer.current = !locked; }}
      onPointerCancel={() => { pointer.current = false; }}
      onClick={event => {
        if (!locked && (!event.detail || pointer.current)) onSelect(id);
        pointer.current = false;
      }}
      className={cn("aq-cue @container state-layer focus-ring grid min-h-14 w-full min-w-0 content-center gap-2 rounded-large px-4 py-3 text-start text-on-surface compact:min-h-12 compact:px-3 compact:py-2",
        current ? "bg-secondary-container text-on-secondary-container" : "bg-surface-container",
        !locked && "cursor-pointer")}>
      <span className="aq-cue-line flex min-w-0 items-center gap-3 compact:gap-2">
        {leading}
        <span className="min-w-0 flex-1 wrap-anywhere text-label-large">{label}</span>
        <Mark animate={false} aria-hidden="true" className={cn("size-5 shrink-0", !current && !locked && "invisible")}/>
        {time && <bdi className="wrap-anywhere text-label-medium tabular-nums">{time}</bdi>}
      </span>
      {track}
      <Ripple disabled={locked}/>
    </button>
  );
}
