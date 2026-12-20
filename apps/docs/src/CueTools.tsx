import { Button, Switch } from "@authentiq-tech/web";
import { Markers, Timeline, type MarkerItem } from "@authentiq-tech/web/audio";
import { useEffect, useRef, useState } from "react";

const rate = 48000;
const length = 20 * rate;
const tools = "grid min-w-0 max-w-xl gap-4";
const hint = "text-body-medium text-on-surface-variant";

const samples = Array.from({length:8000}, (_, i) =>
  Math.sin(i*7) * (0.08 + 0.8 * Math.sin(i/540)**2 * Math.cos(i/73)**2));

export function WaveformTools() {
  useEffect(() => {
    if (location.hash === "#waveform") document.getElementById("waveform")?.scrollIntoView({block:"center"});
  }, []);
  const [frame,seek] = useState(5250);
  const [loop,change] = useState<readonly [number,number] | null>([3200,9400]);
  const [locked,lock] = useState(false);
  const [missing,hide] = useState(false);
  return <section className={tools} id="waveform" aria-label="Waveform">
    <h2 className="text-headline-small">Waveform</h2>
    <p className={hint}>Select part of this simulated take. Tap to seek. Zoom follows the playhead. Press comma or period on the ruler to move the loop by 0.01 s.</p>
    <Timeline label="Spoken take" clips={[]} playhead={frame/20000} disabled={locked}
      file={{id:"speech",length:20000,sampleRate:1000,peaks:missing ? [] : samples,loop,onSeek:seek,onLoopChange:change}}/>
    <div className="flex flex-wrap items-center gap-4">
      <Switch checked={locked} onCheckedChange={lock}>Lock take</Switch>
      <Switch checked={missing} onCheckedChange={hide}>Missing peaks</Switch>
      <Button variant="text" disabled={locked} onClick={()=>{seek(5250);change([3200,9400]);}}>Restore loop</Button>
    </div>
  </section>;
}

export function FileTools() {
  const [frame,seek] = useState(7 * rate);
  const [loop,change] = useState<readonly [number,number] | null>(null);
  const [live,lock] = useState(false);
  return <section className={tools} aria-label="Loop editor" onKeyDown={event=>{
    if (event.key === "l" && !event.repeat && !event.altKey && !event.ctrlKey && !event.metaKey) lock(v=>!v);
  }}>
    <h2 className="text-headline-small">Seek and loop</h2>
    <p className={hint}>This separate 20-second file starts at 0:07. Click to seek or drag in either direction to set a loop. Escape cancels a drag. Press L to lock the file.</p>
    <Timeline label="File ruler" clips={[]} playhead={frame/length} disabled={live}
      file={{id:"take-02",length,sampleRate:rate,loop,onSeek:seek,onLoopChange:change}}/>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <span role="status" className="text-label-large tabular-nums">{frame} frames</span>
      <Button variant="tonal" disabled={live || !loop} onClick={()=>change(null)}>Clear loop</Button>
    </div>
    <p className={hint}>Arrows move a second. Home and End reach the file limits. Hold Shift with those keys to set a loop from the playhead. Delete clears it.</p>
    <p className={hint}>With the ruler focused, zoom with the wheel or + and −. Pan with Shift and the wheel or Page Up and Page Down.</p>
  </section>;
}

export function MarkerTools() {
  const [recording,record] = useState(true);
  const [selected,select] = useState(true);
  const [markers,update] = useState<MarkerItem[]>([]);
  const counter = useRef(0);
  const permission = useRef<HTMLParagraphElement>(null);
  const noteField = useRef<HTMLInputElement>(null);
  const status = useRef<HTMLParagraphElement>(null);

  return <section className={tools} aria-label="Marker capture">
    <h2 className="text-headline-small">Mark a live take</h2>
    <p className={hint}>This separate live take is held at 0:07. Add several markers at that position. During live input, recording enables capture and seeking stays locked. Lead requires a selected channel.</p>
    <div className="flex flex-wrap gap-4" onChangeCapture={()=>permission.current?.scrollIntoView({block:"nearest"})}>
      <Switch checked={recording} onCheckedChange={record}>Recording</Switch>
      <Switch checked={selected} onCheckedChange={select}>Channel 01</Switch>
    </div>
    <p aria-live="polite" ref={permission} className="scroll-m-2 text-label-large tabular-nums">{!recording ? "Capture locked" : selected ? "All kinds available" : "Lead locked"}</p>
    <Markers label="Live markers" markers={markers} disabled capture={{
      canMark:recording,canLead:selected,noteRef:noteField,
      feedback:<p role="status" ref={status} className="scroll-m-2 text-label-large tabular-nums">
        {markers.length ? markers.length + " added · Last at 0:07" : "No markers yet"}
      </p>,
      onMark(kind,note) {
        const label = kind === "lead" ? "Lead · Channel 01" : note || kind[0]!.toUpperCase()+kind.slice(1);
        const marker = {id:String(++counter.current),kind,label,time:"0:07"};
        update(old=>[marker,...old]);
        status.current?.scrollIntoView({block:"nearest"});
        if (note) noteField.current?.scrollIntoView({block:"nearest"});
      },
    }}/>
  </section>;
}
