import type { HTMLAttributes } from "react";
import { cn } from "../lib/cn";

export interface SceneItem {
  id: string;
  label: string;
}

export interface SceneBarProps extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "onSelect"> {
  /** Names the bar. */
  label: string;
  scenes: readonly SceneItem[];
  selected: string;
  onSelect?: (id: string) => void;
}

/** The scenes of a service. One is selected. */
export function SceneBar({ label, scenes, selected, onSelect, className, ...props }: SceneBarProps) {
  return (
    <div role="tablist" aria-label={label} className={cn("inline-flex max-w-xl items-center gap-1 self-start rounded-full bg-surface-container p-1", className)} {...props}>
      {scenes.map((scene) => {
        const active = scene.id === selected;
        return (
          <button
            key={scene.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelect?.(scene.id)}
            className="state-layer focus-ring inline-flex h-10 items-center rounded-full px-4 text-label-large text-on-surface-variant aria-selected:bg-secondary-container aria-selected:text-on-secondary-container"
          >
            {scene.label}
          </button>
        );
      })}
    </div>
  );
}
