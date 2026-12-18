import { Button, LoadingIndicator, Progress, Switch } from "@authentiq-tech/web";
import { useState } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Choose, Scene, Usage } from "./StudySamples";

const row = "flex flex-wrap items-center gap-3";
const note = "text-body-medium text-on-surface-variant";
const section = "grid min-w-0 gap-4";
const sizes = ["default", "large"] as const;
const shapes = ["linear", "circular"] as const;

function Timeline() {
  const [analysis, setAnalysis] = useState(0.375);
  const [overview, setOverview] = useState(0.82);
  return <section className={section}>
    <h2 className="text-headline-small">Timeline analysis</h2>
    <p className={note}>Local Lab simulation. Send a fraction to one lane at a time. A missing update leaves the last reading in place.</p>
    <Progress label="Overview" value={overview * 100}/>
    <Progress label="Analysis" value={analysis * 100}/>
    <div className={row}>
      <Button onClick={()=>setOverview(1)}>Finish overview</Button>
      <Button variant="tonal" onClick={()=>setAnalysis(0.725)}>Analysis 0.725</Button>
      <Button variant="tonal" onClick={()=>setAnalysis(1)}>Finish analysis</Button>
      <Button variant="text" onClick={()=>{setOverview(0.82);setAnalysis(0.375);}}>Reset lanes</Button>
    </div>
  </section>;
}

const start = { type:"abx", version:2, action:"start", a:{tap:"stream"}, b:{tap:"radio"}, trials:16 } as const;
const cancel = { type:"abx", version:2, action:"cancel" } as const;

function ListeningTest() {
  const [phase, setPhase] = useState<"idle"|"rendering"|"trial"|"done">("idle");
  const [request, send] = useState<typeof start | typeof cancel>();
  const busy = phase === "rendering";
  return <section className={section}>
    <h2 className="text-headline-small">ABX listening test</h2>
    <p className={note}>Stream against Radio · 16 trials. Send a request, then simulate an engine reply below. Only replies change the wait. Nothing leaves this page.</p>
    <div className="flex min-h-12 items-center gap-3">
      <div className="grid size-12 shrink-0 place-items-center">{busy && <LoadingIndicator label="Rendering" contained/>}</div>
      {busy ? "Rendering" : phase === "trial" ? `Trial 1 of ${start.trials}` : phase === "done" ? `Trial ${start.trials} of ${start.trials}` : "No test"}
    </div>
    <div className="grid min-w-0 gap-5 rounded-extra-large bg-surface-container-low p-5 sm:grid-cols-2">
      <div className="grid min-w-0 content-start gap-3">
        <h3 className="text-title-medium">Request</h3>
        <div className={row}>
          <Button disabled={busy} onClick={()=>send(start)}>Start</Button>
          <Button variant="text" onClick={()=>send(cancel)}>Cancel</Button>
        </div>
        <code className="min-w-0 wrap-anywhere text-body-small">{request ? JSON.stringify(request) : "No request sent"}</code>
      </div>
      <div className="grid content-start gap-3">
        <h3 className="text-title-medium">Simulated reply</h3>
        <div className={row}>
          <Button variant="tonal" disabled={request !== start || busy} onClick={()=>setPhase("rendering")}>Rendering</Button>
          <Button variant="tonal" disabled={!busy} onClick={()=>setPhase("trial")}>Receive trial</Button>
          <Button variant="tonal" disabled={phase !== "trial"} onClick={()=>setPhase("done")}>Finish trials</Button>
          <Button variant="tonal" disabled={request !== cancel} onClick={()=>setPhase("idle")}>Cancelled</Button>
        </div>
      </div>
    </div>
  </section>;
}

function Tracks() {
  return <section className={section}>
    <h2 className="text-headline-small">Measured and waiting</h2>
    <p className={note}>Compare the same 62% reading with an unknown wait. Both wave sizes use a 4 px stroke in a 10 px slot.</p>
    {sizes.map(size=><div key={size} className={section}>
      <h3 className="text-title-medium">{size==="large"?"Large · 10 px straight line, 48 px ring":"Default · 4 px straight line, 40 px ring"}</h3>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {shapes.map(shape=>[false,true].map(wavy=>
          <div key={shape+String(wavy)} className="row-span-3 grid min-w-0 grid-rows-subgrid gap-4 rounded-extra-large bg-surface-container-low p-4">
            <h4 className="text-title-medium">{shape==="linear"?"Line":"Ring"} · {wavy?"Wave":"Smooth"}</h4>
            <Progress label={shape==="linear"?"Measured":"Measured · 62%"} shape={shape} size={size} value={62} wavy={wavy}/>
            <Progress label="Waiting" shape={shape} size={size} wavy={wavy}/>
          </div>))}
      </div>
    </div>)}
    <div className="grid gap-6 sm:grid-cols-2">
      {["default","compact"].map(d=><div data-density={d} key={d}>
        <Progress label={d==="default"?"Default density":"Compact density"} value={38}/>
      </div>)}
      <Progress label="Queued" value={0}/>
      <Progress label="Complete" value={100} wavy/>
    </div>
  </section>;
}

export function WaitStudy({loading,...props}:StudyProps & {loading:boolean}) {
  const [shape, setShape] = useState<typeof shapes[number]>("linear");
  const [size, setSize] = useState<typeof sizes[number]>("default");
  const [wave, setWave] = useState(true);
  const [contained, setContained] = useState(true);
  const [still, setStill] = useState(false);
  const [compact, setCompact] = useState(false);
  const [rtl, setRtl] = useState(false);
  const [value, setValue] = useState<number|undefined>(loading?undefined:62);
  const [run, setRun] = useState(0);
  const name = loading?"LoadingIndicator":"Progress";
  return <StudyLayout {...props} slug={loading?"loading-indicator":"progress"}>
    <header className="grid gap-2">
      <p className="text-label-large text-primary">Communication</p>
      <h1 className="wrap-anywhere text-headline-large sm:text-display-large">{name}</h1>
      <p className={note}>{loading?"Name the wait and clear it when the result arrives.":"The crests travel between two steady, rounded ends. Change the percentage to move the fill."}</p>
    </header>
    <div className="grid min-w-0 gap-9" data-still={still||undefined} data-density={compact?"compact":"default"}>
      <section aria-label="Playground" className="grid min-w-0 gap-7 lg:grid-cols-2">
        <Scene>
          <div className="grid w-full min-w-0 justify-items-center gap-3" dir={rtl?"rtl":"ltr"}>
            {loading ? <>
              <div className="grid size-12 place-items-center">{value === undefined && <LoadingIndicator key={run} label="Rendering preview" contained={contained}/>}</div>
              <span className="text-title-medium" dir="auto">{value === undefined?"Rendering preview":"Preview ready"}</span>
            </> : <Progress key={run} label="Preparing the final rehearsal mix for playback" value={value} shape={shape} size={size} wavy={wave}/>}
          </div>
        </Scene>
        <div className={section+" content-center"}>
          <h2 className="text-headline-small">{loading?"Preview render":"Mix preparation"}</h2>
          {loading ? <Switch checked={contained} onCheckedChange={setContained}>Contained</Switch> : <>
            <Choose label="Shape" values={shapes} value={shape} change={setShape}/>
            <Choose label="Size" values={sizes} value={size} change={setSize}/>
            <Switch checked={wave} onCheckedChange={setWave}>Wavy</Switch>
          </>}
          <div className={row}>
            <Button onClick={()=>{if (value === undefined) setRun(n=>n+1); setValue(undefined);}}>Replay wait</Button>
            {!loading && [0,38,62].map(n=><Button key={n} variant="tonal" selected={n===value} onClick={()=>setValue(n)}>{n}%</Button>)}
            <Button variant="tonal" onClick={()=>setValue(100)}>Complete</Button>
          </div>
          <div className={row}>
            <Switch checked={compact} onCheckedChange={setCompact}>Compact</Switch>
            <Switch checked={rtl} onCheckedChange={setRtl}>Right to left</Switch>
            <Switch checked={still} onCheckedChange={setStill}>Reduced motion</Switch>
          </div>
          <p className={note}>{loading ? "Tab to Replay wait and press Space. Choose Complete during the loop." : "Switch between 38% and 62% mid-flow. Tab to Complete and press Space to settle the wave. Replay wait removes the percentage."} Only the controls take focus. Both densities keep the same mark size.</p>
        </div>
      </section>
      {loading ? <>
        <section className={section}>
          <h2 className="text-headline-small">Plain and contained</h2>
          <p className={note}>A 40 px spinner in a 48 px slot. The disc stays still.</p>
          <div className="grid min-w-0 gap-4 sm:grid-cols-2">
            {["default","compact"].map(d=><div key={d} data-density={d} className="grid gap-4 rounded-extra-large bg-surface-container-low p-4">
              <h3 className="text-title-medium capitalize">{d} density</h3>
              <div className="grid grid-cols-2">
                {[false,true].map(disc=><div key={String(disc)} className="grid justify-items-center gap-2">
                  <LoadingIndicator contained={disc}/>
                  <span className="text-label-large">{disc?"Contained":"Plain"}</span>
                </div>)}
              </div>
            </div>)}
          </div>
        </section>
        <ListeningTest/>
      </> : <><Tracks/><Timeline/></>}
    </div>
    <Usage lines={loading?['{rendering && <LoadingIndicator label="Rendering" contained />}']:
      ['<Progress label="Analysis" value={fraction * 100} />','<Progress label="Preparing" shape="circular" wavy />']}/>
  </StudyLayout>;
}
