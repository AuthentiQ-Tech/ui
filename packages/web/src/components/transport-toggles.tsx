import { BypassFilledIcon, BypassIcon, LinkIcon, MuteIcon, SoloFilledIcon, SoloIcon, SpeakerIcon, UnlinkIcon } from "@authentiq-tech/icons";
import type { ReactNode } from "react";
import { cn } from "../lib/cn";

/**
 * Mute, solo, bypass, and link. Mute swaps speaker and mute. Link swaps link and unlink.
 * Each icon plays its morph when it appears.
 */

export interface TransportTogglesProps {
  /** Names the group. */
  label: string;
  mute?: boolean;
  solo?: boolean;
  bypass?: boolean;
  linked?: boolean;
  onMuteChange?: (value: boolean) => void;
  onSoloChange?: (value: boolean) => void;
  onBypassChange?: (value: boolean) => void;
  onLinkedChange?: (value: boolean) => void;
  disabled?: boolean;
  className?: string;
}

export function TransportToggles({
  label,
  mute = false,
  solo = false,
  bypass = false,
  linked = false,
  onMuteChange,
  onSoloChange,
  onBypassChange,
  onLinkedChange,
  disabled = false,
  className,
}: TransportTogglesProps) {
  return (
    <div role="group" aria-label={label} className={cn("inline-flex items-center gap-1 self-start", className)}>
      {onMuteChange ? (
        <Toggle
          label="Mute"
          pressed={mute}
          disabled={disabled}
          pressedClass="bg-error-container text-on-error-container"
          onClick={() => onMuteChange(!mute)}
          icon={mute ? <MuteIcon animate="morph" className="size-6" /> : <SpeakerIcon animate="morph" className="size-6" />}
        />
      ) : null}
      {onSoloChange ? (
        <Toggle
          label="Solo"
          pressed={solo}
          disabled={disabled}
          pressedClass="bg-warning-container text-on-warning-container"
          onClick={() => onSoloChange(!solo)}
          icon={solo ? <SoloFilledIcon className="size-6" /> : <SoloIcon className="size-6" />}
        />
      ) : null}
      {onBypassChange ? (
        <Toggle
          label="Bypass"
          pressed={bypass}
          disabled={disabled}
          pressedClass="bg-tertiary-container text-on-tertiary-container"
          onClick={() => onBypassChange(!bypass)}
          icon={bypass ? <BypassFilledIcon className="size-6" /> : <BypassIcon className="size-6" />}
        />
      ) : null}
      {onLinkedChange ? (
        <Toggle
          label="Link"
          pressed={linked}
          disabled={disabled}
          pressedClass="bg-primary-container text-on-primary-container"
          onClick={() => onLinkedChange(!linked)}
          icon={linked ? <LinkIcon animate="morph" className="size-6" /> : <UnlinkIcon animate="morph" className="size-6" />}
        />
      ) : null}
    </div>
  );
}

function Toggle({
  label,
  pressed,
  disabled,
  pressedClass,
  onClick,
  icon,
}: {
  label: string;
  pressed: boolean;
  disabled: boolean;
  pressedClass: string;
  onClick: () => void;
  icon: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "state-layer focus-ring inline-flex size-10 items-center justify-center rounded-full text-on-surface-variant",
        pressed && pressedClass,
        disabled && "pointer-events-none text-on-surface/38",
      )}
    >
      {icon}
    </button>
  );
}
