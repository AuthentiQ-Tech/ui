import { useState, type Ref } from "react";
import { RollingNumber } from "../lib/rolling-number";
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
  /** Use linear ±24 dB trim with half-decibel steps. */
  trim?: boolean;
  /** Current inspector target, independent of keyboard focus and solo. */
  selected?: boolean;
  /** Activating the name clears the clip and optionally selects the channel. */
  onSelect?: () => void;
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
  name: rawName,
  trim = false,
  onSelect,
  selected,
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
  const [reset, clear] = useState(0);
  const [cancelled, cancel] = useState(0);
  const name = rawName.trim() || "Channel";
  const touch = size === "touch";
  return (
    <div data-value-host="" className={cn("flex shrink-0 flex-col items-center gap-2 self-start rounded-medium bg-surface-container-low p-2 compact:gap-1", touch ? "w-32" : "w-28", className)}>
      <button
        type="button"
        ref={nameRef}
        title={name}
        aria-current={selected || undefined}
        data-selected={selected || undefined}
        onClick={() => { clear(n => n + 1); onSelect?.(); }}
        className="focus-ring state-layer relative h-10 w-full truncate px-1 compact:mb-1 data-selected:bg-secondary-container data-selected:text-on-secondary-container aq-channel-name rounded-small text-label-large text-on-surface"
        onKeyDown={(event) => {
          if (onNameKeyDown && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
            event.preventDefault();
            onNameKeyDown?.(event.key);
          }
        }}
      >
        {name}
      </button>
      <div className="flex items-start gap-3">
        {meter ? (
          <LevelMeter resetKey={reset} label={`${name} level`} level={level} mode="rms" size={size} />
        ) : (
          <div
            ref={meterRef}
            role="meter"
            aria-label={`${name} level`}
            aria-valuemin={-60}
            aria-valuemax={0}
            className={cn("rounded-extra-small", touch ? "h-64 w-11" : "h-48 w-8")}
          />
        )}
        <Fader label={`${name} fader`} value={fader} onLive={onFaderLive} onCommit={onFaderCommit} size={size}
          onCancel={() => cancel(n => n + 1)} className="[&>span]:sr-only" {...(trim ? { min: -24, max: 24, step: 0.5, taper: "linear", ghost: 0 } as const : {})} />
      </div>
      <span aria-hidden="true" dir="ltr" data-gain-reading="" data-measure="−00.0 dB" className="aq-reading-slot compact:mt-1 text-label-medium tabular-nums text-on-surface">
        <RollingNumber key={cancelled}>{fader.toFixed(1).replace("-", "−") + " dB"}</RollingNumber>
      </span>
      <Pan {...(trim ? { step: 1 } : {})} label={`${name} pan`} value={pan} onLive={onPanLive} onCommit={onPanCommit} className="[&>span]:sr-only [&_.aq-reading-slot]:justify-items-center gap-1" />
      <TransportToggles label={name} mute={mute} solo={solo} onMuteChange={onMuteChange} onSoloChange={onSoloChange} />
    </div>
  );
}
