import { useRef, useState } from "react";
import { PlayPauseMorph, PlayIcon, SearchIcon } from "@authentiq-tech/icons";
import { ScrollView, Button, IconButton, NumberField, Switch, TextField, TopAppBar } from "@authentiq-tech/web";
import { SceneBar } from "@authentiq-tech/web/audio";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Usage } from "./StudySamples";

const row = "flex flex-wrap items-center gap-3";
const note = "text-body-medium text-on-surface-variant";
const base = {id:"", label:"Base"};
type Request = {action:"store" | "recall"; name:string} | {action:"clear"};

function Scenes({long, locked}:{long:boolean; locked:boolean}) {
  const [names,setNames] = useState(["Welcome","Music","Message"]);
  const [active,setActive] = useState("");
  const [draft,setDraft] = useState("");
  const [fade,setFade] = useState(2000);
  const [pending,setPending] = useState<Request>();
  const [result,setResult] = useState("Ready");
  const items = [base, ...names.map(name=>({id:name, label:long && name==="Music" ? "Music · Opening procession and welcome" : name, disabled:locked && name==="Music"}))];
  function request(next:Request) {
    setPending(next);
    setResult(next.action === "clear" ? "Clear to Base?" :
      (next.action === "recall" ? "Recall " : names.includes(next.name) ? "Replace " : "Store ") + next.name + "?");
  }
  function reply(accepted:boolean) {
    if (!pending) return;
    if (accepted && pending.action==="store" && Array.from(pending.name).length>64) {
      setResult("Store rejected. Use up to 64 characters.");
      setPending(undefined);
      return;
    }
    if (accepted) {
      if (pending.action==="store" && !names.includes(pending.name)) setNames([...names,pending.name]);
      if (pending.action!=="store") setActive(pending.action==="clear" ? "" : pending.name);
    }
    setResult(accepted ? "Session updated" : "Request rejected. The active scene is unchanged.");
    setPending(undefined);
  }
  return <>
    <SceneBar label="Service" scenes={items} selected={active} onSelect={name=>request(name ? {action:"recall",name} : {action:"clear"})}/>
    <div className={row}>
      <form className={row} onSubmit={e=>{
        e.preventDefault();
        if (!draft.trim()) return;
        request({action:"store",name:draft.trim()});
        setDraft("");
      }}>
        <div className="w-44"><TextField size="compact" label="Scene name" value={draft} onChange={e=>setDraft(e.target.value)}/></div>
        <Button type="submit" variant="tonal">Store</Button>
      </form>
      <div className="w-48"><NumberField label="Scene crossfade ms" size="compact" min={0} max={10000} step={100} snapOnCommit={false} value={fade} onValueChange={v=>setFade(v ?? 0)}/></div>
    </div>
    <p className="min-w-0 wrap-anywhere text-body-medium" role="status">
      Active · <bdi>{active || "Base"}</bdi> · {fade} ms<br/><bdi>{result}</bdi>
    </p>
    <div className={row}>
      <Button disabled={!pending} onClick={()=>reply(true)}>Confirm</Button>
      <Button disabled={!pending} variant="text" onClick={()=>reply(false)}>Reject</Button>
      <Button variant="tonal" onClick={()=>{setActive(active ? "" : "Welcome");setPending(undefined);setResult("Session replay");}}>Replay selection</Button>
    </div>
    <details className="min-w-0 max-w-full text-body-small text-on-surface-variant">
      <summary className="focus-ring cursor-pointer">Pending request</summary>
      <code dir="ltr" className="block wrap-anywhere">{pending ? JSON.stringify({type:"scene",version:2,...pending}) : "None"}</code>
    </details>
  </>;
}

function Header({long, locked, search}:{long:boolean; locked:boolean; search:()=>void}) {
  const [playing,setPlaying] = useState(false);
  const action = playing ? "Pause" : "Play";
  const [raised,setRaised] = useState(false);
  const pane = useRef<HTMLDivElement>(null);
  return <>
    <ScrollView ref={pane} className="w-full h-56 rounded-large bg-surface" tabIndex={0} role="region" aria-label="Session notes" onScroll={e=>setRaised(e.currentTarget.scrollTop>0)}>
      <TopAppBar className="sticky top-0 z-10" scrolled={raised} title={long ? "Herald Mix Lab · Sunday rehearsal for the full orchestra and choir" : "Herald Mix Lab"}
        subtitle={locked ? "Offline" : "Connected"}
        leading={<IconButton aria-label="Search docs" icon={<SearchIcon/>} onClick={search}/>}
        trailing={<Button disabled={locked} variant="tonal" leadingIcon={<PlayPauseMorph active={playing}/>} onClick={()=>setPlaying(!playing)}>
          <span className="grid">
            {["Play","Pause"].map(label => <span key={label} aria-hidden={label !== action}
              className={"col-start-1 row-start-1 " + (label !== action ? "invisible" : "")}>{label}</span>)}
          </span>
        </Button>}/>
      <ol className="grid gap-5 p-5 text-body-large">
        {["Check the stage inputs","Listen to the room microphones","Balance the choir","Set the monitor mix","Run the opening cue","Check the stream return","Save the rehearsal mix","Reset for the service"].map((line,i)=><li key={line}>{i+1} · {line}</li>)}
      </ol>
    </ScrollView>
    <div className={row}>
      <Button variant="tonal" onClick={()=>pane.current?.scrollTo(0,raised ? 0 : 96)}>Replay scroll</Button>
      <span role="status">{playing ? "Playing" : "Paused"} · {raised ? "Raised" : "At rest"}</span>
    </div>
  </>;
}

export function BarStudy({scene,...props}:StudyProps & {scene:boolean}) {
  const [slow,setSlow] = useState(false);
  const [still,setStill] = useState(false);
  const [compact,setCompact] = useState(false);
  const [rtl,setRtl] = useState(false);
  const [long,setLong] = useState(false);
  const [locked,setLocked] = useState(false);
  const [plain,setPlain] = useState(false);
  return <StudyLayout slug={scene ? "scene-bar" : "top-app-bar"} {...props}>
    <header className="grid gap-2">
      <h1 className="wrap-anywhere text-display-small">{scene ? "SceneBar" : "TopAppBar"}</h1>
      <p className="text-body-large">{scene ? "Request a scene, then confirm or reject the change." : "Scroll the rehearsal notes and watch the title lift above the list."}</p>
    </header>
    <section className="grid min-w-0 gap-5">
      <div className={plain ? "" : "paper-scene rounded-extra-large p-3 sm:p-8"}>
        <div data-bar-live="" data-still={still || undefined} data-slow={slow || undefined} data-density={compact ? "compact" : "default"} dir={rtl ? "rtl" : "ltr"}
          className={(plain ? "" : "aq-paper rounded-large p-3 sm:p-6 ")+"mx-auto grid min-w-0 max-w-3xl grid-cols-1 justify-items-start gap-5"}>
          {scene ? <Scenes long={long} locked={locked}/> : <Header long={long} locked={locked} search={props.search}/>}
        </div>
      </div>
      <div className={row}>
        <Switch checked={locked} onCheckedChange={setLocked}>{scene ? "Disable Music" : "Offline"}</Switch>
        <Switch checked={long} onCheckedChange={setLong}>Long labels</Switch>
        <Switch checked={compact} onCheckedChange={setCompact}>Compact</Switch>
        <Switch checked={rtl} onCheckedChange={setRtl}>Right to left</Switch>
        <Switch disabled={still} checked={slow} onCheckedChange={setSlow}>Quarter speed</Switch>
        <Switch checked={still} onCheckedChange={setStill}>Reduced motion</Switch>
        <Switch checked={plain} onCheckedChange={setPlain}>Plain surface</Switch>
      </div>
      <p className={note}>Herald Mix Lab · Local simulation. {scene ? "Tab to a scene and press Space. Base clears the scene. Enter stores a trimmed name. The latest request replaces the pending one. Crossfade changes the session value only." : "Focus the notes and press End or Home. Tab to Play and press Space. Offline locks playback. Search opens the docs."}</p>
    </section>
    <section className="grid min-w-0 gap-4">
      <h2 className="text-headline-small">{scene ? "40 px scenes" : "Small · 64 px minimum"}</h2>
      <p className={note}>Simulated states · Try the controls above for live feedback.</p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {["Rest","Hover","Focus","Pressed",scene ? "Selected" : "Scrolled","Disabled"].map(frame=>
          <figure key={frame} className="grid min-w-0 content-start gap-3 rounded-large bg-surface-container-low p-3">
            <figcaption className="text-label-large">{frame}</figcaption>
            <div inert data-frame={frame}>
              {scene ? <SceneBar label="Sample" scenes={[{...base,disabled:frame==="Disabled"}]} selected={frame==="Selected" ? "" : "other"}/> :
                <TopAppBar title="Rehearsal" scrolled={frame==="Scrolled"} trailing={<IconButton aria-label="Play" icon={<PlayIcon/>} disabled={frame==="Disabled"}/>}/>}
            </div>
          </figure>)}
      </div>
      <div inert data-density="compact">{scene ? <SceneBar label="Compact service" scenes={[base,{id:"end",label:"Closing"}]} selected="end"/> : <TopAppBar title="Rehearsal"/>}</div>
      <p className={note}>Compact · {scene ? "Closer labels, same target height." : "Title only, without actions or subtitle."}</p>
    </section>
    <Usage lines={scene ? ['import { SceneBar } from "@authentiq-tech/web/audio"','<SceneBar label="Service" scenes={items} selected={active} onSelect={requestScene} />'] : ['import { TopAppBar } from "@authentiq-tech/web"','<TopAppBar title="Rehearsal" scrolled={offset > 0} leading={search} trailing={play} />']}/>
  </StudyLayout>;
}
