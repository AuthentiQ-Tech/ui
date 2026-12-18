import { Switch } from "@authentiq-tech/web";
import { BusSection, createSignal, type BusFrame } from "@authentiq-tech/web/audio";
import { useEffect, useRef, useState } from "react";

function sample(time: number, target: number): BusFrame {
  const shortTerm = target + 3 * Math.sin(time / 24) + 1.5 * Math.cos(time / 7) + Math.sin(time / 2);
  return {
    momentary: shortTerm + 2 * Math.sin(time * 2), shortTerm, integrated: target - 0.3,
    truePeak: -2 + Math.cos(time), loudness: 1.8, limiter: 0.4, lra: 6.7,
    correlation: 0.42 + 0.48 * Math.sin(time / 3),
  };
}

function series(target: number, offset = 0) {
  return Array.from({length: 600}, (_, i) => sample(i - 599 + offset, target).shortTerm);
}

export function BroadcastStudy() {
  const [running, run] = useState(false);
  const [loss, lose] = useState(false);
  const [stream] = useState(() => createSignal<BusFrame | null>(sample(0, -16)));
  const [history] = useState(() => createSignal<readonly number[]>(series(-16)));
  const [radio] = useState(() => series(-23, -18));
  const controls = useRef<HTMLDivElement>(null);
  function reveal() {
    const bar = controls.current;
    if (!bar) return;
    const result = bar.nextElementSibling?.querySelector("dd");
    if (result && (bar.getBoundingClientRect().top < 6 || result.getBoundingClientRect().bottom > window.innerHeight - 8)) {
      bar.scrollIntoView({ block:"start" });
    }
  }
  const tick = useRef(0);
  useEffect(() => {
    const publish = () => stream.set(loss ? null : sample(tick.current / 20, -16));
    publish();
    if (!running) return;
    const timer = setInterval(() => {
      tick.current++;
      publish();
      if (tick.current % 20 === 0) {
        history.set([...history.getSnapshot().slice(1), stream.getSnapshot()?.shortTerm ?? NaN]);
      }
    }, 50);
    return () => clearInterval(timer);
  }, [history, running, loss, stream]);

  return <section aria-label="Broadcast telemetry" className="grid min-w-0 gap-4">
    <h2 className="text-headline-small">Herald Mix Lab · Broadcast outputs</h2>
    <p className="text-body-medium text-on-surface-variant">
      Compare short-term loudness with each output’s target band. Each trace spans ten minutes from −40 to −8 LUFS.
      The marker below each report shows stereo correlation from −1 to +1. The delay beside the name comes from a separate health check.
    </p>
    <div ref={controls} className="flex scroll-mt-2 flex-wrap gap-3">
      <Switch checked={running} onCheckedChange={v => { run(v); reveal(); }}>Run Stream</Switch>
      <Switch checked={loss} onCheckedChange={v => { lose(v); reveal(); }}>Drop Stream</Switch>
    </div>
    <BusSection label="Loudness and processing" buses={[
      {id:"stream", name:"Stream", frame:stream, latencyMs:100, history, targetLufs:-16},
      {id:"radio", name:"Radio", frame:sample(-18, -23), latencyMs:2000, history:radio, targetLufs:-23},
    ]}/>
    <p className="text-body-medium text-on-surface-variant">Simulated data. Radio stays fixed for comparison. Missing seconds leave gaps in Stream’s history.</p>
  </section>;
}
