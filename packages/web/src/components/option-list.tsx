import { ScrollView } from "./scroll-view";
import { CheckIcon } from "@authentiq-tech/icons";
import { menu } from "@authentiq-tech/tokens/meta";
import * as Popover from "@radix-ui/react-popover";
import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export interface Option {
  value: string;
  label: string;
  disabled?: boolean;
}

export function useOptions(items: readonly Option[], value: string, onValueChange: (next:string)=>void,
  disabled: boolean, readOnly: boolean, editable: boolean) {
  const id = useId();
  const [anchor,setAnchor] = useState<HTMLDivElement | null>(null);
  const [expanded,setExpanded] = useState(false);
  const [query,setQuery] = useState<string | null>(null);
  const [cursor,setCursor] = useState<string | null>(null);
  const open = expanded && !disabled && !readOnly;
  const selected = items.find(item=>item.value===value);
  const search = query?.trim().toLowerCase();
  const results = search ? items.filter(item=>item.label.toLowerCase().includes(search)) : items;
  const enabled = results.filter(item=>!item.disabled);
  const active = enabled.find(item=>item.value===(cursor ?? (query===null ? value : null))) ?? enabled[0];
  const index = active ? results.indexOf(active) : -1;
  const activeId = open && index>=0 ? id+"-"+index : undefined;
  const buffer = useRef({time:0,text:""});

  function close() {
    setExpanded(false);
    setQuery(null);
    setCursor(null);
    buffer.current.text = "";
  }
  useEffect(()=>{
    if (disabled || readOnly) close();
  },[disabled,readOnly]);

  function show() {
    if (!disabled && !readOnly) setExpanded(true);
  }
  function filter(text:string) {
    setQuery(text);
    setCursor(null);
    show();
  }
  function choose(item:Option) {
    if (disabled || readOnly || item.disabled) return;
    close();
    if (item.value!==value) onValueChange(item.value);
  }
  function keyDown(event:KeyboardEvent<HTMLElement>) {
    if (disabled || readOnly || event.defaultPrevented || event.nativeEvent.isComposing) return;
    const key = event.key;
    if (key==="Tab" && open) {
      if (!editable) anchor?.querySelector("button")?.focus();
      close();
      return;
    }
    if (key==="Escape" && open) {
      event.preventDefault();
      event.stopPropagation();
      close();
      return;
    }
    if (open && (key==="Enter" || (!editable && key===" "))) {
      event.preventDefault();
      if (active) choose(active);
      return;
    }
    if (key==="ArrowDown" || key==="ArrowUp" || ((!editable || open) && (key==="Home" || key==="End"))) {
      event.preventDefault();
      const direction = key==="ArrowUp" ? -1 : 1;
      if (!enabled.length) { show(); return; }
      const current = active ? enabled.indexOf(active) : -1;
      const next = key==="Home" || (!open && !selected && direction===1) ? enabled[0] :
        key==="End" || (!open && !selected && direction===-1) ? enabled.at(-1) :
        enabled[(current+direction+enabled.length)%enabled.length];
      if (!editable && !open) {
        if (next) choose(next);
      } else {
        show();
        if (next) setCursor(next.value);
      }
      return;
    }
    if (!editable && key.length===1 && key!==" " && !event.metaKey && !event.ctrlKey && !event.altKey) {
      const previous = buffer.current;
      const text = (event.timeStamp-previous.time<menu.typeaheadDelay ? previous.text : "")+key.toLowerCase();
      buffer.current = {time:event.timeStamp,text};
      const match = enabled.find(item=>item.label.toLowerCase().startsWith(text));
      if (match) {
        if (open) setCursor(match.value);
        else if (match.value!==value) onValueChange(match.value);
      }
    }
  }
  return {id,anchor,setAnchor,open,show,close,query,filter,selected,results,activeId,choose,keyDown,editable,value,setCursor};
}

type ListState = ReturnType<typeof useOptions>;

function Rows({list,label,empty,size,solid}:{list:ListState;label:string;empty:string;size:string;solid:boolean}) {
  const panel = useRef<HTMLDivElement>(null);
  const [viewport, setViewport] = useState<HTMLDivElement | null>(null);
  const anchor = list.anchor;
  const scope = anchor?.closest<HTMLElement>("[data-theme], [data-tenant]");
  const compact = size==="compact" || anchor?.closest('[data-density="compact"]');
  useLayoutEffect(() => {
    if (!viewport || !list.activeId || !list.open) return;
    const option = viewport.ownerDocument.getElementById(list.activeId);
    if (!option || !viewport.contains(option)) return;
    // A rail or a new collision boundary can rewrap rows after the cursor
    // changes. Reveal only inside the popup, without moving its trigger.
    const reveal = () => {
      const top = option.offsetTop;
      const bottom = top + option.offsetHeight;
      if (top < viewport.scrollTop) viewport.scrollTop = top;
      else if (bottom > viewport.scrollTop + viewport.clientHeight) {
        viewport.scrollTop = bottom - viewport.clientHeight;
      }
    };
    reveal();
    const observer = new ResizeObserver(reveal);
    observer.observe(viewport);
    if (viewport.firstElementChild) observer.observe(viewport.firstElementChild);
    return () => observer.disconnect();
  }, [list.activeId, list.open, viewport]);
  return <Popover.Portal container={scope && scope!==anchor?.ownerDocument.documentElement ? scope : null}>
    <Popover.Content role="listbox" aria-label={label} id={list.id} ref={panel}
      tabIndex={-1} dir={anchor?.closest("[dir]")?.getAttribute("dir") ?? undefined}
      aria-activedescendant={list.editable ? undefined : list.activeId}
      className="aq-options aq-paper z-50 rounded-large outline-none"
      data-search={list.editable?"":undefined} data-raised="" data-solid={solid?"":undefined} data-density={compact?"compact":undefined}
      align="start" sideOffset={menu.offset} collisionPadding={menu.viewportInset}
      onOpenAutoFocus={event=>{event.preventDefault(); if (!list.editable) panel.current?.focus({preventScroll:true});}}
      onCloseAutoFocus={event=>{
        event.preventDefault();
        if (!list.editable && (!document.activeElement || document.activeElement===document.body || document.activeElement===panel.current)) {
          anchor?.querySelector("button")?.focus({preventScroll:true});
        }
      }}
      onInteractOutside={event=>{if (anchor?.contains(event.target as Node)) event.preventDefault();}}
      onKeyDown={list.editable ? undefined : list.keyDown}>
      <ScrollView ref={setViewport} aria-label={label} role="presentation" tabIndex={-1} className="aq-options-scroll"
        viewportClassName="relative overscroll-contain" contentClassName="p-1.5">
        {list.results.length===0 && <div role="status" className="p-3 text-body-medium text-on-surface-variant">{empty}</div>}
        {list.results.map((item,index)=>{
          const selected = item.value===list.value;
          const id = list.id+"-"+index;
          return <div key={item.value} id={id} role="option" aria-selected={selected}
            aria-disabled={item.disabled || undefined} data-disabled={item.disabled?"":undefined}
            data-selected={selected?"":undefined} data-active={list.activeId===id?"":undefined}
            className="aq-option flex min-h-12 items-center gap-2 rounded-medium px-3 text-body-large compact:min-h-10"
            onMouseDown={event=>event.preventDefault()}
            onPointerMove={event=>{if (!item.disabled && event.pointerType==="mouse") list.setCursor(item.value);}}
            onClick={()=>list.choose(item)}>
            <span className="min-w-0 flex-1 wrap-anywhere">{item.label}</span>
            <CheckIcon aria-hidden="true" animate={false} className="size-5 shrink-0"/>
          </div>;
        })}
      </ScrollView>
    </Popover.Content>
  </Popover.Portal>;
}

export function OptionList({children,list,label,empty,size,solid}:{
  children:ReactNode;list:ListState;label:string;empty:string;size:string;solid:boolean;
}) {
  return <Popover.Root open={list.open} onOpenChange={next=>next?list.show():list.close()}>
    <Popover.Anchor asChild><div ref={list.setAnchor} className="min-w-0">{children}</div></Popover.Anchor>
    <Rows list={list} label={label} empty={empty} size={size} solid={solid}/>
  </Popover.Root>;
}
