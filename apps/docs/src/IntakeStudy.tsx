import { MicIcon, RefreshIcon } from "@authentiq-tech/icons";
import { NoRecordingsIllustration } from "@authentiq-tech/icons/illustrations";
import { Button, EmptyState, FileDrop, Switch, TextField } from "@authentiq-tech/web";
import { useState } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Choose, Scene, Usage } from "./StudySamples";

const section = "grid min-w-0 gap-4";
const heading = "text-headline-small";
const note = "text-body-large text-on-surface-variant";
const row = "flex flex-wrap items-center gap-x-5 gap-y-2";
const sample = "grid min-w-0 content-start gap-3 rounded-extra-large bg-surface-container-low p-4";
const densities = ["default", "compact"] as const;
const media = ["illustration", "icon", "none"] as const;
const frames = ["Rest", "Hover", "Focus", "Press", "Drag", "Chosen", "Disabled", "Error"] as const;

function Recording({disabled, long}: {disabled:boolean; long:boolean}) {
  const [name, setName] = useState("");
  const invalid = name && !/\.wav$/i.test(name);
  return <FileDrop label={long ? "Drop or choose the recording from the last sound check" : "Drop or choose a recording"}
    hint="One WAV file" accept=".wav" disabled={disabled}
    error={invalid ? "Choose a WAV recording." : undefined}
    onFiles={files=>setName(files[0]?.name ?? "")}>
    <span dir="auto" role="status" className="text-label-large">{name}</span>
  </FileDrop>;
}

function Calibration() {
  const [path, setPath] = useState("");
  const [needsPath, setNeedsPath] = useState(false);
  const [measuring, setMeasuring] = useState("");
  function update(value: string) {
    setNeedsPath(false);
    setPath(value);
  }
  return <section aria-label="Calibration" className={section}>
    <h2 className={heading}>Herald Mix · calibration</h2>
    <p className={note}>The desktop host can supply a path for the first file. In a browser, type the path below. Measure previews the busy state locally. Finish preview to reset it.</p>
    <div className={sample+" md:grid-cols-2 md:items-center"}>
      <FileDrop label="Drop the Ecamm recording"
        hint="Only the first file supplies a path" onFiles={files => {
          const first = files.item(0) as (File & {path?: string}) | null;
          if (first?.path) update(first.path);
          else setNeedsPath(true);
        }} />
      <div className="grid min-w-0 gap-4">
        <TextField label="Recording path" value={path} onChange={event => update(event.target.value)} />
        {needsPath && <p role="status" className="text-body-medium">No desktop path available. The field is unchanged.</p>}
        <div className={row}>
          <Button variant="outlined" disabled={!!measuring || !path.trim()} onClick={() => setMeasuring(path.trim())}>Measure</Button>
          {measuring && <Button variant="text" onClick={() => setMeasuring("")}>Finish preview</Button>}
        </div>
        {measuring && <p role="status" className="wrap-anywhere text-body-medium">Previewing <bdi>{measuring}</bdi></p>}
      </div>
    </div>
  </section>;
}

function DropFrame({frame}:{frame:typeof frames[number]}) {
  return <FileDrop label="Choose a take" hint="WAV" data-frame={frame.toLowerCase()}
    data-dragging={frame==="Drag" || undefined} disabled={frame==="Disabled"}
    error={frame==="Error" ? "Unsupported format" : undefined} onFiles={()=>undefined}>
    {frame==="Chosen" && <span className="text-label-medium">Sound check.wav</span>}
  </FileDrop>;
}

export function IntakeStudy({drop,...props}:StudyProps & {drop:boolean}) {
  const [density, resize] = useState<typeof densities[number]>("default");
  const [art, choose] = useState<typeof media[number]>("illustration");
  const [disabled, lock] = useState(false);
  const [long, lengthen] = useState(false);
  const [rtl, reverse] = useState(false);
  const [help, showHelp] = useState(true);
  const [action, showAction] = useState(true);
  const [armed, arm] = useState(false);
  const [still, reduce] = useState(false);
  const [drag, hover] = useState(false);
  const [play, replay] = useState(0);
  const name = drop ? "FileDrop" : "EmptyState";
  return <StudyLayout {...props} slug={drop?"file-drop":"empty-state"}>
    <header className="grid gap-2">
      <p className="text-label-large text-primary">{drop?"Inputs":"Containment"} / {name}</p>
      <h1 className="text-headline-large sm:text-display-large">{name}</h1>
      <p className={note}>{drop?"Bring a recording into the session by dropping a file or opening the picker.":"Explain what’s missing and give the operator a next step."}</p>
    </header>
    <section aria-label="Playground" className="grid min-w-0 gap-7 lg:grid-cols-2">
      <Scene>
        <div className="w-full min-w-0" data-density={density} dir={rtl?"rtl":"ltr"}>
          {drop ? <Recording disabled={disabled} long={long}/> :
            <EmptyState media={art==="illustration"?<NoRecordingsIllustration/>:art==="icon"?<MicIcon className="size-8"/>:null}
              title={long?"No recordings for the evening rehearsal":"No recordings yet"}
              {...(help && {supporting: armed?"Lead vocal is ready to record.":"Arm a channel to start recording."})}
              action={action && <Button variant="tonal" disabled={disabled} selected={armed} onClick={()=>arm(!armed)}>Arm channel</Button>}/>}
        </div>
      </Scene>
      <div className="grid content-center gap-4">
        <h2 className={heading}>{drop?"Recording import":"Recording library"}</h2>
        {!drop && <Choose label="Media" values={media} value={art} change={choose}/>}
        <Choose label="Density" values={densities} value={density} change={resize}/>
        <div className={row}>
          {!drop && <>
            <Switch checked={help} onCheckedChange={showHelp}>Help</Switch>
            <Switch checked={action} onCheckedChange={showAction}>Action</Switch>
          </>}
          <Switch disabled={!drop && !action} checked={disabled} onCheckedChange={lock}>Disabled</Switch>
          <Switch checked={long} onCheckedChange={lengthen}>Long label</Switch>
          <Switch checked={rtl} onCheckedChange={reverse}>Right to left</Switch>
        </div>
        <p className={note}>{drop?"Tab to the target and press Enter to browse. Drop a different format to see the error. Only the first filename is shown. Nothing is uploaded.":!action?"The panel has no tab stop.":disabled?"Enable the action to try it.":"Tab to Arm channel and press Space twice. Focus stays on the action."}</p>
      </div>
    </section>
    <section className={section}>
      <h2 className={heading}>{drop?"Target states":"Empty panels"}</h2>
      {drop ? <>
        <p className={note}>Simulated frames. Use the recording target above to try a file.</p>
        <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {frames.map(frame=><div key={frame} inert className="flex min-w-0 flex-col gap-2 [&>.aq-drop]:grow">
            <p className="text-label-large">{frame}</p><DropFrame frame={frame}/>
          </div>)}
        </div>
      </> : <div className="grid min-w-0 gap-4 md:grid-cols-3">
        <div className={sample}><p className="text-label-large">Inspector · compact</p>
          <div data-density="compact"><EmptyState title="Select a channel."/></div></div>
        <div className={sample}><p className="text-label-large">Search · default</p>
          <EmptyState media={<MicIcon className="size-8"/>} title="No matching channels" supporting="Try a shorter name."/></div>
        <div className={sample}><p className="text-label-large">Locked · compact</p>
          <div data-density="compact"><EmptyState title="No takes" supporting="Connect the engine to record." action={<Button disabled>Arm channel</Button>}/></div></div>
      </div>}
    </section>
    {!drop && <section className={section}>
      <h2 className={heading}>Action states</h2>
      <p className={note}>Simulated frames of the same button inside the panel.</p>
      <div className="flex flex-wrap gap-5">
        {["Rest","Hover","Focus","Pressed","Selected","Disabled"].map(state=>
          <div key={state} className="grid gap-3">
            <p className="text-label-large">{state}</p>
            <div inert data-frame={state}><Button variant="tonal" selected={state==="Selected"} disabled={state==="Disabled"}>Arm channel</Button></div>
          </div>)}
      </div>
    </section>}
    <section aria-label="Density comparison" className={section}>
      <h2 className={heading}>Density</h2>
      <div className="grid min-w-0 gap-4 md:grid-cols-2">
        {densities.map(size => <div key={size} className={sample}>
          <p className="text-label-large">{size==="default"?"Default":"Compact"} · {drop ? (size==="default"?44:40):(size==="default"?160:96)} px {drop?"icon background":"illustration"}</p>
          <div data-density={size} inert>
            {drop ? <DropFrame frame="Rest"/> :
              <EmptyState media={<NoRecordingsIllustration animate={false}/>} title="No recordings yet"/>}
          </div>
        </div>)}
      </div>
    </section>
    {drop && <Calibration/>}
    <section aria-label="Motion" className={section}>
      <h2 className={heading}>{drop?"Drag and release":"Illustration entry"}</h2>
      <p className={note}>{drop?"Toggle the simulated drag to lift the arrow. Reverse it mid-release to interrupt the return.":"Replay the drawing while the title stays in place. The panel itself is passive."}</p>
      <div className={sample}>
        <div className="mx-auto w-full max-w-sm" data-still={still||undefined}>
          {drop?<div inert><DropFrame frame={drag?"Drag":"Rest"}/></div>:
            <EmptyState media={<NoRecordingsIllustration key={play} animate={still?false:"enter"}/>} title="No recordings yet"/>}
        </div>
        <div className={row+" justify-center"}>
          <Button leadingIcon={<RefreshIcon/>} onClick={()=>drop?hover(!drag):replay(play+1)}>{drop?(drag?"Release":"Replay drag"):"Replay entry"}</Button>
          <Switch checked={still} onCheckedChange={reduce}>Reduced motion</Switch>
        </div>
      </div>
    </section>
    <Usage lines={drop?['<FileDrop label="Choose a recording" accept=".wav"','  hint="One WAV file" onFiles={files => setName(files[0]?.name ?? "")}>','  <span dir="auto" role="status">{name}</span>','</FileDrop>']:
      ['<EmptyState title="No recordings yet"','  media={<NoRecordingsIllustration />}','  supporting="Arm a channel to start recording."','  action={<Button onClick={arm}>Arm channel</Button>} />']}/>
  </StudyLayout>;
}
