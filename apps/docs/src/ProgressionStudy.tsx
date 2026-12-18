import { RefreshIcon } from "@authentiq-tech/icons";
import { SetupDeviceIllustration, SetupNameIllustration, SetupRolesIllustration } from "@authentiq-tech/icons/illustrations";
import { ScrollView, Button, Card, RollingNumber, Slider, Stepper, Switch } from "@authentiq-tech/web";
import { useEffect, useState } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Choose, Scene, Usage } from "./StudySamples";

const grid = "grid min-w-0 content-center gap-5";
const sample = "grid min-w-0 content-center gap-5 rounded-extra-large bg-surface-container-low p-6";
const gallery = "grid min-w-0 gap-4 md:grid-cols-2";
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
  const [mix, setMix] = useState(45);
  const [level, setLevel] = useState(-20);
  const [saved, setSaved] = useState(-20);
  const [reduced, reduce] = useState(false);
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
        <div data-value-host="" className="relative w-full min-w-0" data-density={density}>
          {mode === "range" ?
            <Slider {...common} range label="Playback window" value={band} step={5} marks unit="s" onValueChange={setBand}/> :
            <Slider {...common} {...config} taper={mode === "log" || mode === "fader" ? mode : "linear"}
              value={values[mode]} onValueChange={v => setValues({...values, [mode]:v})}/>}
        <output className={axis==="horizontal" ? "absolute end-0 top-0 text-label-large text-primary tabular-nums" : "mt-3 block text-center text-title-medium tabular-nums"}>{mode === "range" ? <><RollingNumber>{String(band[0])}</RollingNumber> – <RollingNumber>{band[1] + " s"}</RollingNumber></> :
          <RollingNumber>{Number(values[mode].toFixed(3)) + " " + (config.unit ?? "")}</RollingNumber>}</output>
        </div>
      </Scene>
      <div className={grid}>
        <h2 className={heading}>Track and scale</h2>
        <div className="track-options"><Choose label="Variant" values={modes} value={mode} change={setMode}/></div>
        <Choose label="Orientation" values={axes} value={axis} change={setAxis}/>
        {mode === "range" && <Button variant="tonal" onClick={() => setBand(band[0] < 30 ? [40, 95] : [20, 80])}>Recall window</Button>}
        <h3 className="text-title-medium">Spacing and feedback</h3>
        <Choose label="Density" values={densities} value={density} change={setDensity}/>
        <div className={row}>
          <Switch checked={showValue} onChange={e => setShow(e.target.checked)}>Value indicator</Switch>
          <Switch checked={disabled} onChange={e => setDisabled(e.target.checked)}>Disabled</Switch>
        </div>
        <p className={note}>Hover or hold the 44 px handle. Tab to either range limit. Use arrows for one step, Page Up or Down for ten, and Home or End for the bounds.</p>
      </div>
    </section>
    <section aria-label="Motion" className={grid}>
      <h2 className={heading}>Press, adjust and release</h2>
      <p className={note}>The handle narrows and the value appears. Drag to move both together. The track follows your pointer directly. Recall mix moves the handle and fill together.</p>
      <Card className={sample}>
        <div className="mx-auto w-full max-w-xl" data-still={reduced || undefined} data-progress-frame={playing ? "Pressed" : undefined}>
          <Slider label="Preview mix" value={mix} unit="%" showValue
            onValueChange={setMix}/>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button variant="tonal" onClick={() => setMix(mix < 50 ? 85 : 15)}>Recall mix</Button>
          <Button leadingIcon={<RefreshIcon/>} disabled={playing} onClick={() => play(true)}>Replay press</Button>
          <Switch checked={reduced} onCheckedChange={reduce}>Reduced motion</Switch>
        </div>
      </Card>
    </section>
    <SliderGallery/>
    <section data-value-host="" className={grid} aria-label="Monitor">
      <h2 className={heading}>Herald Mix · Monitor level</h2>
      <p className={note}>Drag to preview. Release to commit. Hold Shift for fine adjustment or Alt-click to reset to −20 dB. This example runs locally.</p>
      <Card className={sample}>
        <div>
          <Slider label="Monitor level" min={-60} max={12} step={0.5} defaultValue={-20} unit="dB" showValue
            value={level} onValueChange={setLevel} onCommit={setSaved}/>
        </div>
        <div className={row}>
          <output className="text-label-large tabular-nums">Live <RollingNumber>{level + " dB"}</RollingNumber> · Committed <RollingNumber>{saved + " dB"}</RollingNumber></output>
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
  const [reduced, reduce] = useState(false);
  const [motionStep, setMotionStep] = useState("Device");
  const [rtl, setRtl] = useState(false);
  const [lab, setLab] = useState("Soundcheck");
  const [long, setLong] = useState(false);
  const [lock, setLock] = useState(false);
  const [density, setDensity] = useState<typeof densities[number]>("default");
  const index = names.indexOf(value);
  const Art = illustrations[names.indexOf(lab)];
  return <StudyLayout slug="stepper" {...props}>
    <Header/>
    <section aria-label="Playground" className="grid gap-7 lg:grid-cols-2">
      <Scene>
        <p className="text-label-large text-on-surface-variant">Step {index + 1} of 3</p>
        <Stepper dir={rtl ? "rtl" : "ltr"} data-density={density} label="Setup" steps={setup.slice(0,3).map((step,i) => ({
          ...step, label:long ? longNames[i] ?? step.label : step.label, disabled:lock && i === 2
        }))} value={value} onValueChange={select}/>
      </Scene>
      <div className={grid}>
        <h2 className={heading}>Labels and spacing</h2>
        <Choose label="Density" values={densities} value={density} change={setDensity}/>
        <div className={row}>
          <Switch checked={long} onChange={e => setLong(e.target.checked)}>Long labels</Switch>
          <Switch checked={rtl} onCheckedChange={setRtl}>Right to left</Switch>
          <Switch checked={lock} onChange={e => setLock(e.target.checked)}>Disable Roles</Switch>
        </div>
        <p className={note}>Hover or hold a step to see its feedback. Tab skips disabled steps. Enter or Space selects the focused step. A check marks each completed step.</p>
      </div>
    </section>
    <section className={grid} aria-label="Motion">
      <h2 className={heading}>From number to check</h2>
      <p className={note}>The connector fills toward the current step as the previous number gives way to a check. Go back midway to reverse the transition.</p>
      <Card className={sample}>
        <div className="mx-auto w-full max-w-xl" data-still={reduced || undefined} dir={rtl ? "rtl" : "ltr"}>
          <Stepper label="Transition example" steps={setup.slice(0,3)} value={motionStep} onValueChange={setMotionStep}/>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button leadingIcon={<RefreshIcon/>} onClick={() => setMotionStep(motionStep === "Device" ? "Name" : "Device")}>Replay transition</Button>
          <Switch checked={reduced} onCheckedChange={reduce}>Reduced motion</Switch>
        </div>
      </Card>
    </section>
    <StepperGallery/>
    <section className={grid}>
      <h2 className={heading}>Herald Mix · Setup</h2>
      <p className={note}>The wizard moves one step at a time. Use Back and Next to try its eight stages.</p>
      <Card className={sample}>
        <ScrollView axis="horizontal" aria-label="Setup steps" contentClassName="p-2 pb-6">
          <Stepper className="min-w-160" label="Wizard" steps={setup.map((step,i)=>({...step,disabled:Math.abs(i-names.indexOf(lab)) > 1}))} value={lab} onValueChange={setLab}/>
        </ScrollView>
        <div className={row}>
          <Button variant="tonal" disabled={lab === "Device"} onClick={()=>setLab(names[names.indexOf(lab)-1] ?? lab)}>Back</Button>
          <Button disabled={lab === "Done"} onClick={()=>setLab(names[names.indexOf(lab)+1] ?? lab)}>Next</Button>
          {Art && <Art className="w-12" aria-hidden="true"/>}
          <output>{lab} · {names.indexOf(lab)+1} of 8</output>
        </div>
      </Card>
    </section>
    <Usage lines={['<Stepper label="Setup" steps={steps}', '  value={value} onValueChange={select} />']}/>
  </StudyLayout>;
}

function SliderGallery() {
  const [levels, setLevels] = useState(initial);
  const [range, setRange] = useState<[number,number]>([20,75]);
  const change = (key:keyof typeof initial) => (n:number)=>setLevels(current=>({...current,[key]:n}));
  return <>
    <section className={grid} aria-label="Variants">
      <h2 className={heading}>Tracks and sizes</h2>
      <p className={note}>Adjust any example. Both densities use a 16 px track and a 4 × 44 px handle. Compact spacing brings the label closer.</p>
      <div className={gallery}>
        <Card className={sample}>
          <Slider label="Continuous · default" value={levels.continuous} onValueChange={change("continuous")}/>
          <div data-density="compact"><Slider label="Marked · compact" marks step={10} value={levels.marked} onValueChange={change("marked")}/></div>
          <Slider label="Centered · balance" centered min={-100} max={100} value={levels.centered} onValueChange={change("centered")}/>
          <Slider label="Range · playback window" range value={range} unit="s" onValueChange={setRange}/>
        </Card>
        <Card className="flex flex-wrap items-center justify-evenly gap-6 rounded-extra-large bg-surface-container-low p-6">
          <Slider className="w-32" orientation="vertical" label="Log" min={20} max={20000} step={1} unit="Hz"
            showValue taper="log" value={levels.log} onValueChange={change("log")}/>
          <Slider className="w-32" orientation="vertical" label="Fader" min={-60} max={12} step={0.5} unit="dB"
            showValue taper="fader" value={levels.fader} onValueChange={change("fader")}/>
          <Slider className="w-32" orientation="vertical" label="Range" range value={range} unit="s" onValueChange={setRange}/>
        </Card>
      </div>
    </section>
    <section className={grid} aria-label="States">
      <h2 className={heading}>Interaction states</h2>
      <p className={note}>Still frames show the same control before, during and after a press. Try the live track above with Tab and the arrow keys.</p>
      <div className={gallery}>
        {["Resting","Hover","Focus","Pressed","Dragging","Disabled"].map(frame=>
          <Card key={frame} className={sample}><div inert data-progress-frame={frame}>
            <Slider label={frame} value={frame==="Dragging"?75:40} showValue unit="%" disabled={frame==="Disabled"} onValueChange={()=>{}}/>
          </div></Card>)}
      </div>
    </section>
  </>;
}

function StepperGallery() {
  const [value, setValue] = useState("Name");
  return <>
    <section className={grid} aria-label="Sizes">
      <h2 className={heading}>Spacing and sizes</h2>
      <p className={note}>Both examples follow the same selection. Compact spacing keeps the 32 px disc and 44 px target.</p>
      <div className={gallery}>
        {densities.map(density=><Card key={density} className={sample}>
          <h3 className="text-label-large capitalize">{density} spacing</h3>
          <Stepper data-density={density} label={density+" spacing"} steps={setup.slice(0,3)} value={value} onValueChange={setValue}/>
        </Card>)}
      </div>
    </section>
    <section className={grid} aria-label="States">
      <h2 className={heading}>Interaction states</h2>
      <p className={note}>Compare the middle step in each frame. The label remains clickable while feedback stays around the mark.</p>
      <div className={gallery}>
        {["Upcoming","Current","Complete","Hover","Focus","Pressed","Disabled","Disabled complete"].map(frame=>
          <Card key={frame} className={sample}><h3 className="text-label-large">{frame}</h3>
            <div inert data-progress-frame={frame}>
              <Stepper label={frame} steps={setup.slice(0,3).map((item,i)=>({...item,disabled:i===1 && frame.startsWith("Disabled")}))}
                value={frame==="Upcoming" || frame==="Disabled" ? "Device" : frame.toLowerCase().includes("complete") ? "Roles" : "Name"}
                onValueChange={()=>{}}/>
            </div>
          </Card>)}
      </div>
    </section>
  </>;
}
