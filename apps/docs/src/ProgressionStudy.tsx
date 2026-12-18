import { RefreshIcon } from "@authentiq-tech/icons";
import { SetupDeviceIllustration, SetupNameIllustration, SetupRolesIllustration } from "@authentiq-tech/icons/illustrations";
import { Button, Card, Slider, Stepper, Switch } from "@authentiq-tech/web";
import { useEffect, useState } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Choose, Scene, Usage } from "./StudySamples";

const grid = "grid min-w-0 content-center gap-5";
const row = "flex flex-wrap items-center gap-4";
const heading = "text-headline-small";
const note = "text-body-large text-on-surface-variant";
const densities = ["default", "compact"] as const;

function Header({slider = false}) {
  return <header className="grid gap-2">
    <p className="text-label-large text-primary">{slider ? "Inputs / Material 3 Expressive" : "Navigation / Setup"}</p>
    <h1 className="text-headline-large sm:text-display-large">{slider ? "Slider" : "Stepper"}</h1>
    <p className={note}>{slider ? "Adjust one value or set the limits of a range." : "See where you are in setup and revisit a finished step."}</p>
  </header>;
}

const modes = ["continuous", "marked", "centered", "range", "log", "fader"] as const;
const axes = ["horizontal", "vertical"] as const;
const initial = {continuous: 62, marked: 60, centered: -25, log: 1000, fader: 0};

export function SliderStudy(props: StudyProps) {
  const [mode, setMode] = useState<typeof modes[number]>("marked");
  const [axis, setAxis] = useState<typeof axes[number]>("horizontal");
  const [density, setDensity] = useState<typeof densities[number]>("default");
  const [disabled, setDisabled] = useState(false);
  const [showValue, setShow] = useState(true);
  const [values, setValues] = useState(initial);
  const [band, setBand] = useState<[number, number]>([20, 80]);
  const [level, setLevel] = useState(-20);
  const [saved, setSaved] = useState(-20);
  const [playing, play] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => play(false), 950);
    return () => window.clearTimeout(timer);
  }, [playing]);
  const common = {disabled, orientation: axis, showValue};
  const config = mode === "log" ? {label:"Frequency", min:20, max:20000, step:1, unit:"Hz", defaultValue:1000} :
    mode === "fader" ? {label:"Output", min:-60, max:12, step:0.5, unit:"dB", defaultValue:0} :
    mode === "centered" ? {label:"Balance", min:-100, max:100, centered:true, step:1, defaultValue:0} :
    {label:"Blend", unit:"%", ...(mode === "marked" ? {step:10, marks:true} : {})};
  return <StudyLayout slug="slider" {...props}>
    <Header slider/>
    <section aria-label="Playground" className="grid gap-7 lg:grid-cols-2">
      <Scene>
        <div className="w-full min-w-0" data-density={density}>
          {mode === "range" ?
            <Slider {...common} range label="Playback window" value={band} step={5} marks unit="s" onValueChange={setBand}/> :
            <Slider {...common} {...config} taper={mode === "log" || mode === "fader" ? mode : "linear"}
              value={values[mode]} onValueChange={v => setValues({...values, [mode]:v})}/>}
        </div>
        <output className="text-title-large tabular-nums">{mode === "range" ? band.join(" – ") + " s" :
          Number(values[mode].toFixed(3)) + " " + (config.unit ?? "")}</output>
      </Scene>
      <div className={grid}>
        <Choose label="Variant" values={modes} value={mode} change={setMode}/>
        <Choose label="Orientation" values={axes} value={axis} change={setAxis}/>
        <Choose label="Density" values={densities} value={density} change={setDensity}/>
        <div className={row}>
          <Switch checked={showValue} onChange={e => setShow(e.target.checked)}>Value indicator</Switch>
          <Switch checked={disabled} onChange={e => setDisabled(e.target.checked)}>Disabled</Switch>
        </div>
        <p className={note}>Hover or hold the 44 px handle. Tab to either range limit. Use arrows for one step, Page Up or Down for ten, and Home or End for the bounds.</p>
      </div>
    </section>
    <section className={grid} aria-label="Monitor">
      <h2 className={heading}>Herald Mix · Monitor level</h2>
      <p className={note}>Drag to preview. Release to commit. Hold Shift for fine adjustment or Alt-click to reset to −20 dB. This example runs locally.</p>
      <Card className={grid}>
        <div data-replay={playing || undefined}>
          <Slider label="Monitor level" min={-60} max={12} step={0.5} defaultValue={-20} unit="dB" showValue
            value={level} onValueChange={setLevel} onCommit={setSaved}/>
        </div>
        <div className={row}>
          <Button leadingIcon={<RefreshIcon/>} disabled={playing} onClick={() => play(true)}>Replay press</Button>
          <output className="text-label-large tabular-nums">Live {level} dB · Committed {saved} dB</output>
        </div>
      </Card>
      <Slider label="Main auditorium ambient microphone return level" disabled value={35} onValueChange={()=>{}}/>
    </section>
    <Usage lines={['<Slider label="Monitor level" min={-60} max={12} step={0.5}', '  unit="dB" defaultValue={-20} showValue value={level}', '  onValueChange={setLevel} onCommit={setSaved} />']}/>
  </StudyLayout>;
}

const names = ["Device", "Name", "Roles", "Link", "Soundcheck", "Target", "Record", "Done"];
const illustrations = [SetupDeviceIllustration, SetupNameIllustration, SetupRolesIllustration];
const longNames = ["Choose an input device", "Name your channels", "Assign microphone roles"];
const setup = names.map(label => ({label, value:label}));

export function StepperStudy(props: StudyProps) {
  const [value, select] = useState("Name");
  const [lab, setLab] = useState("Soundcheck");
  const [long, setLong] = useState(false);
  const [lock, setLock] = useState(false);
  const [density, setDensity] = useState<typeof densities[number]>("default");
  const index = names.indexOf(value);
  const Art = illustrations[index] ?? SetupDeviceIllustration;
  return <StudyLayout slug="stepper" {...props}>
    <Header/>
    <section aria-label="Playground" className="grid gap-7 lg:grid-cols-2">
      <Scene>
        <Art className="w-40 max-w-full"/>
        <Stepper data-density={density} label="Setup" steps={setup.slice(0,3).map((step,i) => ({
          ...step, label:long ? longNames[i] ?? step.label : step.label, disabled:lock && i === 2
        }))} value={value} onValueChange={select}/>
      </Scene>
      <div className={grid}>
        <h2 className={heading}>Step {index + 1} of 3 · {value}</h2>
        <Choose label="Density" values={densities} value={density} change={setDensity}/>
        <div className={row}>
          <Switch checked={long} onChange={e => setLong(e.target.checked)}>Long labels</Switch>
          <Switch checked={lock} onChange={e => setLock(e.target.checked)}>Disable Roles</Switch>
        </div>
        <p className={note}>Hover or hold a step to see its feedback. Tab skips disabled steps. Enter or Space selects the focused step. A check marks each completed step.</p>
        <div className={row}>
          <Button leadingIcon={<RefreshIcon/>} onClick={() => select(value === "Device" ? "Name" : "Device")}>Replay transition</Button>
        </div>
      </div>
    </section>
    <section className={grid}>
      <h2 className={heading}>Herald Mix · Setup</h2>
      <p className={note}>The wizard moves one step at a time. Use Back and Next to try its eight stages.</p>
      <Card className={grid}>
        <div className="overflow-x-auto p-2">
          <Stepper className="min-w-160" label="Wizard" steps={setup.map((step,i)=>({...step,disabled:Math.abs(i-names.indexOf(lab)) > 1}))} value={lab} onValueChange={setLab}/>
        </div>
        <div className={row}>
          <Button variant="tonal" disabled={lab === "Device"} onClick={()=>setLab(names[names.indexOf(lab)-1] ?? lab)}>Back</Button>
          <Button disabled={lab === "Done"} onClick={()=>setLab(names[names.indexOf(lab)+1] ?? lab)}>Next</Button>
          <output>{lab} · {names.indexOf(lab)+1} of 8</output>
        </div>
      </Card>
    </section>
    <Usage lines={['<Stepper label="Setup" steps={steps}', '  value={value} onValueChange={select} />']}/>
  </StudyLayout>;
}
