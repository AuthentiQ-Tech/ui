import { ChevronDownIcon } from "@authentiq-tech/icons";
import { useId, type ComponentPropsWithRef } from "react";
import { cn } from "../lib/cn";
import { OptionList, useOptions, type Option } from "./option-list";
import { fieldShell } from "./text-field";

export type SelectItem = Option;

export interface SelectProps extends Omit<ComponentPropsWithRef<"button">, "children" | "type" | "value" | "defaultValue" | "size" | "onChange"> {
  /** Visible name of the field. */
  label: string;
  /** Options in display order with unique values. */
  items: readonly SelectItem[];
  /** Controlled option value. */
  value: string;
  /** Reports an accepted option. */
  onValueChange: (value: string) => void;
  /** Field surface. */
  variant?: "outlined" | "filled";
  /** Default or compact field and row heights. */
  size?: "default" | "compact";
  /** Hint for an empty field. */
  placeholder?: string;
  /** Guidance below the field. */
  supportingText?: string;
  /** Mark the field invalid. */
  error?: boolean;
  /** Replace guidance when invalid. */
  errorText?: string;
  /** Prevent changes but allow focus. */
  readOnly?: boolean;
  /** Block interaction. */
  disabled?: boolean;
  /** Use an opaque popup above moving content. */
  solid?: boolean;
  /** Message for an empty list. */
  emptyText?: string;
}

export function Select({
  label, items, value, onValueChange, variant = "outlined", size = "default", disabled = false,
  readOnly = false, solid = false, error = false, errorText, supportingText, placeholder,
  emptyText = "No options", id, className, onKeyDown, onClick, "aria-describedby": description, ...rest
}: SelectProps) {
  const generated = useId();
  const fieldId = id ?? generated;
  const message = error && errorText !== undefined ? errorText : supportingText;
  const supportId = fieldId+"-support";
  const describedBy = [description,message && supportId].filter(Boolean).join(" ") || undefined;
  const list = useOptions(items,value,onValueChange,disabled,readOnly,false);
  return (
    <div className={cn("aq-picker min-w-0 w-full",className)} data-expanded={list.open?"":undefined}
      data-disabled={disabled?"":undefined} data-error={error?"":undefined}>
      <OptionList list={list} label={label} size={size} solid={solid} empty={emptyText}>
        <div className="aq-field" data-size={size} data-disabled={disabled?"":undefined} data-error={error?"":undefined}>
          <button {...rest} type="button" id={fieldId} disabled={disabled} aria-disabled={readOnly || undefined}
            aria-haspopup="listbox" aria-expanded={list.open} aria-controls={list.open?list.id:undefined}
            aria-invalid={error || undefined} aria-describedby={describedBy}
            className={cn(fieldShell({variant,size}),"aq-select w-full text-start outline-none")}
            onClick={event=>{onClick?.(event);if(!event.defaultPrevented) list.open?list.close():list.show();}}
            onKeyDown={event=>{onKeyDown?.(event);list.keyDown(event);}}>
            <span className="relative flex h-full min-w-0 flex-1 items-center">
              <span className="aq-field-label absolute start-0 w-full truncate text-body-large">{label}</span>
              {(list.selected || placeholder) && <span className="aq-field-input truncate text-body-large">{list.selected?.label ?? placeholder}</span>}
            </span>
            <span className="aq-field-icon inline-flex shrink-0"><ChevronDownIcon className="aq-picker-chevron"/></span>
          </button>
        </div>
      </OptionList>
      {message && <p id={supportId} className="aq-field-message mt-1 px-3 text-body-small text-on-surface-variant">{message}</p>}
    </div>
  );
}
