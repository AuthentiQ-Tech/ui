import { ScrollView } from "./scroll-view";
import { useLayoutEffect, useRef, useState } from "react";
import { SearchIcon } from "@authentiq-tech/icons";
import { Ripple } from "./ripple";
import { Command, defaultFilter } from "cmdk";
import { Dialog } from "./dialog";

/**
 * A searchable command list inside a dialog. Filtering and arrow keys come from cmdk.
 */

export interface CommandPaletteItem {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Names the dialog and the search field. */
  label: string;
  solid?: boolean;
  items: readonly CommandPaletteItem[];
  /** Called with the item value. The palette then closes. */
  onSelect: (value: string) => void;
}

export function CommandPalette({ open, onOpenChange, label, items, solid, onSelect }: CommandPaletteProps) {
  const input = useRef<HTMLInputElement>(null);
  // Reset cmdk's search, ordering and active descendant on entry only.
  // Keeping the old list through dismissal avoids a flash of unfiltered rows.
  const [session, setSession] = useState({open, id: 0});
  if (open !== session.open) {
    setSession({open, id: session.id + Number(open)});
  }
  useLayoutEffect(() => {
    if (open) input.current?.focus();
  }, [open]);
  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={label} solid={!!solid}>
      <Command key={session.id} label={label}
        filter={(_, search, keywords) => defaultFilter(keywords?.[0] ?? "", search)} className="flex flex-col gap-2">
        <div className="relative flex items-center">
          <SearchIcon aria-hidden className="pointer-events-none absolute start-3 size-6"/>
          <Command.Input ref={input}
            placeholder={label}
            className="focus-ring placeholder:text-on-surface-variant h-12 w-full rounded-medium bg-surface-container-high ps-12 pe-4 text-body-large text-on-surface"
          />
        </div>
        <ScrollView aria-label={label} role="presentation" tabIndex={-1} className="h-60 aq-command-list"
          viewportClassName="overscroll-contain">
          <Command.List>
            <Command.Empty className="px-3 py-2 text-body-medium text-on-surface-variant">No matches</Command.Empty>
            {items.map((item) => (
              <Command.Item
                key={item.value}
                value={item.value}
                keywords={[item.label]}
                disabled={!!item.disabled}
                className="state-layer relative flex min-h-12 compact:min-h-10 cursor-pointer items-center rounded-medium data-[disabled=true]:pointer-events-none data-[disabled=true]:text-on-surface/38 px-3 text-body-large text-on-surface data-[selected=true]:bg-secondary-container data-[selected=true]:text-on-secondary-container"
                onSelect={() => {
                  onSelect(item.value);
                  onOpenChange(false);
                }}
              >
                <Ripple disabled={!!item.disabled}/>
                {item.label}
              </Command.Item>
            ))}
          </Command.List>
        </ScrollView>
      </Command>
    </Dialog>
  );
}
