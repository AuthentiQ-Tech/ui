import { BypassFilledIcon, BypassIcon, LinkUnlinkMorph, SoloFilledIcon, SoloIcon, SpeakerMuteMorph } from "@authentiq-tech/icons";
import { IconButton } from "./icon-button";
import { cn } from "../lib/cn";

/**
 * Mute, solo, bypass, and link. Mute turns the sound waves into a cross. Link moves the ends of a single chain.
 * The chain opens when the pair separates.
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
    <div role="group" aria-label={label} className={cn("inline-flex max-w-full flex-wrap items-center gap-2 self-center compact:gap-1.5", className)}>
      {onMuteChange ? (
        <IconButton
          aria-label="Mute"
          selected={mute}
          disabled={disabled}
          className="data-selected:bg-error-container data-selected:text-on-error-container"
          onClick={() => onMuteChange(!mute)}
          icon={<SpeakerMuteMorph active={mute} hover="parent" className="size-6" />}
        />
      ) : null}
      {onSoloChange ? (
        <IconButton
          aria-label="Solo"
          selected={solo}
          disabled={disabled}
          className="data-selected:bg-warning-container data-selected:text-on-warning-container"
          onClick={() => onSoloChange(!solo)}
          icon={<SoloIcon />}
          selectedIcon={<SoloFilledIcon />}
        />
      ) : null}
      {onBypassChange ? (
        <IconButton
          aria-label="Bypass"
          selected={bypass}
          disabled={disabled}
          className="data-selected:bg-tertiary-container data-selected:text-on-tertiary-container"
          onClick={() => onBypassChange(!bypass)}
          icon={<BypassIcon />}
          selectedIcon={<BypassFilledIcon />}
        />
      ) : null}
      {onLinkedChange ? (
        <IconButton
          aria-label="Link"
          selected={linked}
          disabled={disabled}
          className="data-selected:bg-primary-container data-selected:text-on-primary-container"
          onClick={() => onLinkedChange(!linked)}
          icon={<LinkUnlinkMorph active={!linked} hover="parent" className="size-6" />}
        />
      ) : null}
    </div>
  );
}
