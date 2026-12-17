import type { Ref } from "react";
import { cn } from "../lib/cn";
import type { LevelSource } from "../audio/read-signal";
import { Fader } from "./fader";
import { LevelMeter } from "./level-meter";
import { Pan } from "./pan";
import { TransportToggles } from "./transport-toggles";

/**
 * One channel: meter, name, fader, pan, mute, and solo.
 * A strip bank can own the meter paint and leave this slot empty.
 */

export interface ChannelStripProps {
  name: string;
  level: LevelSource;
  fader: number;
  onFaderLive: (value: number) => void;
  onFaderCommit: (value: number) => void;
  pan: number;
  onPanLive: (value: number) => void;
  onPanCommit: (value: number) => void;
  mute: boolean;
  solo: boolean;
  onMuteChange: (value: boolean) => void;
  onSoloChange: (value: boolean) => void;
  /** Touch widens the meter and the fader. */
  size?: "default" | "touch";
  /** False leaves a meter slot for a shared canvas. */
  meter?: boolean;
  meterRef?: Ref<HTMLDivElement>;
  nameRef?: Ref<HTMLButtonElement>;
  onNameKeyDown?: (key: "ArrowLeft" | "ArrowRight") => void;
  className?: string;
}

export function ChannelStrip({
  name,
  level,
  fader,
  onFaderLive,
  onFaderCommit,
  pan,
  onPanLive,
  onPanCommit,
  mute,
  solo,
  onMuteChange,
  onSoloChange,
  size = "default",
  meter = true,
  meterRef,
  nameRef,
  onNameKeyDown,
  className,
}: ChannelStripProps) {
  const touch = size === "touch";
  return (
    <div className={cn("flex w-28 shrink-0 flex-col items-center gap-2 self-start rounded-medium bg-surface-container-low p-2", className)}>
      {meter ? (
        <LevelMeter label={`${name} level`} level={level} mode="rms" size={size} />
      ) : (
        <div
          ref={meterRef}
          role="meter"
          aria-label={`${name} level`}
          aria-valuemin={-60}
          aria-valuemax={0}
          className={cn("rounded-full bg-surface-container-highest", touch ? "h-64 w-11" : "h-48 w-8")}
        />
      )}
      <button
        type="button"
        ref={nameRef}
        className="focus-ring max-w-full truncate text-label-medium text-on-surface"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            onNameKeyDown?.(event.key);
          }
        }}
      >
        {name}
      </button>
      <Fader label={`${name} fader`} value={fader} onLive={onFaderLive} onCommit={onFaderCommit} size={size} />
      <Pan label={`${name} pan`} value={pan} onLive={onPanLive} onCommit={onPanCommit} className="min-w-0" />
      <TransportToggles label={name} mute={mute} solo={solo} onMuteChange={onMuteChange} onSoloChange={onSoloChange} />
    </div>
  );
}
