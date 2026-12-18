import { Switch } from "@authentiq-tech/web";
import { RecordControls, Transport } from "@authentiq-tech/web/audio";
import { useEffect, useRef, useState } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Scene, Usage } from "./StudySamples";

const note = "text-body-medium text-on-surface-variant";
const sampleRate = 48000;
const step = 5 * sampleRate;
const fileLength = 20 * sampleRate;

export function PlaybackStudy({record, ...props}: StudyProps & {record: boolean}) {
  const [compact, condense] = useState(false);
  const [offline, disconnect] = useState(false);
  const [live, setLive] = useState(record);
  const [playing, play] = useState(false);
  const [looping, loop] = useState(false);
  const [frame, seek] = useState(step);
  const [recording, confirmTake] = useState(false);
  const [reject, failNext] = useState(true);
  const [pending, request] = useState<boolean | null>(null);
  const [failed, fail] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (pending === null) return;
    const timer = setTimeout(() => {
      const denied = reject || offline;
      if (!denied) confirmTake(pending);
      fail(denied);
      failNext(false);
      request(null);
    }, 800);
    return () => clearTimeout(timer);
  }, [pending, reject, offline]);

  const locked = offline || (!live && !recording);
  const message = offline ? "Offline" : !live && !recording ? "Select live input" :
    failed ? "Rejected · Try again" : pending !== null ? "Awaiting reply" :
    recording ? "service · 24-bit" : "2 channels armed";

  return <StudyLayout {...props} slug={record ? "record-controls" : "transport"}>
    <header className="grid gap-2">
      <h1 className="wrap-anywhere text-headline-large sm:text-display-large">{record ? "RecordControls" : "Transport"}</h1>
      <p className={note}>{record ? "Start a take and check the recorder’s reply." : "Cue the rehearsal and repeat the full take."}</p>
    </header>
    <div data-density={compact ? "compact" : "default"} className="grid min-w-0 gap-8">
      <div role="region" aria-label="Playground" className="grid min-w-0 items-center gap-7 lg:grid-cols-2">
        <Scene>
          <div ref={panel} className="grid w-full min-w-0 max-w-75 scroll-m-2 gap-4">
            <h2 className="text-title-medium">{live ? "Live input" : "Rehearsal · Take 02"}</h2>
            <div className={record ? "flex items-center gap-3 compact:gap-2" : "grid min-w-0 gap-4"}>
              <Transport label="Session transport" playing={playing} disabled={offline} onPlayChange={play}
                looping={looping} {...live || record ? {} : {
                  onLoopChange: loop,
                  onStop: () => {play(false); seek(0);},
                  onSkipStart: () => seek(0),
                  onSeekBack: () => seek(Math.max(0, frame - step)),
                  onSeekForward: () => seek(Math.min(fileLength, frame + step)),
                }}/>
              <p className="text-label-large tabular-nums">{playing ? "Playing" : "Paused"}{!record && !live && " · " + frame / sampleRate + " / 20 s"}</p>
            </div>
            {record && <>
              <RecordControls label="Take" recording={recording} pending={pending !== null} disabled={locked}
                onRecordChange={next => {
                  fail(false);
                  request(next);
                  panel.current?.scrollIntoView({block:"nearest"});
                }}/>
              <p role="status" className={failed ? "text-label-large text-error" : "text-label-large text-on-surface-variant"}>{message}</p>
            </>}
          </div>
        </Scene>
        <section className="grid gap-4">
          <h2 className="text-title-medium">Herald Mix Lab · Simulation</h2>
          <div className="flex flex-wrap gap-4">
            <Switch checked={live} disabled={recording || pending !== null} onCheckedChange={v => {setLive(v); fail(false); loop(false);}}>Live input</Switch>
            <Switch checked={offline} disabled={pending !== null} onCheckedChange={disconnect}>Offline</Switch>
            <Switch checked={compact} onCheckedChange={condense}>Compact</Switch>
            {record && <Switch checked={reject} disabled={pending !== null} onCheckedChange={failNext}>Reject next request</Switch>}
          </div>
          <p className={note}>{record ? "Press Space on Play, then Tab to Record. The first request fails. Retry with Space and wait for Recording before stopping. Playback stays independent." : "Tab to Play and press Space twice. Seek in five-second steps. Stop returns to zero. The clock only changes on cue commands."}</p>
          <p className={note}>Live input hides file commands. This demo sends no audio.</p>
        </section>
      </div>
      <section className="grid gap-4">
        <h2 className="text-headline-small">Control states</h2>
        <div inert className="grid gap-6 sm:grid-cols-3">
          {["Rest", "Hover", "Focus", "Pressed", "Selected", "Disabled"].map(state =>
            <div key={state} data-frame={state} className="grid justify-items-start gap-3">
              <h3 className="text-title-small">{state}</h3>
              {record ? <RecordControls label={state} recording={state === "Selected"} disabled={state === "Disabled"} onRecordChange={request}/> :
                <Transport label={state} playing={state === "Selected"} disabled={state === "Disabled"} onPlayChange={play}/>}
            </div>)}
        </div>
      </section>
      <Usage lines={record ? ['<RecordControls label="Take" recording={recording}', '  pending={pending} onRecordChange={sendRequest} />'] :
        ['<Transport label="Playback" playing={playing}', '  onPlayChange={play} looping={looping} onLoopChange={loop} />']}/>
    </div>
  </StudyLayout>;
}
