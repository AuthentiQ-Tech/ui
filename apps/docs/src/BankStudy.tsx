import { Button, Switch } from "@authentiq-tech/web";
import { ChannelStrip, StripBank, createSignal, type StripBankHandle, type StripChannel } from "@authentiq-tech/web/audio";
import { useEffect, useRef, useState } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Scene, Usage } from "./StudySamples";

const levels = [-14, -22, -8, -32];
const initial = ["Pulpit", "Lectern", "Choir", "Keys"].map((name, i) => ({
  name, id: String(i + 1), fader: [-6, 0, -3, -9][i]!, pan: [0, -20, 30, 0][i]!, mute: i === 1, solo: false,
}));
const row = "flex flex-wrap items-center gap-3";
const note = "text-body-medium text-on-surface-variant";

function ScaleSample({ trim, size }: { trim: boolean; size: "default" | "touch" }) {
  const [fader, setFader] = useState(0);
  const [pan, setPan] = useState(0);
  const [mute, setMute] = useState(false);
  const [solo, setSolo] = useState(false);
  return <ChannelStrip name={trim ? "Trim" : "Gain"} trim={trim} size={size} level={-18}
    fader={fader} onFaderLive={setFader} onFaderCommit={setFader}
    pan={pan} onPanLive={setPan} onPanCommit={setPan}
    mute={mute} solo={solo} onMuteChange={setMute} onSoloChange={setSolo}/>;
}

export function BankStudy({ bank, ...props }: StudyProps & { bank: boolean }) {
  const preview = useRef<HTMLDivElement>(null);
  const bankRef = useRef<StripBankHandle>(null);
  const [slow, slowDown] = useState(false);
  const [compact, condense] = useState(false);
  const [touch, enlarge] = useState(false);
  const [long, extend] = useState(false);
  const [still, reduce] = useState(false);
  const [running, play] = useState(false);
  const [missing, lose] = useState(false);
  const [signals] = useState(() => levels.map(v => createSignal(v)));
  const [channels, update] = useState(initial);
  const [selected, select] = useState("1");
  const [commits, count] = useState(0);
  const target = bank ? 2 : 0;
  const size = touch ? "touch" : "default";
  const lanes = channels.map((c, i) => ({
    ...c, level: signals[i]!, name: long && i === target ? "North balcony choir and orchestra" : c.name,
  }));
  const first = lanes[0]!;
  const current = lanes.find(c => c.id === selected)!;
  useEffect(() => {
    let frame = 0;
    function send() {
      signals.forEach((signal, i) => signal.set(missing && i === target ? NaN : levels[i]! + (running ? ((frame + i) % 6 - 3) * 2 : 0)));
      frame++;
    }
    send();
    if (!running) return;
    const timer = setInterval(send, 100);
    return () => clearInterval(timer);
  }, [running, missing, signals, target]);

  function patch(id: string, change: Partial<Pick<StripChannel, "fader" | "pan" | "mute">>) {
    update(all => all.map(c => c.id === id ? { ...c, ...change } : c));
  }
  function solo(id: string, active: boolean) {
    update(all => all.map(c => ({ ...c, solo: active && c.id === id })));
  }
  function commit(id: string, change: { fader: number } | { pan: number }) {
    patch(id, change);
    count(n => n + 1);
  }
  function clip() {
    preview.current?.scrollIntoView({ block: "nearest" });
    bankRef.current?.reveal(lanes[target]!.id);
    const signal = signals[target]!;
    const previous = signal.getSnapshot();
    signal.set(0);
    signal.set(previous);
  }
  return <StudyLayout {...props} slug={bank ? "strip-bank" : "channel-strip"}>
    <header className="grid gap-2">
      <h1 className="wrap-anywhere text-headline-large sm:text-display-large">{bank ? "StripBank" : "ChannelStrip"}</h1>
      <p className={note}>{bank ? "Move between channels while the meters share one canvas." : "Set input trim, place the channel in stereo and listen in solo."}</p>
    </header>
    <div data-strip-study="" data-slow={slow || undefined} data-density={compact ? "compact" : "default"} data-still={still || undefined} className="grid min-w-0 gap-8">
      <div role="region" aria-label="Playground" className={bank ? "grid min-w-0 items-center gap-7 lg:grid-cols-3" : "grid min-w-0 items-center gap-7 lg:grid-cols-2"}>
        <div className={bank ? "min-w-0 lg:col-span-2" : "min-w-0"}>
          <Scene>
            <div ref={preview} className="grid w-full min-w-0 justify-items-center gap-4 py-5">
              {bank ? <StripBank ref={bankRef} selectedId={selected} label="Inputs" trim size={size} onSelect={select}
                groups={[{ id: "voice", label: "Speech", channels: lanes.slice(0, 2) }, { id: "band", label: "Music", channels: lanes.slice(2) }]}
                onFaderLive={(id, fader) => patch(id, { fader })} onFaderCommit={(id, fader) => commit(id, { fader })}
                onPanLive={(id, pan) => patch(id, { pan })} onPanCommit={(id, pan) => commit(id, { pan })}
                onMuteChange={(id, mute) => patch(id, { mute })} onSoloChange={solo} /> :
                <ChannelStrip {...first} trim size={size}
                  onFaderLive={fader => patch(first.id, { fader })} onFaderCommit={fader => commit(first.id, { fader })}
                  onPanLive={pan => patch(first.id, { pan })} onPanCommit={pan => commit(first.id, { pan })}
                  onMuteChange={mute => patch(first.id, { mute })} onSoloChange={active => solo(first.id, active)} />}
              <Button variant="tonal" onClick={clip} disabled={missing}>Clip input {target + 1}</Button>
            </div>
          </Scene>
        </div>
        <div className="grid min-w-0 gap-7">
          <section className="grid gap-4">
            <h2 className="text-headline-small">Signal and layout</h2>
            <div className={row}>
              <Switch checked={running} onCheckedChange={play}>Live levels</Switch>
              <Switch checked={missing} onCheckedChange={lose}>Signal loss</Switch>
              <Switch checked={long} onCheckedChange={extend}>Long name</Switch>
              <Switch checked={compact} onCheckedChange={condense}>Compact</Switch>
              <Switch checked={touch} onCheckedChange={enlarge}>Touch</Switch>
              <Switch checked={slow} onCheckedChange={slowDown}>Quarter speed</Switch>
              <Switch checked={still} onCheckedChange={reduce}>Reduced motion</Switch>
            </div>
            <p className={note}>{bank && "Use Left and Right on a name to cross groups. "}Press Enter on a name to {bank && "select it and "}clear its clip. Tab to trim or pan and use the arrows. Press Escape during a drag to restore the starting value.</p>
          </section>
          <section className="grid gap-3">
            <h2 className="text-headline-small">Local mix</h2>
            <p className={note}>Herald Mix Lab simulation with pre-mute levels. Press Solo again to return to the stream.</p>
            <div role="status" className="grid gap-1 text-label-large tabular-nums">
              <span>Input {selected} · {current.mute ? "Muted" : "Enabled"}</span>
              <span>Trim {current.fader.toFixed(1)} dB · Pan {(current.pan / 100).toFixed(2)}</span>
              <span>Monitor · {channels.some(c => c.solo) ? "Input " + channels.find(c => c.solo)?.id : "Stream"}</span>
              <span>Commits · {commits}</span>
            </div>
            <Button className="justify-self-start" variant="outlined" onClick={() => { bankRef.current?.reveal("1"); update(initial); select("1"); count(0); }}>Recall mix</Button>
          </section>
        </div>
      </div>
      <section aria-label="Fader scales" className="grid gap-4">
        <h2 className="text-title-large">Fader scales</h2>
        <p className={note}>At 0 dB, gain sits three quarters up the rail. Linear trim sits halfway up, between the two dots. Try dragging each handle and double-click to reset.</p>
        <div className="flex flex-wrap gap-4">
          <ScaleSample trim={false} size={size}/>
          <ScaleSample trim size={size}/>
        </div>
      </section>
      <section className="grid gap-4">
        <h2 className="text-title-large">Interaction states · Simulated</h2>
        <div inert className="flex flex-wrap gap-4">
          {["Rest", "Hover", "Focus", "Pressed", "Dragging", "Selected", "Loss"].map(frame =>
            <div key={frame} data-strip-frame={frame} data-progress-frame={frame === "Dragging" ? frame : undefined}>
              <ChannelStrip {...first} size={size} trim name={frame} level={frame === "Loss" ? NaN : -18}
                mute={frame === "Selected"} solo={false} pan={frame === "Dragging" ? -70 : 0} fader={-6}
                onFaderLive={() => {}} onFaderCommit={() => {}} onPanLive={() => {}} onPanCommit={() => {}}
                onMuteChange={() => {}} onSoloChange={() => {}} />
            </div>)}
        </div>
      </section>
      <Usage lines={bank ? ['<StripBank label="Inputs" groups={groups} trim', '  selectedId={selected} onSelect={select} {...actions} />'] : ['<ChannelStrip name="Pulpit" level={peak} trim', '  {...values} {...actions} />']}/>
    </div>
  </StudyLayout>;
}
