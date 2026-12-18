import { useLayoutEffect, useState } from "react";
import { Button, IconButton, CommandPalette, Dialog, Switch } from "@authentiq-tech/web";
import { CloseIcon, SearchIcon } from "@authentiq-tech/icons";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Usage } from "./StudySamples";

const commands = [
  {value:"settings", label:"Settings"},
  {value:"offline", label:"Connect to offline console", disabled:true},
  {value:"versions", label:"Versions"},
  {value:"license", label:"License"},
  {value:"church", label:"Church presets"},
];
const row = "flex flex-wrap items-center gap-4";
const note = "text-body-medium text-on-surface-variant";

export function ModalStudy({palette, ...props}:StudyProps & {palette:boolean}) {
  // cmdk scrolls its active row into view on mount. Reveal inert samples
  // after its layout effects so the opener stays in the first viewport.
  const [ready,setReady] = useState(false);
  useLayoutEffect(()=>{
    const frame = requestAnimationFrame(()=>setReady(true));
    return ()=>cancelAnimationFrame(frame);
  },[]);
  const [open,setOpen] = useState(false);
  const [solid,setSolid] = useState(false);
  const [compact,setCompact] = useState(false);
  const [rtl,setRtl] = useState(false);
  const [slow,setSlow] = useState(false);
  const [still,setStill] = useState(false);
  const [long,setLong] = useState(false);
  const [choice,setChoice] = useState("");
  const [saved,setSaved] = useState(false);
  const [draft,setDraft] = useState(false);
  const [reply,setReply] = useState<"idle"|"pending"|"failed"|"saved">("idle");
  const title = long ? "Startup settings for the main auditorium recording workstation" : "Settings";
  const items = long ? [...commands,...Array.from({length:12},(_,i)=>({
    value:"scene-"+i, label:"Scene "+(i+1)+" · Main auditorium rehearsal and broadcast mix"
  }))] : commands;
  const launch = () => {
    setDraft(saved);
    setReply("idle");
    setOpen(true);
  };
  const modal = {open, onOpenChange:setOpen, solid};
  return <StudyLayout {...props} slug={palette?"command-palette":"dialog"}>
    <header className="grid gap-2">
      <h1 className="text-display-small wrap-anywhere">{palette?"CommandPalette":"Dialog"}</h1>
      <p className="text-body-large">{palette?"Find a command by name. Preview with the arrows and run it with Enter.":"Keep a settings draft separate from the last saved value."}</p>
    </header>
    <div data-density={compact?"compact":"default"} data-still={still||undefined} className="grid min-w-0 gap-9">
      <section className="grid gap-6 md:grid-cols-2">
        <div className="paper-scene grid min-h-64 content-center justify-items-center gap-4 rounded-extra-large p-5">
          <Button leadingIcon={palette?<SearchIcon/>:undefined} onClick={launch}>{palette?"Open commands":"Open settings"}</Button>
          <output className="rounded-large bg-surface px-4 py-2 text-label-large">
            {palette ? choice ? "Selected · "+choice : "No command run" : "Launch at login · "+(saved?"On":"Off")}
          </output>
        </div>
        <div className="grid content-center gap-4">
          <h2 className="text-headline-small">Herald Mix Lab · local study</h2>
          <p className={note}>{palette?"Search for Settings or try an unmatched word. Escape cancels. This study reports the command ID without opening a panel.":"Change Launch at login and save. Simulate a failed reply, then retry and accept it. The study sends no requests."}</p>
          <div className={row}>
            <Switch checked={solid} onCheckedChange={setSolid}>Solid</Switch>
            <Switch checked={compact} onCheckedChange={setCompact}>Compact</Switch>
            <Switch checked={long} onCheckedChange={setLong}>{palette?"Long list":"Long title"}</Switch>
            <Switch checked={rtl} onCheckedChange={setRtl}>Right to left</Switch>
            <Switch checked={slow} disabled={still} onCheckedChange={setSlow}>Quarter speed</Switch>
            <Switch checked={still} onCheckedChange={setStill}>Reduced motion</Switch>
          </div>
          <p className={note}>Press Space on the opener, then Escape to close. Watch the panel lift and settle as the backdrop fades in place. Try Solid to remove both blurs.</p>
        </div>
      </section>
      <div data-modal-slow={slow||undefined} dir={rtl?"rtl":"ltr"}>
        {palette ? <CommandPalette {...modal} label="Commands" items={items} onSelect={setChoice}/> :
          <Dialog {...modal} title={title} actions={<>
            <Button variant="text" onClick={()=>setOpen(false)}>Close settings</Button>
            <Button disabled={reply==="pending"} onClick={()=>setReply("pending")}>Save</Button>
          </>}>
            <div className="grid gap-4">
              <Switch checked={draft} disabled={reply==="pending"} onCheckedChange={v=>{setDraft(v);setReply("idle");}}>Launch at login</Switch>
              {reply==="pending" && <div className={row}>
                <span role="status">Saving…</span>
                <Button variant="tonal" onClick={()=>setReply("failed")}>Fail reply</Button>
                <Button variant="tonal" onClick={()=>{setSaved(draft);setReply("saved");}}>Accept reply</Button>
              </div>}
              {reply==="failed" && <p role="alert" className="text-error">Could not save. Try again.</p>}
              {reply==="saved" && <p role="status">Settings saved</p>}
            </div>
          </Dialog>}
      </div>
      <section className="grid min-w-0 gap-4">
        <h2 className="text-headline-small">Surface and density</h2>
        <p className={note}>Static examples · One responsive size up to 36 rem. {palette?"Rows use 48 px or 40 px in compact mode. Hover or press a result in the live list.":"Compact spacing keeps the same 40 px Close target. Try hover, focus and press in the live dialog."}</p>
        <div className="grid min-w-0 gap-6 md:grid-cols-2" dir={rtl?"rtl":"ltr"}>
          {[false,true].map(dense=><figure key={String(dense)} data-density={dense?"compact":"default"} className="grid min-w-0 content-start gap-3">
            <figcaption className="text-title-medium">{dense?"Compact · solid":"Default · paper"} · {palette?dense?"No matches":"Highlighted and disabled":dense?"Save failed":"Ready"}</figcaption>
            <div inert data-ready={ready||undefined} className="modal-sample paper-scene rounded-extra-large py-6">
              {palette?<CommandPalette solid={dense} label="Commands" open={false} onOpenChange={setOpen} items={dense?[]:commands} onSelect={setChoice}/>:
                <Dialog solid={dense} open={false} onOpenChange={setOpen} title={title} actions={<>
                  <Button variant="text">Cancel</Button><Button disabled={!dense}>Save</Button>
                </>}>
                  <Switch checked={dense} readOnly>Launch at login</Switch>
                  {dense && <p className="mt-3 text-error">Could not save. Try again.</p>}
                </Dialog>}
            </div>
          </figure>)}
        </div>
      </section>
      <section className="grid gap-4">
        <h2 className="text-headline-small">Close button · simulated states</h2>
        <div inert className={row}>
          {["Rest","Hover","Focus","Pressed"].map(frame=>
            <figure key={frame} data-frame={frame} className="grid justify-items-center gap-3 p-2">
              <IconButton aria-label="Close" icon={<CloseIcon/>}/>
              <figcaption className={note}>{frame}</figcaption>
            </figure>)}
        </div>
      </section>
      <Usage lines={palette?['<CommandPalette open={open} onOpenChange={setOpen}', '  label="Commands" items={commands} onSelect={run} />']:['<Dialog open={open} onOpenChange={setOpen} title="Settings"', '  actions={<Button onClick={save}>Save</Button>}>','  <Switch checked={draft} onCheckedChange={setDraft}>Launch at login</Switch>', '</Dialog>']}/>
    </div>
  </StudyLayout>;
}
