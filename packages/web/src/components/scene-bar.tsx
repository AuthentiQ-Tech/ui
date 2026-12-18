import { ScrollView } from "./scroll-view";
import { CheckIcon } from "@authentiq-tech/icons";
import { useImperativeHandle, type ComponentPropsWithRef } from "react";
import { cn } from "../lib/cn";
import { revealInStrip, useNavigationLayout } from "../lib/use-navigation-layout";
import { Ripple } from "./ripple";

export interface SceneItem {
  id: string;
  label: string;
  disabled?: boolean;
}

export interface SceneBarProps extends Omit<ComponentPropsWithRef<"div">, "children" | "onSelect"> {
  /** Names the bar. */
  label: string;
  scenes: readonly SceneItem[];
  /** Last confirmed scene. */
  selected: string;
  /** Request recall, including another recall of the current scene. */
  onSelect?: (id: string) => void;
}

export function SceneBar({ label, scenes, selected, onSelect, className, ref, ...props }: SceneBarProps) {
  const host = useNavigationLayout<HTMLDivElement>("horizontal", ".aq-scene[data-selected]");
  useImperativeHandle(ref, () => host.current!, [host]);
  return (
    <ScrollView.Viewport axis="horizontal">
      <div ref={host} role="group" aria-label={label} className={cn("relative inline-flex min-w-0 max-w-full items-center gap-1 self-start rounded-full bg-surface-container p-1", className)} {...props}>
        {scenes.map((scene) => {
          const active = scene.id === selected;
          return (
            <button
              key={scene.id}
              type="button"
              aria-pressed={active}
              data-selected={active ? "" : undefined}
              disabled={scene.disabled}
              data-disabled={scene.disabled ? "" : undefined}
              onFocus={event => {
                if (host.current) {
                  revealInStrip(host.current, event.currentTarget);
                }
              }}
              onClick={() => onSelect?.(scene.id)}
              className="aq-scene state-layer focus-ring inline-flex h-10 shrink-0 scroll-mx-1 cursor-pointer items-center justify-center rounded-full px-7 compact:px-6 text-label-large text-on-surface-variant aria-pressed:bg-secondary-container aria-pressed:text-on-secondary-container disabled:cursor-default disabled:text-on-surface/38!"
            >
              <Ripple disabled={!!scene.disabled}/>
              <CheckIcon aria-hidden="true" animate={false} className="absolute start-1.5 compact:start-1 size-4"/>
              <span dir="auto" title={scene.label} className="truncate">{scene.label}</span>
            </button>
          );
        })}
      </div>
    </ScrollView.Viewport>
  );
}
