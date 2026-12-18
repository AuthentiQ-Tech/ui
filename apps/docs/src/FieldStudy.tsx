import { HeadphonesIcon, MicIcon, RefreshIcon, SearchIcon } from "@authentiq-tech/icons";
import { Button, Card, Kbd, NumberField, Switch, TextField } from "@authentiq-tech/web";
import { useRef, useState } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Choose, Scene, Usage } from "./StudySamples";

const section = "grid min-w-0 gap-4";
const row = "flex flex-wrap items-center gap-4";
const pair = "grid min-w-0 gap-5 sm:grid-cols-2";
const note = "text-body-medium text-on-surface-variant";
const heading = "text-headline-small";
const variants = ["outlined","filled"] as const;
const sizes = ["default","compact"] as const;
const states = ["enabled","error","read only","disabled"] as const;
const types = ["text","search","password","affixes"] as const;
const frames = ["Empty","Hover","Focus","Populated","Error","Read only","Disabled","Long value"];

function Channel() {
  const [draft,setDraft] = useState("Lead vocal");
  const [saved,setSaved] = useState(draft);
  const [error,setError] = useState(false);
  function commit() {
    const trimmed = draft.trim();
    const invalid = !trimmed || trimmed.length>64;
    setError(invalid);
    if (!invalid) setSaved(trimmed);
  }
  return <section className={section} aria-label="Channel name">
    <h2 className={heading}>Herald Mix · Channel name</h2>
    <p className={note}>Edit the local channel name, then press Enter or leave the field. The trimmed name must contain 1 to 64 characters.</p>
    <Card className={pair}>
      <TextField label="Name for channel 1" value={draft} leading={<MicIcon/>} clearable
        onChange={e=>{setDraft(e.target.value);setError(false);}} onBlur={commit}
        onKeyDown={e=>{if(e.key==="Enter" && !e.nativeEvent.isComposing)e.currentTarget.blur();}}
        error={error} errorText="Enter 1 to 64 characters." supportingText={draft.trim().length+" / 64"}/>
      <div className="grid min-w-0 content-center gap-1 wrap-anywhere">
        <span className={note}>Local name · {draft || "Empty"}</span>
        <output className="text-title-medium">Committed · {saved}</output>
      </div>
    </Card>
  </section>;
}

function Inspector() {
  const [hz,setHz] = useState(1200);
  const [gain,setGain] = useState(-2.5);
  const [q,setQ] = useState(0.71);
  const [fade,setFade] = useState<number|null>(2000);
  return <section className={section} aria-label="EQ inspector">
    <h2 className={heading}>Herald Mix · EQ inspector</h2>
    <p className={note}>Enter or blur commits one band edit. Escape cancels it. Empty input starts from zero before applying bounds. These local examples leave the audio engine alone.</p>
    <Card className={section}>
      <div className="grid gap-4 sm:grid-cols-3" data-density="compact">
        <NumberField label="Band 1 frequency" unit="Hz" value={hz} onCommit={v=>setHz(v??20)}
          min={20} max={20000} emptyValue={0} step={1} supportingText="20–20,000 Hz · step 1"/>
        <NumberField label="Band 1 gain" unit="dB" value={gain} onCommit={v=>setGain(v??0)}
          min={-12} max={12} emptyValue={0} step={0.1} supportingText="−12 to +12 dB · step 0.1"/>
        <NumberField label="Band 1 Q" value={q} onCommit={v=>setQ(v??0.1)}
          min={0.1} max={10} emptyValue={0} step={0.01} supportingText="0.1–10 · step 0.01"/>
      </div>
      <output className="text-title-medium tabular-nums">Committed · {hz} Hz · {gain} dB · Q {q}</output>
    </Card>
    <Card className={pair}>
      <NumberField label="Scene crossfade" variant="filled" unit="ms" min={0} max={10000} step={100}
        value={fade} onValueChange={setFade} snapOnCommit={false} emptyValue={0} supportingText="0–10,000 ms · step 100"/>
      <div className="grid content-center gap-1">
        <span className={note}>Scene crossfade updates as you type.</span>
        <output className="text-title-medium tabular-nums">Live · {fade??0} ms</output>
      </div>
    </Card>
  </section>;
}

function Gallery({numeric}:{numeric:boolean}) {
  return <section className={section}>
    <h2 className={heading}>Sizes and states</h2>
    <p className={note}>Default fields are 56 px tall. Compact fields are 44 px tall. The first two rows compare both sizes. The remaining rows show each state at the default size.</p>
    <div className={pair}>{variants.map(variant=><div className="grid min-w-0 content-start gap-5 rounded-extra-large bg-surface-container-low p-5" key={variant}>
      <h3 className="text-title-medium capitalize">{variant}</h3>
      {sizes.map(size=>numeric ?
        <NumberField key={size} label={size==="default"?"Default":"Compact"} variant={variant} size={size} defaultValue={-3.5} unit="dB"/> :
        <TextField key={size} label={size==="default"?"Default":"Compact"} variant={variant} size={size} defaultValue="Studio A" leading={<HeadphonesIcon/>}/>)}
      {frames.map(frame=>{
        const props = {variant,label:frame,error:frame==="Error",readOnly:frame==="Read only",disabled:frame==="Disabled"};
        const empty = ["Empty","Hover","Focus"].includes(frame);
        return <div key={frame} className="min-w-0" data-preview={frame.toLowerCase()}>
          {numeric?<NumberField {...props} unit="Hz" {...(!empty && {defaultValue:props.error?22000:frame==="Long value"?12345678.123456:1200})}
            errorText="Choose 20 to 20,000 Hz."/> :
            <TextField {...props} defaultValue={empty?"":props.error?"Mix / 01":frame==="Long value"?"Main stage · acoustic ensemble · rehearsal · version 12":"Studio A"}
              errorText="Remove the slash from the name."/>}
        </div>;
      })}
    </div>)}</div>
  </section>;
}

export function FieldStudy({numeric,...props}:StudyProps & {numeric:boolean}) {
  const [variant,setVariant] = useState<typeof variants[number]>("outlined");
  const [size,setSize] = useState<typeof sizes[number]>("default");
  const [state,setState] = useState<typeof states[number]>("enabled");
  const [kind,setKind] = useState<typeof types[number]>("text");
  const [clear,setClear] = useState(true);
  const [icon,setIcon] = useState(!numeric);
  const [text,setText] = useState("Sunday session");
  const [number,setNumber] = useState<number|null>(-3.5);
  const [committed,setCommitted] = useState(number);
  const [raised,setRaised] = useState(false);
  const [rtl,setRtl] = useState(false);
  const field = useRef<HTMLInputElement>(null);
  const shared = {variant,size,clearable:clear,disabled:state==="disabled",readOnly:state==="read only",error:state==="error",
    leading:icon ? kind==="search"?<SearchIcon/>:<MicIcon/> : undefined};
  const type = kind==="affixes"?"text":kind;
  const label = {text:"Session name",search:"Search sessions",password:"Access code",affixes:"Recording file"}[kind];
  const name = numeric?"NumberField":"TextField";
  return <StudyLayout slug={numeric?"number-field":"text-field"} {...props}>
    <header className="grid gap-2">
      <p className="text-label-large text-primary">Inputs / {numeric?"AuthentiQ":"Material 3 Expressive"}</p>
      <h1 className="text-headline-large sm:text-display-large">{name}</h1>
      <p className="text-body-large text-on-surface-variant">{numeric?"Edit a precise value, step with the arrow keys and check what gets committed.":"Keep the label in view as a short entry takes shape."}</p>
    </header>
    <section aria-label="Playground" className="grid gap-7 lg:grid-cols-2">
      <Scene>
        <div className="w-full min-w-0" dir={rtl?"rtl":"ltr"}>
          {numeric?<NumberField {...shared} label="Gain" unit="dB" value={number} onValueChange={setNumber} onCommit={setCommitted}
            min={-12} max={12} step={0.1} supportingText="−12 to +12 dB · step 0.1" errorText="Gain is outside the allowed range."/>:
            <TextField {...shared} type={type} label={label} value={text} onChange={e=>setText(e.target.value)}
              {...(kind==="affixes" && {prefix:"/",suffix:".wav"})}
              placeholder={kind==="password"?"Sample only":"Morning rehearsal"} autoComplete="off" supportingText={kind==="password"?"Use sample text only.":"Shown in the session list."} errorText="Choose a different name."/>}
        </div>
        {numeric && <span className={note+" tabular-nums"}>Live · {number??"Empty"}　Committed · {committed??"Empty"}</span>}
      </Scene>
      <div className={section}>
        <h2 className="text-title-medium">Surface and size</h2>
        <Choose label="Surface" values={variants} value={variant} change={setVariant}/>
        <Choose label="Size" values={sizes} value={size} change={setSize}/>
        <h2 className="text-title-medium">State</h2>
        <Choose label="State" values={states} value={state} change={setState}/>
        {!numeric && <Choose label="Content" values={types} value={kind} change={v=>{
          if (v==="password" || kind==="password") setText(v==="password"?"Sample only":"Sunday session");
          setKind(v);
        }}/>}
        <div className={row}>
          <Switch checked={icon} onCheckedChange={setIcon}>Leading icon</Switch>
          <Switch checked={clear} onCheckedChange={setClear}>Clearable</Switch>
          <Switch checked={rtl} onCheckedChange={setRtl}>Right to left</Switch>
        </div>
      </div>
    </section>
    <section className={section}>
      <h2 className={heading}>Focus and motion</h2>
      <p className={note}>Focus the empty field to lift the label. Leave it empty to watch it settle. Change the surface to compare the two focus strokes.</p>
      <div className={pair}>
        {numeric?<NumberField ref={field} variant={raised?"filled":"outlined"} label="Delay" unit="ms" placeholder="250" clearable/>:
          <TextField ref={field} variant={raised?"filled":"outlined"} label="Find a channel" leading={<SearchIcon/>} trailing={<HeadphonesIcon/>} placeholder="Lead vocal"/>}
        <div className={row}>
          <Button leadingIcon={<RefreshIcon/>} onClick={()=>{setRaised(!raised);field.current?.focus();}}>Change and focus</Button>
          <Switch checked={props.theme.motion==="standard"} onCheckedChange={v=>props.setTheme({...props.theme,motion:v?"standard":"expressive"})}>Standard motion</Switch>
        </div>
      </div>
      {numeric && <div className={row}><Kbd>↑</Kbd><Kbd>↓</Kbd> Step <Kbd>Enter</Kbd> Commit <Kbd>Esc</Kbd> Cancel</div>}
    </section>
    {numeric?<Inspector/>:<Channel/>}
    <Gallery numeric={numeric}/>
    <Usage lines={[`<${name} label="${numeric?"Gain":label}"`,`  variant="${variant}" size="${size}"`,
      numeric?'  unit="dB" min={-12} max={12} step={0.1}':`  type="${type}"`,
      numeric?"  value={gain} onValueChange={setGain} onCommit={saveGain}":"  value={text} onChange={e => setText(e.target.value)}",
      kind==="affixes" && '  prefix="/" suffix=".wav"',icon && `  leading={<${kind==="search"?"Search":"Mic"}Icon />}`,
      shared.error && '  error errorText="Check the value."',shared.disabled && "  disabled",shared.readOnly && "  readOnly",clear && "  clearable","/>"]}/>
  </StudyLayout>;
}
