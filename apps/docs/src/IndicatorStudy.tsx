import { HeadphonesIcon, RefreshIcon } from "@authentiq-tech/icons";
import { Badge, Button, Card, StatusIndicator, Switch } from "@authentiq-tech/web";
import { useState, type ReactNode } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Choose, Scene, Usage } from "./StudySamples";

const row = "flex flex-wrap items-center gap-4";
const section = "grid min-w-0 gap-4";
const title = "text-headline-small";
const note = "text-body-medium text-on-surface-variant";
const tile = "grid content-center justify-items-start gap-5 rounded-extra-large bg-surface-container-low p-5";
const tones = ["error","primary","neutral"] as const;
const kinds = ["dot","count","empty large","label"] as const;
const states = ["neutral","info","success","warning","error"] as const;
const names = {neutral:"Idle", info:"Connecting", success:"Connected", warning:"Unstable", error:"Offline"};
const sizes = {small:"sm", medium:"md", large:"lg"} as const;
const counts = [0,1,9,10,99,999,1250];

function Diagnostics() {
  const [faults,setFaults] = useState(false);
  return <section className={section} aria-label="Diagnostics">
    <h2 className={title}>Herald Mix · Diagnostics</h2>
    <p className={note}>Compare two local snapshots. The engine reports underruns and overruns. The recorder counts dropouts separately.</p>
    <Card className={row}>
      <span className="w-20 text-label-large tabular-nums">CPU {faults?"47.8":"12.0"}%</span>
      {["underruns","overruns","dropouts"].map((label,i)=>{
        const count = faults ? [1250,2,3][i] : 0;
        return <Badge key={label} animate={false} tone={count?"error":"neutral"}>{`${count} ${label}`}</Badge>;
      })}
      <Button variant="tonal" onClick={()=>setFaults(!faults)}>{faults?"Reset counters":"Simulate faults"}</Button>
    </Card>
  </section>;
}

function Badges({standard}:{standard:ReactNode}) {
  const [kind,setKind] = useState<typeof kinds[number]>("count");
  const [count,setCount] = useState(9);
  const [tone,setTone] = useState<typeof tones[number]>("error");
  const [visible,setVisible] = useState(true);
  const [animate,setAnimate] = useState(true);
  const [step,setStep] = useState(0);
  const props = {visible, animate, tone};
  const sample = kind==="label" ? <Badge {...props}>Live</Badge> :
    <Badge {...props} aria-label={kind==="count"?`${count} unread`:"Unread"} size={kind==="empty large"?"large":"dot"} {...(kind==="count"?{count}:{})}/>;
  return <>
    <section aria-label="Playground" className="grid gap-7 lg:min-h-96 lg:grid-cols-2">
      <Scene>
        <div className="relative grid size-16 place-items-center rounded-full bg-secondary-container text-on-secondary-container">
          <HeadphonesIcon className="size-8"/>
          <span className="absolute start-3/4 top-0 flex">{sample}</span>
        </div>
        <span className="text-title-medium">Monitor alerts</span>
        <span className={note}>{!visible?"Hidden":kind==="count"?`${count} unread`:kind==="label"?"Live session":"Unread"}</span>
      </Scene>
      <div className="grid content-center gap-4">
        <h2 className="text-title-medium">Form</h2>
        <Choose label="Form" values={kinds} value={kind} change={setKind}/>
        <h2 className="text-title-medium">Tone</h2>
        <Choose label="Tone" values={tones} value={tone} change={setTone}/>
        {kind==="count" && <div className="flex flex-wrap gap-2">{counts.map(n=>
          <Button key={n} variant="tonal" selected={count===n} onClick={()=>setCount(n)}>{n}</Button>)}</div>}
        <div className={row}>
          <Switch checked={visible} onCheckedChange={setVisible}>Visible</Switch>
          <Switch checked={animate} onCheckedChange={setAnimate}>Animate</Switch>
        </div>
      </div>
    </section>
    <section className={section}>
      <h2 className={title}>Sizes and tones</h2>
      <p className={note}>The dot is 6 px. Empty and counted badges start at 16 px. Text labels are 20 px tall and keep the full value.</p>
      <div className="grid gap-3 sm:grid-cols-3">{tones.map(t=><div key={t} className={tile}>
        <h3 className="text-title-medium capitalize">{t}</h3>
        <div className={row}><Badge tone={t}/><Badge tone={t} size="large"/><Badge tone={t} count={7}/><Badge tone={t}>Live</Badge></div>
      </div>)}</div>
    </section>
    <section className={section}>
      <h2 className={title}>Count and motion</h2>
      <p className={note}>Zero stays visible. Try the last step to see 1250 shorten to 999+. Toggle visibility above to fade the badge in place.</p>
      <div className={row}>{counts.map(n=><Badge count={n} key={n}/>)}</div>
      <div className={row}>
        <Button leadingIcon={<RefreshIcon/>} onClick={()=>setStep((step+1)%counts.length)}>Next count</Button>
        <Badge count={counts[step]!}/>{standard}
      </div>
    </section>
    <Diagnostics/>
    <Usage lines={[`<Badge tone="${tone}"`, !visible && "  visible={false}", !animate && "  animate={false}",
      kind==="label"?">Live</Badge>":kind==="count"?`  count={${count}} aria-label="${count} unread" />`:
      `  size="${kind==="dot"?"dot":"large"}" aria-label="Unread" />`]}/>
  </>;
}

function Connections() {
  const [engine,setEngine] = useState(true);
  const [linked,setLinked] = useState(false);
  const [speech,setSpeech] = useState(false);
  return <section className={section} aria-label="Connections">
    <h2 className={title}>Herald Mix · Connections and speech</h2>
    <p className={note}>Change each signal independently in this local example. Speech updates stay still during monitoring.</p>
    <Card className="grid gap-6 sm:grid-cols-3">
      <div className={section}><Switch checked={engine} onCheckedChange={setEngine}>Engine</Switch>
        <StatusIndicator status={engine?"success":"error"}>{engine?"Connected":"Offline"}</StatusIndicator></div>
      <div className={section}><Switch checked={linked} onCheckedChange={setLinked}>Console</Switch>
        <StatusIndicator status={linked?"success":"warning"}>{linked?"Console linked":"Console down"}</StatusIndicator></div>
      <div className={section}><Switch checked={speech} onCheckedChange={setSpeech}>Speech</Switch>
        <StatusIndicator animate={false} status={speech?"info":"neutral"}>{speech?"Speech active":"Speech idle"}</StatusIndicator></div>
    </Card>
  </section>;
}

function Lamps({standard}:{standard:ReactNode}) {
  const [state,setState] = useState<typeof states[number]>("success");
  const [variant,setVariant] = useState<"plain"|"tonal">("tonal");
  const [size,setSize] = useState<keyof typeof sizes>("medium");
  const [solo,setSolo] = useState(false);
  const [animate,setAnimate] = useState(true);
  const [step,setStep] = useState(0);
  const current = states[step]!;
  const props = {status:state, variant, size:sizes[size], animate};
  return <>
    <section aria-label="Playground" className="grid gap-7 lg:min-h-96 lg:grid-cols-2">
      <Scene>
        <span className="text-title-large">Audio engine</span>
        {solo ? <StatusIndicator {...props} aria-label={names[state]}/> : <StatusIndicator {...props}>{names[state]}</StatusIndicator>}
        {solo && <span className={note}>{names[state]}</span>}
      </Scene>
      <div className="grid content-center gap-4">
        <h2 className="text-title-medium">Status</h2>
        <Choose label="Status" values={states} value={state} change={setState}/>
        <Choose label="Surface" values={["plain","tonal"] as const} value={variant} change={setVariant}/>
        <Choose label="Size" values={["small","medium","large"] as const} value={size} change={setSize}/>
        <div className={row}>
          <Switch checked={solo} onCheckedChange={setSolo}>Lamp only</Switch>
          <Switch checked={animate} onCheckedChange={setAnimate}>Animate</Switch>
        </div>
      </div>
    </section>
    <section className={section}>
      <h2 className={title}>States and surfaces</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">{states.map(s=><div key={s} className={tile}>
        <h3 className="text-title-medium capitalize">{s}</h3>
        {(["plain","tonal"] as const).map(v=><StatusIndicator key={v} variant={v} status={s}>{names[s]}</StatusIndicator>)}
        <div className={row}>{(["plain","tonal"] as const).map(v=><StatusIndicator key={v} variant={v} status={s} aria-label={names[s]}/>)}</div>
      </div>)}</div>
    </section>
    <section className={section}>
      <h2 className={title}>Sizes and motion</h2>
      <p className={note}>One soft halo marks the change. The lamp then rests. Reduced motion skips the halo.</p>
      <div className="grid gap-3 sm:grid-cols-3">{Object.values(sizes).map((s,i)=><div className={tile} key={s}>
        <span className={note}>{["Small · 8","Medium · 10","Large · 12"][i]} px</span>
        <StatusIndicator status={current} size={s}>{names[current]}</StatusIndicator>
      </div>)}</div>
      <div className={row}><Button leadingIcon={<RefreshIcon/>} onClick={()=>setStep((step+1)%states.length)}>Next state</Button>{standard}</div>
    </section>
    <Connections/>
    <Usage lines={[`<StatusIndicator status="${state}"`,`  variant="${variant}" size="${sizes[size]}"`, !animate && "  animate={false}",
      solo?`  aria-label="${names[state]}" />`:`>${names[state]}</StatusIndicator>`]}/>
  </>;
}

export function IndicatorStudy({status,...props}:StudyProps & {status:boolean}) {
  const standard = <Switch checked={props.theme.motion==="standard"} onCheckedChange={v=>props.setTheme({...props.theme,motion:v?"standard":"expressive"})}>Standard motion</Switch>;
  return <StudyLayout slug={status?"status-indicator":"badge"} {...props}>
    <header className="grid gap-2">
      <p className="text-label-large text-primary">Selection / {status?"AuthentiQ":"Material 3 Expressive"}</p>
      <h1 className="break-words text-headline-large sm:text-display-large">{status?"StatusIndicator":"Badge"}</h1>
      <p className="text-body-large text-on-surface-variant">{status?"Pair a steady lamp with a short name for the current state.":"Mark unread activity, count notifications or show an exact value."}</p>
    </header>
    {status?<Lamps standard={standard}/>:<Badges standard={standard}/>}
  </StudyLayout>;
}
