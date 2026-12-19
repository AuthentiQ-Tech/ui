import { Button, Card, Switch } from "@authentiq-tech/web";
import {
  createSignal,
  DecisionReadout,
  RecordControls,
  RoutingMatrix,
  SceneBar,
  StripBank,
  Timeline,
  Transport,
  type RoutePoint,
  type StripChannel,
} from "@authentiq-tech/web/audio";
import { useEffect, useRef, useState } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Scene, Usage } from "./StudySamples";

const initial = [
  { source: "Pulpit", destination: "House" },
  { source: "Choir", destination: "Stream" },
];
const sides = ["Stream L", "Stream R", "Radio L", "Radio R"];
const outputs = ["1", "2", "3", "4", "5", "6"];
const scenes = ["Welcome", "Message"];
const row = "flex flex-wrap items-center gap-4";

function Console() {
  const [scene, setScene] = useState("Welcome");
  const [pending, request] = useState<{ id: number; name: string } | null>(null);
  const generation = useRef(0);
  const recall = useRef<HTMLDivElement>(null);
  const sceneRow = useRef<HTMLDivElement>(null);
  const loss = useRef<HTMLInputElement>(null);
  const devices = useRef<HTMLDivElement>(null);
  const [seconds, seek] = useState(6);
  const [lost, setLost] = useState(false);
  const [status, report] = useState("Ready");
  const [playing, play] = useState(false);
  const [recording, record] = useState(false);
  const [selected, select] = useState("Pulpit");
  const [patch, setPatch] = useState(["1", "2", "3", "4"]);
  const [devicesOn, connect] = useState([true, true]);
  const [channels, setChannels] = useState<StripChannel[]>(() =>
    ["Pulpit", "Aisle", "Boom", "Choir"].map((name, i) => ({
      id: name,
      name,
      level: createSignal([-14, -20, -8, -28][i] ?? -28),
      fader: -6,
      pan: 0,
      mute: false,
      solo: false,
    })),
  );
  useEffect(() => {
    if (!playing) return;
    if (seconds >= 20) {
      play(false);
      return;
    }
    const timer = setTimeout(() => seek(seconds + 1), 1000);
    return () => clearTimeout(timer);
  }, [playing, seconds]);
  function edit(id: string, values: Partial<StripChannel>) {
    setChannels((current) => current.map((c) => (c.id === id ? { ...c, ...values } : c)));
  }
  const gain = (id: string, fader: number) => edit(id, { fader });
  const balance = (id: string, pan: number) => edit(id, { pan });
  const matrix = useRef<HTMLDivElement>(null);
  function disconnect() {
    // Preserve a keyboard destination when the connection controls disappear.
    if (!lost && recall.current?.contains(document.activeElement))
      loss.current?.focus({ preventScroll: true });
    if (!lost && devices.current?.contains(document.activeElement)) {
      matrix.current?.focus({ preventScroll: true });
    }
    setLost(!lost);
    generation.current++;
    request(null);
    report(lost ? "Restored" : "Offline");
  }
  useEffect(() => {
    function interrupt(e: KeyboardEvent) {
      if (
        e.key.toLowerCase() === "l" &&
        !e.repeat &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        !document.querySelector('[role="dialog"]')
      )
        disconnect();
    }
    window.addEventListener("keydown", interrupt);
    return () => window.removeEventListener("keydown", interrupt);
  });
  function toggleBus(bus: number) {
    const other = 1 - bus;
    if (!devicesOn[bus] && devicesOn[other]) {
      const next = [...patch];
      const reserved = next.slice(2 * other, 2 * other + 2);
      for (const i of [2 * bus, 2 * bus + 1]) {
        if (reserved.includes(next[i]!)) next[i] = outputs.find((d) => !next.includes(d))!;
      }
      setPatch(next);
    }
    connect(devicesOn.map((on, i) => (i === bus ? !on : on)));
  }
  function reply(ok: boolean) {
    if (!pending || pending.id !== generation.current || lost) return;
    if (ok) {
      setScene(pending.name);
      edit("Pulpit", { fader: pending.name === "Message" ? 0 : -6 });
    }
    report(ok ? "Accepted" : "Rejected");
    request(null);
    sceneRow.current
      ?.querySelectorAll("button")
      [scenes.indexOf(pending.name)]?.focus({ preventScroll: true });
    recall.current?.scrollIntoView({ block: "nearest" });
  }
  const assigned = (bus: number) => (devicesOn[bus] ? patch.slice(2 * bus, 2 * bus + 2).join("/") : "off");
  return (
    <section className="mx-auto grid w-full min-w-0 max-w-138 grid-cols-1 gap-5 lg:max-w-none">
      <div className="paper-scene grid min-w-0 grid-cols-1 gap-4 rounded-extra-large-increased p-2 sm:p-4 lg:flex">
        <Card
          variant="paper"
          className="grid min-w-0 grid-cols-1 content-start gap-4 rounded-extra-large p-4 lg:min-w-126 lg:flex-1"
        >
          <div ref={recall} className="grid min-w-0 scroll-m-2 gap-3">
            <div className={row}>
              <SceneBar
                ref={sceneRow}
                key={String(lost)}
                label="Service"
                selected={scene}
                scenes={scenes.map((id) => ({ id, label: id, disabled: lost }))}
                onSelect={(name) => {
                  request({ id: ++generation.current, name });
                  report("Waiting");
                  recall.current?.scrollIntoView({ block: "nearest" });
                }}
              />
              <Switch ref={loss} checked={lost} onChange={disconnect}>
                Loss
              </Switch>
            </div>
            <div key={pending?.id ?? "idle"} className="flex items-center gap-2">
              <Button disabled={!pending} onClick={() => reply(true)}>
                Accept
              </Button>
              <Button variant="tonal" disabled={!pending} onClick={() => reply(false)}>
                Reject
              </Button>
            </div>
            <p role="status" className="text-label-large text-on-surface-variant">
              {status} · {pending?.name ?? scene} · {selected}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Transport
              label="Session transport"
              playing={playing}
              onPlayChange={(next) => {
                if (next && seconds === 20) seek(0);
                play(next);
              }}
              onStop={() => {
                play(false);
                seek(0);
              }}
            />
            <RecordControls label="Take" recording={recording} onRecordChange={record} />
          </div>
          <StripBank
            label="Channels"
            groups={[{ id: "room", label: "Room", channels }]}
            selectedId={selected}
            onSelect={select}
            onFaderLive={gain}
            onFaderCommit={gain}
            onPanLive={balance}
            onPanCommit={balance}
            onMuteChange={(id, mute) => edit(id, { mute })}
            onSoloChange={(id, solo) => edit(id, { solo })}
          />
        </Card>
        <Card
          variant="paper"
          className="grid min-w-0 grid-cols-1 content-start gap-4 rounded-extra-large p-4 lg:flex-1"
        >
          <h2 className="text-title-large">Interface outputs</h2>
          <div
            ref={devices}
            className="flex flex-wrap gap-4 scroll-m-2"
            onChangeCapture={(e) => e.currentTarget.scrollIntoView({ block: "nearest" })}
          >
            {["Stream", "Radio"].map((name, i) => (
              <div key={name + lost} className="grid gap-1">
                <Switch checked={devicesOn[i]!} disabled={lost} onChange={() => toggleBus(i)}>
                  {name} device
                </Switch>
                <span className="text-label-medium text-on-surface-variant tabular-nums">
                  {lost ? "Offline" : devicesOn[i] ? "Channels " + assigned(i) : "Off"}
                </span>
              </div>
            ))}
          </div>
          <p className="text-body-medium text-on-surface-variant">
            Choose one free channel per side. Press L to interrupt or restore the link.
          </p>
          <div data-density="compact" className="grid min-w-0 grid-cols-1 gap-2 [&_table]:scroll-mb-12">
            <RoutingMatrix
              ref={matrix}
              label="Interface"
              selectionMode="single"
              sources={sides}
              destinations={outputs}
              disabled={lost}
              routes={sides.flatMap((source, i) =>
                devicesOn[Math.floor(i / 2)] ? [{ source, destination: patch[i]! }] : [],
              )}
              isDisabled={(source, d) =>
                !devicesOn[Math.floor(sides.indexOf(source) / 2)] ||
                patch.some((v, i) => v === d && sides[i] !== source && devicesOn[Math.floor(i / 2)] === true)
              }
              onToggle={(source, d) => setPatch(patch.map((v, i) => (sides[i] === source ? d : v)))}
            />
            <p className="text-label-large tabular-nums" role="status">
              {lost ? "Offline" : "Saved"} · Stream {assigned(0)} · Radio {assigned(1)}
            </p>
          </div>
          <DecisionReadout
            label="Decisions"
            layout="inline"
            frame={{ speechActive: true, duckDepth: 0.45, vocalRideDb: 1.5 }}
          />
          <Timeline
            label="Session timeline"
            playhead={seconds / 20}
            selectedId={seconds === 4 ? "talk" : undefined}
            onSelect={() => seek(4)}
            clips={[{ id: "talk", lane: "Talk", label: "Sermon", start: 0.2, end: 0.7 }]}
          />
        </Card>
      </div>
      <p>
        Local rehearsal with fixed readings. Accept a scene to set Pulpit gain. Loss cancels pending recall
        and locks routing. Playback and strip edits stay local.
      </p>
    </section>
  );
}

export function RoutingStudy({ consoleView, ...props }: StudyProps & { consoleView: boolean }) {
  const [routes, setRoutes] = useState<RoutePoint[]>(initial);
  const [compact, density] = useState(false);
  const [touch, size] = useState(false);
  const [rtl, direction] = useState(false);
  const [channel, assign] = useState("1");
  const [locked, lock] = useState(false);
  return (
    <StudyLayout {...props} slug="routing-matrix">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-headline-large">{consoleView ? "Herald Mix" : "RoutingMatrix"}</h1>
        <Button
          className="justify-self-start"
          variant="tonal"
          onClick={() => props.go(consoleView ? "/components/routing-matrix" : "/showcase")}
        >
          {consoleView ? "Routing study" : "Integrated console"}
        </Button>
      </header>
      {consoleView ? (
        <Console />
      ) : (
        <>
          <Scene>
            <div
              data-density={compact ? "compact" : "default"}
              className="grid w-full min-w-0 justify-items-center gap-4"
            >
              <RoutingMatrix
                label="Routes"
                dir={rtl ? "rtl" : "ltr"}
                disabled={locked}
                targetSize={touch ? "touch" : "default"}
                sources={["Pulpit", "Choir", "Audience microphones"]}
                destinations={["House", "Stream", "Radio", "Recording booth", "Lobby"]}
                routes={routes}
                onToggle={(source, destination, on) =>
                  setRoutes(
                    on
                      ? [...routes, { source, destination }]
                      : routes.filter((r) => r.source !== source || r.destination !== destination),
                  )
                }
              />
              <div className={row}>
                <Button variant="tonal" disabled={locked} onClick={() => setRoutes(initial)}>
                  Restore
                </Button>
                <span role="status" className="w-16 text-label-large tabular-nums">
                  {routes.length} active
                </span>
              </div>
            </div>
          </Scene>
          <div
            className="grid scroll-m-2 gap-3"
            onChangeCapture={(e) => e.currentTarget.scrollIntoView({ block: "nearest" })}
          >
            <div className={row}>
              <Switch checked={compact} onChange={() => density(!compact)}>
                Compact
              </Switch>
              <Switch checked={touch} onChange={() => size(!touch)}>
                Touch
              </Switch>
              <Switch checked={rtl} onChange={() => direction(!rtl)}>
                RTL
              </Switch>
              <Switch checked={locked} onChange={() => lock(!locked)}>
                Lock
              </Switch>
            </div>
            <p role="status" className="text-label-large text-on-surface-variant">
              {locked ? "Routes locked" : "Editable"} · {touch ? "44" : "40"} px ·{" "}
              {compact ? "Compact" : "Default"} · {rtl ? "RTL" : "LTR"}
            </p>
          </div>
          <p>
            Tab between routes and press Space to toggle. Restore resets the two starting sends. The console
            limits each output to one channel.
          </p>
          <section data-density={compact ? "compact" : "default"} className="grid min-w-0 gap-4">
            <h2 className="text-headline-small">One destination per source</h2>
            <p>
              Use the arrow keys to change the output. Channel 2 is reserved. Selecting the current channel
              keeps it assigned.
            </p>
            <RoutingMatrix
              className="[&_table]:scroll-mb-16"
              label="Monitor outputs"
              sources={["Headphones"]}
              destinations={["1", "2", "3"]}
              selectionMode="single"
              targetSize={touch ? "touch" : "default"}
              disabled={locked}
              dir={rtl ? "rtl" : "ltr"}
              routes={[{ source: "Headphones", destination: channel }]}
              isDisabled={(_, d) => d === "2"}
              onToggle={(_, d) => assign(d)}
            />
            <p role="status" className="text-label-large tabular-nums">
              Headphones · Channel {channel}
            </p>
          </section>
          <section className="grid min-w-0 gap-4">
            <h2 className="text-headline-small">Route states</h2>
            <div
              inert
              data-density={compact ? "compact" : "default"}
              className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {["Rest", "Hover", "Focus", "Pressed", "Selected", "Locked"].map((state) => (
                <div key={state} data-choice-frame={state} className="grid min-w-0 gap-2">
                  <h3 className="text-title-small">{state}</h3>
                  <RoutingMatrix
                    label={state}
                    sources={["Choir"]}
                    destinations={["House"]}
                    targetSize={touch ? "touch" : "default"}
                    dir={rtl ? "rtl" : "ltr"}
                    disabled={state === "Locked"}
                    routes={
                      ["Selected", "Locked"].includes(state)
                        ? [{ source: "Choir", destination: "House" }]
                        : []
                    }
                    onToggle={() => {}}
                  />
                </div>
              ))}
            </div>
          </section>
        </>
      )}
      {!consoleView && (
        <Usage
          lines={[
            '<RoutingMatrix label="Outputs" sources={sources}',
            "  destinations={destinations} routes={routes}",
            "  onToggle={updateRoute} />",
          ]}
        />
      )}
    </StudyLayout>
  );
}
