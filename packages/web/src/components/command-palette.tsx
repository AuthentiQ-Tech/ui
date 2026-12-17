import { Command } from "cmdk";
import { Dialog } from "./dialog";

/**
 * A searchable command list inside a dialog. Filtering and arrow keys come from cmdk.
 */

export interface CommandPaletteItem {
  value: string;
  label: string;
}

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Names the dialog and the search field. */
  label: string;
  items: readonly CommandPaletteItem[];
  /** Called with the item value. The palette then closes. */
  onSelect: (value: string) => void;
}

export function CommandPalette({ open, onOpenChange, label, items, onSelect }: CommandPaletteProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={label}>
      <Command label={label} className="flex flex-col gap-2">
        <Command.Input
          placeholder={label}
          className="focus-ring h-12 w-full rounded-extra-small border border-outline bg-transparent px-4 text-body-large text-on-surface"
        />
        <Command.List className="max-h-60 overflow-auto">
          <Command.Empty className="px-3 py-2 text-body-medium text-on-surface-variant">No matches</Command.Empty>
          {items.map((item) => (
            <Command.Item
              key={item.value}
              value={item.label}
              className="flex min-h-12 cursor-pointer items-center rounded-large px-3 text-body-large text-on-surface data-[selected=true]:bg-secondary-container data-[selected=true]:text-on-secondary-container"
              onSelect={() => {
                onSelect(item.value);
                onOpenChange(false);
              }}
            >
              {item.label}
            </Command.Item>
          ))}
        </Command.List>
      </Command>
    </Dialog>
  );
}
