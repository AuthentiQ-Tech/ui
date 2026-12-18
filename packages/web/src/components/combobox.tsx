import { ChevronDownIcon } from "@authentiq-tech/icons";
import { useId, type ComponentPropsWithRef } from "react";
import { cn } from "../lib/cn";
import { OptionList, useOptions, type Option } from "./option-list";
import { TextField } from "./text-field";

export type ComboboxItem = Option;

export interface ComboboxProps extends Omit<ComponentPropsWithRef<"input">, "prefix" | "children" | "type" | "value" | "defaultValue" | "size" | "onChange"> {
  /** Visible name of the field. */
  label: string;
  /** Options in display order with unique values. */
  items: readonly ComboboxItem[];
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

export function Combobox({
  label, items, value, onValueChange, variant = "outlined", size = "default", disabled = false,
  readOnly = false, solid = false, error = false, errorText, supportingText, placeholder,
  emptyText = "No matches", id, className, onKeyDown, onClick, "aria-describedby": description, ...rest
}: ComboboxProps) {
  const generated = useId();
  const fieldId = id ?? generated;
  const message = error && errorText !== undefined ? errorText : supportingText;
  const supportId = fieldId+"-support";
  const describedBy = [description,message && supportId].filter(Boolean).join(" ") || undefined;
  const list = useOptions(items,value,onValueChange,disabled,readOnly,true);
  return (
    <div className={cn("aq-picker min-w-0 w-full",className)} data-expanded={list.open?"":undefined}
      data-disabled={disabled?"":undefined} data-error={error?"":undefined}>
      <OptionList list={list} label={label} size={size} solid={solid} empty={emptyText}>
        <TextField {...rest} label={label} id={fieldId} size={size} variant={variant}
          disabled={disabled} readOnly={readOnly} error={error} role="combobox" autoComplete="off"
          aria-expanded={list.open} aria-autocomplete="list" aria-controls={list.open?list.id:undefined}
          aria-activedescendant={list.activeId} aria-describedby={describedBy}
          value={list.query ?? list.selected?.label ?? ""} placeholder={placeholder}
          trailing={
            <button type="button" tabIndex={-1} className="aq-field-action inline-grid place-items-center rounded-full"
              aria-label={list.open?"Close options":"Show options"} aria-expanded={list.open}
              disabled={disabled || readOnly} onMouseDown={event=>event.preventDefault()}
              onClick={()=>{
                list.anchor?.querySelector("input")?.focus();
                if (list.open) list.close();
                else list.show();
              }}>
              <ChevronDownIcon className="aq-picker-chevron"/>
            </button>
          }
          onFocus={event=>{
            rest.onFocus?.(event);
            if (!event.defaultPrevented && !readOnly) {
              list.show();
              event.currentTarget.select();
            }
          }}
          onClick={event=>{onClick?.(event); if(!event.defaultPrevented) list.show();}}
          onChange={event=>list.filter(event.currentTarget.value)}
          onKeyDown={event=>{onKeyDown?.(event);list.keyDown(event);}}/>
      </OptionList>
      {message && <p id={supportId} className="aq-field-message mt-1 px-3 text-body-small text-on-surface-variant">{message}</p>}
    </div>
  );
}
