import { RefreshIcon } from "@authentiq-tech/icons";
import { Button, Card, Checkbox, Divider, RadioGroup, Switch } from "@authentiq-tech/web";
import { useState } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";

const tracks = ["Voice", "Piano", "Room"];
const presets = [
  {value:"worship-sunday", label:"Worship-led Sunday"},
  {value:"conference", label:"Conference"},
  {value:"choir-service", label:"Choir service"},
];
const group = "flex flex-wrap items-center gap-4";
const section = "grid min-w-0 gap-4";
const tile = "grid min-w-0 content-center gap-3 rounded-extra-large bg-surface-container-low p-5";
const title = "text-headline-small";
const note = "text-body-medium text-on-surface-variant";
const targets = ["default","touch"] as const;
type Target = typeof targets[number];
const axes = ["vertical","horizontal"] as const;
const states = ["Enabled","Hover","Focus","Pressed","Error","Disabled"];

function ConfirmChannels() {
  const [confirmed, setConfirmed] = useState(tracks.map(()=>false));
  const [saved, setSaved] = useState(false);
  return <section className={section} aria-label="Confirm roles">
    <h2 className={title}>Herald Mix · Confirm channel roles</h2>
    <p className={note}>Setup starts with every channel unconfirmed. Confirm all three suggestions to enable Next. This demo keeps the roles local.</p>
    <Card className="grid gap-2">
      {tracks.map((track,i)=><div key={track} className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-title-medium">0{i+1} · {track}</span>
        <Checkbox aria-label={`Confirm ${i+1}`} checked={confirmed[i] === true}
          onChange={e=>{setSaved(false); setConfirmed(confirmed.map((v,j)=>j === i ? e.target.checked : v));}}>Confirm</Checkbox>
      </div>)}
      <Divider decorative/>
      <div className="flex items-center justify-between gap-3">
        <output className={note}>{saved ? "Roles confirmed" : `${confirmed.filter(Boolean).length} of 3 confirmed`}</output>
        <Button disabled={!confirmed.every(Boolean)} onClick={()=>setSaved(true)}>Next</Button>
      </div>
    </Card>
  </section>;
}

function ServicePreset() {
  const [picked, setPicked] = useState("worship-sunday");
  const [applied, apply] = useState("");
  return <section className={section} aria-label="Setup">
    <h2 className={title}>Herald Mix · Service preset</h2>
    <p className={note}>Changing the radio only updates the draft. Done applies the preset locally without loading a session.</p>
    <Card className={section}>
      <RadioGroup aria-label="Service preset" name="service-preset" value={picked} onValueChange={setPicked} items={presets}/>
      <Divider decorative/>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <output className={note}>{applied ? `Applied · ${applied}` : "No preset applied"}</output>
        <Button onClick={()=>apply(picked)}>Done</Button>
      </div>
    </Card>
  </section>;
}

function StateGallery({radio, targetSize}:{radio:boolean;targetSize:Target}) {
  const marks = radio ? ["Unselected","Selected"] : ["Unchecked","Mixed","Checked"];
  return <section aria-label="States" className={section}>
    <h2 className={title}>Interaction states</h2>
    <p className={note}>Compare each mark at the current target size. Try the live controls above with a pointer or keyboard.</p>
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {states.map(state=><figure key={state} className={tile}>
        <figcaption className="text-label-large text-primary">{state}</figcaption>
        <div inert data-choice-frame={state} className="grid justify-items-start gap-4">
          {marks.map(mark=>{
            const selected = mark === "Checked" || mark === "Selected";
            const shared = {disabled:state === "Disabled", error:state === "Error", targetSize};
            return radio ? <RadioGroup key={mark} {...shared} aria-label={mark} items={[{value:mark,label:mark}]}
              value={selected ? mark : ""} onValueChange={()=>undefined}/> :
              <Checkbox key={mark} {...shared} checked={selected} indeterminate={mark === "Mixed"} readOnly>{mark}</Checkbox>;
          })}
        </div>
      </figure>)}
    </div>
  </section>;
}

export function ChoiceStudy({radio,...props}:StudyProps & {radio:boolean}) {
  const [targetSize, setSize] = useState<Target>("default");
  const [orientation, setOrientation] = useState<typeof axes[number]>("vertical");
  const [disabled, setDisabled] = useState(false);
  const [skip, setSkip] = useState(false);
  const [error, setError] = useState(false);
  const [compact, setCompact] = useState(false);
  const [long, setLong] = useState(false);
  const [solo, setSolo] = useState(false);
  const [route, setRoute] = useState("Stereo");
  const [selected, select] = useState(["Voice","Piano"]);
  const [step, setStep] = useState(0);
  const checked = selected.length === tracks.length;
  const mixed = !checked && selected.length > 0;
  const items = ["Mono","Stereo","Surround"].map((value,i)=>({
    value, label:long && i === 1 ? "Stereo · Left and right monitor speakers" : value, disabled:skip && i === 1,
  }));
  const name = radio ? "RadioGroup":"Checkbox";
  const shared = {targetSize, disabled, error};
  const choices = radio ? ["None","Mono","Stereo","Surround"] : ["Unchecked","Mixed","Checked"];
  const active = radio ? route || "None" : mixed ? "Mixed" : checked ? "Checked":"Unchecked";
  function change(value:string) {
    if (radio) setRoute(value === "None" ? "" : value);
    else select(value === "Mixed" ? ["Voice","Piano"] : value === "Checked" ? tracks : []);
  }
  const code = [
    `<${name}`, `  targetSize="${targetSize}"`, disabled && "  disabled", error && "  error",
    ...(radio ? ['  aria-label="Output format"', `  orientation="${orientation}"`, "  value={format}", "  onValueChange={setFormat}", "  items={[",
      ...items.map(item=>`    { value: "${item.value}", label: "${item.label}"${item.disabled ? ", disabled: true":""} },`), "  ]}", "/>"] :
      ['  aria-label="All tracks"', "  checked={allChecked}", "  indeterminate={someChecked && !allChecked}",
        "  onChange={event => select(event.target.checked ? tracks : [])}", solo ? "/>" : ">All tracks</Checkbox>"]),
  ].filter(Boolean).join("\n");
  return <StudyLayout slug={radio ? "radio-group":"checkbox"} {...props}>
    <header className="grid gap-2">
      <p className="text-label-large text-primary">Inputs / Material 3 Expressive</p>
      <h1 className="break-words text-headline-large sm:text-display-large">{name}</h1>
      <p className="text-body-large text-on-surface-variant">{radio ? "Choose one output format. The selection follows the arrow keys." : "Choose individual tracks or use the mixed checkbox to select the entire set."}</p>
    </header>
    <section aria-label="Playground" className="grid gap-7 lg:grid-cols-2">
      <div className="paper-scene grid min-w-0 place-items-center rounded-extra-large-increased p-4 sm:p-8">
        <Card variant="paper" data-density={compact ? "compact":undefined} className="grid min-h-64 w-full max-w-sm content-center gap-2 rounded-extra-large px-6">
          {radio ? <>
            <h2 className="text-title-medium">Output format</h2>
            <RadioGroup {...shared} aria-label="Output format" items={items} orientation={orientation} value={route} onValueChange={setRoute}
              aria-describedby={error ? "choice-error":undefined}/>
          </> : <>
            <Checkbox {...shared} checked={checked} indeterminate={mixed} aria-label="All tracks"
              aria-describedby={error ? "choice-error":undefined}
              onChange={event=>select(event.target.checked ? tracks : [])}>{solo ? null : <strong className="text-title-medium">All tracks</strong>}</Checkbox>
            <Divider decorative/>
            <div className="grid">
              {tracks.map((track,i)=><Checkbox key={track} targetSize={targetSize} disabled={disabled}
                checked={selected.includes(track)} onChange={e=>select(e.target.checked ? [...selected,track] : selected.filter(v=>v!==track))}>
                {long && i === 1 ? "Piano · Stereo microphones above the soundboard" : track}
              </Checkbox>)}
            </div>
          </>}
          {error && <p id="choice-error" className="text-body-medium text-error">{radio ? "Check the output format for this device." : "Review the tracks before exporting."}</p>}
        </Card>
      </div>
      <div className="grid content-center gap-5">
        <div className="flex flex-wrap gap-2">{choices.map(v=><Button key={v} variant="tonal" selected={active === v} onClick={()=>change(v)}>{v}</Button>)}</div>
        <div className="flex flex-wrap gap-2">{targets.map(v=><Button key={v} variant="tonal" selected={targetSize === v} onClick={()=>setSize(v)}>{v === "touch" ? "Touch · 44 px":"Default · 40 px"}</Button>)}</div>
        {radio && <div className="flex flex-wrap gap-2">{axes.map(v=><Button key={v} variant="tonal" selected={orientation === v} onClick={()=>setOrientation(v)}>{v === "vertical" ? "Vertical":"Horizontal"}</Button>)}</div>}
        <div className={group}>
          {radio ? <Switch checked={skip} onChange={e=>setSkip(e.target.checked)}>Disable Stereo</Switch> :
            <Switch checked={solo} onChange={e=>setSolo(e.target.checked)}>Hide parent label</Switch>}
          <Switch checked={long} onChange={e=>setLong(e.target.checked)}>Long label</Switch>
          <Switch checked={compact} onChange={e=>setCompact(e.target.checked)}>Compact</Switch>
          <Switch checked={error} onChange={e=>setError(e.target.checked)}>Error</Switch>
          <Switch checked={disabled} onChange={e=>setDisabled(e.target.checked)}>Disable all</Switch>
        </div>
        <output className={note}>{radio ? `${route || "No selection"} · Arrow keys skip disabled options.` : `${selected.length} of 3 tracks · Press Space to toggle the focused checkbox.`}</output>
      </div>
    </section>
    <section aria-label="Variants" className={section}>
      <h2 className={title}>{radio ? "Group layouts":"Label treatments"}</h2>
      <div className="grid gap-4 sm:grid-cols-2">{axes.map((axis,i)=>
        <figure key={axis} className={tile}>
          {radio ? <RadioGroup aria-label={axis+" format"} value={route} items={items} onValueChange={setRoute} orientation={axis} targetSize={targetSize}/> :
            <Checkbox aria-label="Include voice" targetSize={targetSize} checked={selected.includes("Voice")}
              onChange={e=>select(e.target.checked ? [...selected,"Voice"] : selected.filter(v=>v!=="Voice"))}>{i===0 ? "Include voice":null}</Checkbox>}
          <figcaption className={note}>{radio ? i===0 ? "Vertical":"Horizontal · wraps" : i===0 ? "Visible label":"Standalone · accessible name"}</figcaption>
        </figure>)}</div>
    </section>
    <section aria-label="Sizes" className={section}>
      <h2 className={title}>Target sizes</h2>
      <p className={note}>{radio ? "The 20 px ring holds a 10 px dot." : "The box stays 18 px across."} Compact spacing keeps the full target available.</p>
      <div className="grid gap-4 sm:grid-cols-2">{targets.map(v=><div key={v} className={tile}>
        {radio ? <RadioGroup aria-label={v+" size"} targetSize={v} orientation="horizontal" items={items} value={route} onValueChange={setRoute}/> :
          <Checkbox targetSize={v} defaultChecked>Archive the take</Checkbox>}
        <p className={note}>{v === "touch" ? "Touch · 44 px":"Default · 40 px"}</p>
      </div>)}</div>
    </section>
    <StateGallery radio={radio} targetSize={targetSize}/>
    <section aria-label="Motion" className={section}>
      <h2 className={title}>Motion</h2>
      <p className={note}>{radio ? "The dot contracts as the next dot grows. Arrow through the choices to reverse direction." :
        "Cycle through empty, mixed and checked. The dash recedes as the check draws in."} Hold to see the quarter-speed ripple. Reduced motion shows the result immediately.</p>
      <div className={tile}>
        {radio ? <RadioGroup aria-label="Motion sample" orientation="horizontal" items={items.map(item=>({...item,disabled:false}))}
          value={items[step]?.value ?? ""} onValueChange={v=>setStep(items.findIndex(item=>item.value===v))}/> :
          <Checkbox checked={step === 2} indeterminate={step === 1} onChange={e=>setStep(e.target.checked ? 2:0)}>All tracks</Checkbox>}
        <div className={group}>
          <Button leadingIcon={<RefreshIcon/>} onClick={()=>setStep((step+1)%3)}>Cycle selection</Button>
          <Switch checked={props.theme.motion === "standard"} onChange={e=>props.setTheme({...props.theme,motion:e.target.checked?"standard":"expressive"})}>Standard motion</Switch>
        </div>
      </div>
    </section>
    {radio ? <ServicePreset/> : <ConfirmChannels/>}
    <section className={section}>
      <h2 className={title}>Usage</h2>
      <pre className="overflow-auto rounded-large bg-surface-container-low p-5 text-body-medium"><code>{code}</code></pre>
    </section>
  </StudyLayout>;
}
