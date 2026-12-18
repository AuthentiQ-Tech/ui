import { RefreshIcon } from "@authentiq-tech/icons";
import { Button, Card, Kbd, Switch, Tooltip, tooltipVariants } from "@authentiq-tech/web";
import { useState, type ReactNode } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Choose, Scene, Usage } from "./StudySamples";

const row = "flex flex-wrap items-center gap-4";
const section = "grid min-w-0 gap-4";
const grid = "grid gap-7 lg:grid-cols-2";
const tile = "grid min-w-0 content-center justify-items-start gap-4 rounded-extra-large bg-surface-container-low p-5";
const note = "text-body-medium text-on-surface-variant";
const heading = "text-headline-small";
const kinds = ["plain","rich","with action"] as const;
const sides = ["top","right","bottom","left"] as const;
const spacing = ["default","compact"] as const;
const hintTitle = "Recording markers";
const description = "Open the marker list to review notes and flagged moments.";
const short = <span className="inline-flex items-center gap-2">Open markers <Kbd size="sm">M</Kbd></span>;

function Tips({standard}:{standard:ReactNode}) {
  const [kind,setKind] = useState<typeof kinds[number]>("plain");
  const [side,setSide] = useState<typeof sides[number]>("top");
  const [size,setSize] = useState<typeof spacing[number]>("default");
  const [solid,setSolid] = useState(false);
  const [open,setOpen] = useState(true);
  const [disabled,setDisabled] = useState(false);
  const [markers,setMarkers] = useState(false);
  const rich = kind!=="plain";
  const actionable = kind==="with action";
  const tip = rich ? {variant:"rich" as const, title:hintTitle, content:description,
    action:actionable ? <Button size="xs" variant="text" onClick={()=>setOpen(false)}>Got it</Button> : undefined}
    : {variant:"plain" as const,content:short};
  return <>
    <section aria-label="Playground" className={grid}>
      <Scene>
        <Tooltip {...tip} open={!disabled && open} onOpenChange={setOpen} side={side} size={size} solid={solid}>
          <Button variant="tonal" disabled={disabled} {...(!actionable && {onClick:()=>setMarkers(!markers)})}>
            {actionable?"Marker help":"Markers"}
          </Button>
        </Tooltip>
        {!actionable && markers && <span className={note}>No markers in this session</span>}
      </Scene>
      <div className={section}>
        <h2 className="text-title-medium">Variant</h2>
        <Choose label="Variant" values={kinds} value={kind} change={v=>{setKind(v);setOpen(!disabled && v!=="with action");}}/>
        <Choose label="Size" values={spacing} value={size} change={v=>{setSize(v);setOpen(!disabled);}}/>
        <h2 className="text-title-medium">Preferred side</h2>
        <Choose label="Placement" values={sides} value={side} change={v=>{setSide(v);setOpen(!disabled);}}/>
        <div className={row}>
          <Switch checked={disabled} onCheckedChange={v=>{setDisabled(v);setOpen(false);}}>Disabled trigger</Switch>
          {rich && <Switch checked={solid} onCheckedChange={v=>{setSolid(v);setOpen(true);}}>Solid surface</Switch>}
        </div>
        <p className={note}>{actionable?"Activate Marker help to focus the action. Escape returns to the trigger.":"Hover for 400 ms or Tab to the trigger for an immediate hint. Escape dismisses it."} Near an edge, the hint can change sides.</p>
      </div>
    </section>
    <section className={section}>
      <h2 className={heading}>Sizes and surfaces</h2>
      <div className={grid}>{spacing.map(s=><div key={s} className={tile}>
        <h3 className="text-title-medium capitalize">{s}</h3>
        <div className={tooltipVariants({size:s})}>{short}</div>
        <div className={tooltipVariants({size:s,variant:"rich"})} data-raised="" data-solid={solid||undefined}>
          <p className="text-title-small text-on-surface">{hintTitle}</p>
          <p className="mt-1 text-body-medium">{description}</p>
        </div>
      </div>)}</div>
      <p className={note}>Plain tips start at 24 or 20 px tall. Rich tips wrap with 16 or 12 px of padding. Both stop at 320 px wide.</p>
    </section>
    <TipMotion standard={standard}/>
    <ConsoleMarks/>
    <Usage lines={["<Tooltip",rich && '  variant="rich" title="Recording markers"',
      rich?'  content="'+description+'"':'  content={<>Open markers <Kbd size="sm">M</Kbd></>}',
      actionable && '  action={<Button onClick={() => setOpen(false)}>Got it</Button>}',
      actionable && '  open={open} onOpenChange={setOpen}',rich && solid && "  solid",
      `  size="${size}" side="${side}"`,">",`  <Button${disabled?" disabled":""}>${actionable?"Marker help":"Markers"}</Button>`,"</Tooltip>"]}/>
  </>;
}

function ConsoleMarks() {
  const [selected,setSelected] = useState(1);
  return <section className={section} aria-label="Console faders">
    <h2 className={heading}>Herald Mix · Console faders</h2>
    <p className={note}>Hover or focus a channel to read its rounded fader position. Select a channel to change the local selection. Channel 04 has no console reading.</p>
    <Card className={row}>
      {[0,0.736,1,undefined].map((level,i)=>{
        const index = i+1;
        const channel = <Button key={index} variant="tonal" selected={selected===index} onClick={()=>setSelected(index)}>{String(index).padStart(2,"0")}</Button>;
        return level===undefined ? channel :
          <Tooltip key={index} content={`Console fader ${Math.round(level*100)}%`}>{channel}</Tooltip>;
      })}
    </Card>
  </section>;
}

function TipMotion({standard}:{standard:ReactNode}) {
  const [shown,setShown] = useState(false);
  return <section className={section}>
    <h2 className={heading}>Open and close</h2>
    <p className={note}>The hint fades and grows from the trigger. Toggle it again to see the shorter exit.</p>
    <div className={row}>
      <Tooltip content="Switch A/B" open={shown}>
        <Button leadingIcon={<RefreshIcon/>} onBlur={()=>setShown(false)} onKeyDown={e=>{if(e.key==="Escape")setShown(false);}} onClick={()=>setShown(!shown)}>{shown?"Hide hint":"Show hint"}</Button>
      </Tooltip>{standard}
    </div>
  </section>;
}

const variants = ["soft","tonal","inverse"] as const;
const sizes = {small:"sm",medium:"md",large:"lg"} as const;
const states = ["resting","pressed","disabled"] as const;
const chords = {"single":["M"],"word":["Space"],"chord":["Shift","→"],"redo":["Ctrl","Shift","Z"]};
const labels = ["single","word","chord","redo"] as const;
const actions = {single:"Open markers",word:"Play or pause",chord:"Seek forward 30 seconds",redo:"Redo"};

function Caps({standard}:{standard:ReactNode}) {
  const [variant,setVariant] = useState<typeof variants[number]>("soft");
  const [size,setSize] = useState<keyof typeof sizes>("large");
  const [state,setState] = useState<typeof states[number]>("resting");
  const [label,setLabel] = useState<keyof typeof chords>("chord");
  const [down,setDown] = useState(false);
  return <>
    <section aria-label="Playground" className={grid}>
      <Scene>
        <div className="flex h-10 items-center gap-1.5">{chords[label].map(key=>
          <Kbd key={key} variant={variant} size={sizes[size]} pressed={state==="pressed"} disabled={state==="disabled"}>{key}</Kbd>)}</div>
        <span className="text-title-medium">{actions[label]}</span>
      </Scene>
      <div className={section}>
        <h2 className="text-title-medium">Surface and size</h2>
        <Choose label="Surface" values={variants} value={variant} change={setVariant}/>
        <Choose label="Size" values={["small","medium","large"] as const} value={size} change={setSize}/>
        <h2 className="text-title-medium">State and shortcut</h2>
        <Choose label="State" values={states} value={state} change={setState}/>
        <Choose label="Shortcut" values={labels} value={label} change={setLabel}/>
      </div>
    </section>
    <section className={section}>
      <h2 className={heading}>Sizes and states</h2>
      <p className={note}>Each row shows resting, pressed and unavailable keys. The cap moves down 2 px without moving the label beside it.</p>
      <div className="grid gap-3 sm:grid-cols-3">{Object.values(sizes).map((s,i)=><div className={tile} key={s}>
        <h3 className="text-title-medium">{["Small · 20","Medium · 24","Large · 32"][i]} px</h3>
        {variants.map(v=><div className="flex w-full items-center justify-between gap-2" key={v}>
          <span className={note+" capitalize"}>{v}</span>
          <span className="inline-flex gap-2">{states.map(st=><Kbd key={st} variant={v} size={s} pressed={st==="pressed"} disabled={st==="disabled"}>M</Kbd>)}</span>
        </div>)}
      </div>)}</div>
    </section>
    <section className={section}>
      <h2 className={heading}>Press and release</h2>
      <p className={note}>Hold the button with a pointer, or focus it and hold Space. The demo only changes the keycap.</p>
      <div className={row}>
        <Button onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);setDown(true);}}
          onLostPointerCapture={()=>setDown(false)} onPointerCancel={()=>setDown(false)} onPointerUp={()=>setDown(false)}
          onBlur={()=>setDown(false)} onKeyDown={e=>{if(e.key===" " || e.key==="Enter")setDown(true);}} onKeyUp={()=>setDown(false)}>Hold to preview</Button>
        <Kbd pressed={down} size="lg" variant={variant}>Space</Kbd>{standard}
      </div>
    </section>
    <Shortcuts/>
    <Usage lines={chords[label].map(k=>`<Kbd variant="${variant}" size="${sizes[size]}"${state==="resting"?"":" "+state}>${k}</Kbd>`)}/>
  </>;
}

function Shortcuts() {
  const [mode,setMode] = useState<"device"|"file"|"recording">("device");
  const marking = mode!=="device";
  const groups = marking ? ["Worship","Sermon","Prayer","Announcements","Other"] :
    ["Stream","Radio","Raw","Selected group","Selected channel"];
  return <section className={section} aria-label="Mix Lab shortcuts">
    <h2 className={heading}>Herald Mix · Shortcut guide</h2>
    <Choose label="Session" values={["device","file","recording"] as const} value={mode} change={setMode}/>
    <p className={note}>{marking?"File sessions and active recordings use number keys for section markers.":"Monitor group and channel require a selected channel. Ignored roles have no group."} These examples leave your keyboard shortcuts alone.</p>
    <div className={grid}>
      <Card className={section}>
        <h3 className="text-title-medium">{marking?"Add marker":"Monitor target"}</h3>
        {groups.map((name,i)=><div className={row} key={i}><Kbd>{i+1}</Kbd>{name}</div>)}
      </Card>
      <Card className={section}>
        <h3 className="text-title-medium">Console</h3>
        {[["Space","Play or pause"],["/","Command palette"],["A","Switch A/B"],["M","Open markers"]].map(([key,name])=>
          <div className={row} key={key}><Kbd>{key}</Kbd>{name}</div>)}
        <div className={row}><span className="inline-flex gap-1"><Kbd disabled={mode!=="file"}>Shift</Kbd><Kbd disabled={mode!=="file"}>→</Kbd></span>Seek 30 s · file only</div>
      </Card>
    </div>
  </section>;
}

export function HintStudy({keyboard,...props}:StudyProps & {keyboard:boolean}) {
  const standard = <Switch checked={props.theme.motion==="standard"} onCheckedChange={v=>props.setTheme({...props.theme,motion:v?"standard":"expressive"})}>Standard motion</Switch>;
  return <StudyLayout slug={keyboard?"kbd":"tooltip"} {...props}>
    <header className="grid gap-2">
      <p className="text-label-large text-primary">Selection / {keyboard?"AuthentiQ":"Material 3 Expressive"}</p>
      <h1 className="text-headline-large sm:text-display-large">{keyboard?"Kbd":"Tooltip"}</h1>
      <p className="text-body-large text-on-surface-variant">{keyboard?"Show the keys for a command and how they respond to a press.":"Give a control a short hint or a little more context."}</p>
    </header>
    {keyboard?<Caps standard={standard}/>:<Tips standard={standard}/>}
  </StudyLayout>;
}
