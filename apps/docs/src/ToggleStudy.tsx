import { Choose, Scene, Usage } from "./StudySamples";
import { CopyIcon, HeadphonesIcon, MicIcon, MusicIcon, RefreshIcon } from "@authentiq-tech/icons";
import { Button, Card, Chip, Divider, Switch } from "@authentiq-tech/web";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";

const row = "flex flex-wrap items-center gap-4";
const section = "grid min-w-0 gap-4";
const tile = "grid min-w-0 content-center gap-4 rounded-extra-large bg-surface-container-low p-5";
const title = "text-headline-small";
const note = "text-body-medium text-on-surface-variant";
const frames = ["Enabled","Hover","Focus","Pressed","Disabled"];
const icons = ["none","selected","both"] as const;
const kinds = ["assist","filter","input","suggestion"] as const;
type Kind = typeof kinds[number];
const labels = {assist:"Copy link", filter:"Vocal", input:"Piano", suggestion:"Try acoustic"};
const glyphs = {assist:CopyIcon, filter:MicIcon, input:MusicIcon, suggestion:HeadphonesIcon};

function Recording() {
  const [stems,setStems] = useState(true);
  const [float,setFloat] = useState(false);
  const [state,setState] = useState<"armed"|"recording"|"stopping">("armed");
  const locked = state !== "armed";
  return <section className={section} aria-label="Recording settings">
    <h2 className={title}>Herald Mix · Recording settings</h2>
    <p className={note}>Set the format while armed. Recording and stopping lock both switches. This local example shows the options sent on start without recording audio.</p>
    <Choose label="Recording state" values={["armed","recording","stopping"] as const} value={state} change={setState}/>
    <Card className={section}>
      <div className={row}>
        <Switch aria-label="Record stream and radio stems" checked={stems} disabled={locked} onCheckedChange={setStems}>Stems</Switch>
        <Switch aria-label="Record 32-bit float" checked={float} disabled={locked} onCheckedChange={setFloat}>Float</Switch>
      </div>
      <Divider decorative/>
      <output className="font-mono text-body-medium">stems = {String(stems)} · bits = {float ? "float32" : "int24"}</output>
    </Card>
  </section>;
}

function Switches({standard}:{standard:ReactNode}) {
  const [on,setOn] = useState(true);
  const [size,setSize] = useState<"sm"|"default">("default");
  const [targetSize,setTarget] = useState<"default"|"touch">("default");
  const [marks,setMarks] = useState<typeof icons[number]>("selected");
  const [disabled,setDisabled] = useState(false);
  const [solo,setSolo] = useState(false);
  const [long,setLong] = useState(false);
  const [rtl,setRtl] = useState(false);
  const [compact,setCompact] = useState(false);
  const [motion,setMotion] = useState(false);
  const label = long ? "Show meters for the main output and monitor buses" : "Show meters";
  const shared = {size, targetSize, icons:marks};
  return <>
    <section aria-label="Playground" className="grid gap-7 lg:grid-cols-2">
      <Scene>
        <div dir={rtl ? "rtl":"ltr"} data-density={compact ? "compact":undefined} className="grid w-full justify-items-center">
          <Switch {...shared} checked={on} onCheckedChange={setOn} disabled={disabled} aria-label={label}>{solo ? null : label}</Switch>
        </div>
        <output className="text-label-large text-primary">{on ? "Meters on":"Meters off"}</output>
      </Scene>
      <div className="grid content-center gap-4">
        <div className="grid gap-2"><p className="text-label-large">Handle icons</p>
          <Choose label="Handle icons" values={icons} value={marks} change={setMarks}/></div>
        <div className="grid gap-2"><p className="text-label-large">Track</p>
          <Choose label="Track" values={["sm","default"] as const} value={size} change={setSize}/></div>
        <div className={row}>
          <Switch checked={targetSize==="touch"} onCheckedChange={v=>setTarget(v?"touch":"default")}>Touch target</Switch>
          <Switch checked={compact} onCheckedChange={setCompact}>Compact</Switch>
          <Switch checked={solo} onCheckedChange={setSolo}>Hide label</Switch>
          <Switch checked={long} onCheckedChange={setLong} disabled={solo}>Long label</Switch>
          <Switch checked={rtl} onCheckedChange={setRtl}>Right to left</Switch>
          <Switch checked={disabled} onCheckedChange={setDisabled}>Disabled</Switch>
        </div>
        <p className={note}>Press Space or tap the label. Hold to enlarge the handle, then release to change the setting.</p>
      </div>
    </section>
    <section aria-label="Variants" className={section}>
      <h2 className={title}>Handle icons</h2>
      <div className="grid gap-4 sm:grid-cols-3">{icons.map((v,i)=><figure key={v} className={tile}>
        <Switch {...shared} icons={v} defaultChecked>Show meters</Switch>
        <Switch {...shared} icons={v}>Monitor output</Switch>
        <figcaption className={note}>{["Plain","Check when on","Cross and check"][i]}</figcaption>
      </figure>)}</div>
    </section>
    <section aria-label="Sizes" className={section}>
      <h2 className={title}>Track and target sizes</h2>
      <p className={note}>Compact density narrows the label gap. The hit area keeps its full height.</p>
      <div className="grid gap-4 sm:grid-cols-2">{(["sm","default"] as const).map(v=>
        <figure key={v} className={tile}>
          <figcaption className="text-label-large">{v==="sm" ? "Small · 40 × 24 px":"Default · 52 × 32 px"}</figcaption>
          <Switch size={v} icons={marks} checked={on} onCheckedChange={setOn}>Default · 40 px</Switch>
          <Switch size={v} icons={marks} targetSize="touch" checked={on} onCheckedChange={setOn}>Touch · 44 px</Switch>
        </figure>)}</div>
    </section>
    <section aria-label="States" className={section}>
      <h2 className={title}>Interaction states</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">{frames.map(frame=>
        <figure key={frame} className={tile}>
          <figcaption className="text-label-large text-primary">{frame}</figcaption>
          <div inert data-toggle-frame={frame} className="grid gap-4">
            {[false,true].map(value=><Switch {...shared} key={String(value)} checked={value} readOnly disabled={frame==="Disabled"}>{value?"On":"Off"}</Switch>)}
          </div>
        </figure>)}</div>
    </section>
    <section aria-label="Motion" className={section}>
      <h2 className={title}>Motion</h2>
      <p className={note}>The handle and ripple travel together. Toggle again during the slide to reverse it. Reduced motion applies the new setting immediately.</p>
      <div className={row}>
        <Switch {...shared} checked={motion} onCheckedChange={setMotion}>Monitor output</Switch>
        <Button leadingIcon={<RefreshIcon/>} onClick={()=>setMotion(!motion)}>Replay toggle</Button>{standard}
      </div>
    </section>
    <Recording/>
    <Usage lines={["<Switch", `  size="${size}" targetSize="${targetSize}"`, `  icons="${marks}"`,
      "  checked={meters}", "  onCheckedChange={setMeters}", disabled && "  disabled",
      solo ? `  aria-label="${label}"\n/>` : `>${label}</Switch>`]}/>
  </>;
}

function SampleChip({kind, selected, change, raised, touch, icon, disabled=false, long=false}:{
  kind:Kind; selected:boolean; change:(kind:Kind)=>void; raised:boolean; touch:boolean; icon:boolean; disabled?:boolean; long?:boolean;
}) {
  const [removed, setRemoved] = useState(false);
  const focusAfterChange = useRef(false);
  const button = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    if (focusAfterChange.current) button.current?.focus();
    focusAfterChange.current = false;
  }, [removed]);
  const Icon = glyphs[kind];
  const label = long ? "Sunday rehearsal · Room microphones and stereo piano" : labels[kind];
  const shared = {disabled, size:touch ? "touch" as const : "default" as const, leadingIcon:icon ? <Icon animate={false}/> : null};
  if (kind==="input" && removed) return <Button ref={button} variant="tonal" onClick={()=>{
    focusAfterChange.current = true;
    setRemoved(false);
  }}>Restore input</Button>;
  if (kind==="input") return <Chip {...shared} ref={button} variant="input" aria-label={"Remove "+label} onRemove={()=>{
    focusAfterChange.current = true;
    setRemoved(true);
    change(kind);
  }}>{label}</Chip>;
  return <Chip {...shared} variant={kind} elevated={raised} selected={selected} onClick={()=>change(kind)}>{label}</Chip>;
}

function RoleFilters() {
  const channels = [["01","Lead","Vocal"],["02","Harmony","Vocal"],["03","Piano","Keys"],["04","Room","Ambience"]] as const;
  const [filters,setFilters] = useState<string[]>(["Vocal"]);
  return <section className={section} aria-label="Role filters">
    <h2 className={title}>Herald Mix · Filter by role</h2>
    <p className={note}>A local example using Mix Lab role names. Select several roles to show matching channels. Clear every filter to see all channels. Assignments stay in the channel table’s Select.</p>
    <Card className={section}>
      <div className={row}>{["Vocal","Keys","Ambience"].map(role=>
        <Chip key={role} variant="filter" selected={filters.includes(role)}
          onClick={()=>setFilters(filters.includes(role) ? filters.filter(v=>v!==role) : [...filters,role])}>{role}</Chip>)}</div>
      <Divider decorative/>
      <ul className="grid gap-3">{channels.filter(([, ,role])=>!filters.length || filters.includes(role)).map(([number,channel,role])=>
        <li key={number} className="flex justify-between gap-3"><span className="text-title-medium">{number} · {channel}</span><span className={note}>{role}</span></li>)}</ul>
    </Card>
  </section>;
}

function Chips({standard}:{standard:ReactNode}) {
  const [kind,setKind] = useState<Kind>("filter");
  const [selected,setSelected] = useState(true);
  const [raised,setRaised] = useState(false);
  const [touch,setTouch] = useState(false);
  const [icon,setIcon] = useState(true);
  const [disabled,setDisabled] = useState(false);
  const [long,setLong] = useState(false);
  const [motion,setMotion] = useState(false);
  const [message,setMessage] = useState("Try an action");
  function change(v:Kind) {
    if (v==="filter") setSelected(!selected);
    setMessage({assist:"Copy requested · demo only",filter:selected?"Filter cleared":"Filter applied",input:"Input removed",suggestion:"Acoustic suggested"}[v]);
  }
  const sample = {kind, selected, raised, touch, icon, change};
  const label = long ? "Sunday rehearsal · Room microphones and stereo piano" : labels[kind];
  return <>
    <section aria-label="Playground" className="grid gap-7 lg:grid-cols-2">
      <Scene>
        <SampleChip {...sample} disabled={disabled} long={long}/>
        <output className="text-label-large text-primary">{kind==="filter" ? selected?"Filter on":"Filter off" : kind==="input" ? "Remove or restore the value" : message}</output>
      </Scene>
      <div className="grid content-center gap-5">
        <Choose label="Variant" values={kinds} value={kind} change={v=>{setKind(v); setMessage("Try an action");}}/>
        <div className={row}>
          <Switch checked={touch} onCheckedChange={setTouch}>Touch size</Switch>
          <Switch checked={icon} onCheckedChange={setIcon}>Leading icon</Switch>
          <Switch checked={kind!=="input" && raised} disabled={kind==="input"} onCheckedChange={setRaised}>Elevated</Switch>
          <Switch checked={long} onCheckedChange={setLong}>Long label</Switch>
          <Switch checked={disabled} onCheckedChange={setDisabled}>Disabled</Switch>
        </div>
        <p className={note}>Assist runs an action. Filter toggles a choice. Input removes a value with a click, Enter, Space, Delete or Backspace. Suggestion proposes a value. All actions here are local.</p>
      </div>
    </section>
    <section aria-label="Variants" className={section}>
      <h2 className={title}>Flat and elevated</h2>
      <div className="grid gap-3 sm:grid-cols-2">{kinds.map(v=><figure key={v} className={tile}>
        <figcaption className="text-label-large capitalize">{v}</figcaption>
        <div className={row}>
          <SampleChip {...sample} kind={v} raised={false}/>
          {v!=="input" && <SampleChip {...sample} kind={v} raised/>}
        </div>
        <p className={note}>{v==="input" ? "Filled · removable":"Flat · elevated"}</p>
      </figure>)}</div>
      <output className={note}>Last action · {message}</output>
    </section>
    <section aria-label="Sizes" className={section}>
      <h2 className={title}>Chip sizes</h2>
      <div className="grid gap-3 sm:grid-cols-2">{[false,true].map(big=><figure key={String(big)} className={tile}>
        <div className={row}><SampleChip {...sample} touch={big}/></div>
        <figcaption className={note}>{big?"Touch · 44 px":"Default · 32 px"}</figcaption>
      </figure>)}</div>
    </section>
    <section aria-label="States" className={section}>
      <h2 className={title}>Interaction states</h2>
      <p className={note}>Each row includes both filter states. Use the playground to compare icons, sizes and elevation.</p>
      {frames.map(frame=><figure key={frame} className={tile}>
        <figcaption className="text-label-large text-primary">{frame}</figcaption>
        <div inert data-toggle-frame={frame} className={row}>
          {(["assist","filter","checked","input","suggestion"] as const).map(v=>
            <SampleChip key={v} {...sample} kind={v==="checked"?"filter":v} selected={v==="checked"} disabled={frame==="Disabled"}/>)}
        </div>
      </figure>)}
    </section>
    <section aria-label="Motion" className={section}>
      <h2 className={title}>Motion</h2>
      <p className={note}>Toggle the filter to trade the leading icon for a check. Turn off Leading icon to see the label slide into place. Neighbors keep their positions. Hold for the quarter-speed ripple.</p>
      <div className={row}>
        <SampleChip {...sample} kind="filter" selected={motion} change={()=>setMotion(!motion)}/>
        <Button leadingIcon={<RefreshIcon/>} onClick={()=>setMotion(!motion)}>Replay selection</Button>{standard}
      </div>
    </section>
    <RoleFilters/>
    <Usage lines={[`<Chip variant="${kind}" size="${touch?"touch":"default"}"`, disabled && "  disabled",
      kind!=="input" && raised && "  elevated", icon && `  leadingIcon={<${{assist:"Copy",filter:"Mic",input:"Music",suggestion:"Headphones"}[kind]}Icon />}`,
      kind==="filter" && "  selected={selected}", kind==="input" ? `  aria-label="Remove ${label}" onRemove={remove}` :
      kind==="filter" ? "  onClick={() => setSelected(!selected)}" : "  onClick={runAction}", `>${label}</Chip>`]}/>
  </>;
}

export function ToggleStudy({chip,...props}:StudyProps & {chip:boolean}) {
  const standard = <Switch checked={props.theme.motion==="standard"} onCheckedChange={v=>props.setTheme({...props.theme,motion:v?"standard":"expressive"})}>Standard motion</Switch>;
  return <StudyLayout slug={chip?"chip":"switch"} {...props}>
    <header className="grid gap-2">
      <p className="text-label-large text-primary">{chip?"Selection":"Inputs"} / Material 3 Expressive</p>
      <h1 className="text-headline-large sm:text-display-large">{chip?"Chip":"Switch"}</h1>
      <p className="text-body-large text-on-surface-variant">{chip?"Keep common actions and filters close to the content they affect.":"Apply a setting immediately and see its state at a glance."}</p>
    </header>
    {chip ? <Chips standard={standard}/> : <Switches standard={standard}/>}
  </StudyLayout>;
}
