import { FileTools, MarkerTools, WaveformTools } from "./CueTools";
import { Button, Switch } from "@authentiq-tech/web";
import { Markers, Timeline, type MarkerKind } from "@authentiq-tech/web/audio";
import { useRef, useState } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Scene, Usage } from "./StudySamples";

const rate = 48000;
const length = 20 * rate;
const cues = [
  {id:"intro", kind:"worship", label:"Opening hymn", lane:"Choir", start:0, end:0.35},
  {id:"solo", kind:"lead", label:"Lead vocal", lane:"Soloist", start:0.35, end:0.7},
  {id:"close", kind:"prayer", label:"Closing prayer", lane:"Speech", start:0.8, end:1},
] as const;
const kinds: MarkerKind[] = ["marker","lead","good","bad","worship","sermon","prayer","announcements","other","note"];
const time = (frame: number) => "0:" + String(Math.floor(frame / rate)).padStart(2,"0");

export function CueStudy({timeline, ...props}: StudyProps & {timeline:boolean}) {
  const settings = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const [compact, condense] = useState(false);
  const [long, expand] = useState(false);
  const [frame, seek] = useState(7 * rate);
  const items = cues.map(cue => ({...cue, time:time(cue.start * length),
    label:long && cue.id === "close" ? "Closing prayer with the full congregation" : cue.label}));
  const selectedId = items.find(item => item.start * length === frame)?.id;
  function select(id:string) {
    const cue = items.find(item => item.id === id);
    if (cue && !live) seek(Math.min(length, Math.max(0, Math.round(cue.start * length))));
  }
  const controls = {label:"Rehearsal cues", disabled:live, selectedId, onSelect:select};
  return <StudyLayout {...props} slug={timeline ? "timeline":"markers"}>
    <header className="grid gap-2">
      <h1 className="text-headline-large sm:text-display-large">{timeline ? "Timeline":"Markers"}</h1>
      <p className="text-body-medium text-on-surface-variant">{timeline ? "Jump to the start of a clip. Each lane shows the same 20 seconds." : "Return to a named moment in the rehearsal."}</p>
    </header>
    <div data-density={compact ? "compact":"default"} className="grid min-w-0 gap-8">
      <div role="region" aria-label="Playground" className="grid min-w-0 items-center gap-7 lg:grid-cols-2"
        onKeyDown={event => {
          if (event.key === "l" && !event.repeat && !event.metaKey && !event.ctrlKey && !event.altKey) setLive(v => !v);
        }}>
        <Scene>
          <div className="grid w-full min-w-0 gap-4 compact:gap-3">
            <h2 className="text-title-medium">Rehearsal · Take 02</h2>
            {timeline ? <Timeline {...controls} clips={items} playhead={frame / length}/> : <Markers {...controls} markers={items}/>}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p role="status" className="min-w-24 text-label-large tabular-nums">{live ? "Locked":"File"} · {time(frame)}</p>
              <Switch checked={live} onCheckedChange={setLive}>Live input</Switch>
            </div>
          </div>
        </Scene>
        <section className="grid gap-4">
          <h2 className="text-headline-small">Try a file seek</h2>
          <p>Tab to a cue and press Space or Enter. Press L here to switch to live input. Press L again to resume file seeking.</p>
          <div ref={settings} className="grid gap-2 scroll-m-2" onChangeCapture={event => event.currentTarget.scrollIntoView({block:"nearest"})}>
            <p className="text-label-large tabular-nums lg:hidden">{live ? "Locked":"File"} · {time(frame)} · {compact ? "Compact":"Default"}</p>
            <div className="flex flex-wrap gap-4">
              <Switch checked={compact} onCheckedChange={condense}>Compact</Switch>
              <Switch checked={long} onCheckedChange={expand}>Long label</Switch>
            </div>
            <div><Button asChild disabled={live}><button type="button" onClick={() => {
              if (live) return;
              seek(0);
              settings.current?.scrollIntoView({block:"nearest"});
            }}>Replay from start</button></Button></div>
          </div>
          <p className="text-body-medium text-on-surface-variant">Simulated file positions at 48 kHz. Live input keeps the last file position and locks jumps. No audio plays.</p>
        </section>
      </div>
      {timeline ? <><WaveformTools/><FileTools/></> : <MarkerTools/>}
      <section className="gain-frames grid gap-4">
        <h2 className="text-headline-small">Simulated states</h2>
        <div inert className="grid gap-6 sm:grid-cols-2">
          {["Rest","Hover","Focus","Press","Selected","Disabled"].map(state => {
            const sample = {label:state, onSelect:select, disabled:state === "Disabled", selectedId:state === "Selected" ? "intro" : undefined};
            return <div key={state} data-frame={state} className="grid min-w-0 gap-2">
              <h3 className="text-title-small">{state}</h3>
              {timeline ? <Timeline {...sample} clips={[items[0]!]} playhead={0.35}/> : <Markers {...sample} markers={[items[0]!]}/>}
            </div>;
          })}
        </div>
      </section>
      {timeline ? <section className="grid gap-4" aria-label="Short clips">
        <h2 className="text-headline-small">Overlapping clips</h2>
        <p className="text-body-medium text-on-surface-variant">One-frame cues keep a visible dot, even at the file edges. These examples show the playhead over the middle cue.</p>
        <div inert>
          <Timeline label="One-frame cues" playhead={0.5} onSelect={()=>{}} clips={[
            {id:"first",lane:"Room",label:"First frame",start:0,end:1/length},
            {id:"bed",lane:"Room",label:"Room tone",start:0.2,end:0.7},
            {id:"middle",lane:"Room",label:"Clap",start:0.5,end:0.5+1/length},
            {id:"last",lane:"Room",label:"Last frame",start:1-1/length,end:1},
          ]}/>
        </div>
      </section> : <section className="grid gap-4">
        <h2 className="text-headline-small">Marker kinds</h2>
        <div inert>
          <Markers label="Marker kinds" markers={kinds.map(kind=>({kind,id:kind,label:kind[0]!.toUpperCase()+kind.slice(1)}))} onSelect={()=>{}}/>
        </div>
      </section>}
      <Usage lines={[timeline ? '<Timeline label="Take" clips={clips} playhead={frame / length}' : '<Markers label="Cues" markers={markers}', '  disabled={live} selectedId={current} onSelect={jump} />']}/>
    </div>
  </StudyLayout>;
}
