import { Button, Switch } from "@authentiq-tech/web";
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
  const [pending, request] = useState("");
  const [lost, setLost] = useState(false);
  const [status, report] = useState("Ready");
  const [playing, play] = useState(false);
  const [recording, record] = useState(false);
  const [selected, select] = useState("Pulpit");
  const [patch, setPatch] = useState(["1", "2", "3", "4"]);
  const [connected, connect] = useState(true);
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
  function edit(id: string, values: Partial<StripChannel>) {
    setChannels((current) => current.map((c) => (c.id === id ? { ...c, ...values } : c)));
  }
  const gain = (id: string, fader: number) => edit(id, { fader });
  const balance = (id: string, pan: number) => edit(id, { pan });
  const matrix = useRef<HTMLDivElement>(null);
  function disconnect() {
    // Leave keyboard navigation at the grid when the pending target is removed.
    if (!lost && matrix.current?.contains(document.activeElement)) {
      matrix.current.focus({ preventScroll: true });
    }
    setLost(!lost);
    request("");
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
  function toggleStream() {
    if (!connected) {
      // A radio side may have taken an output while Stream was off.
      const next = [...patch];
      for (const i of [0, 1]) {
        if (next.slice(2).includes(next[i]!)) next[i] = outputs.find((d) => !next.includes(d))!;
      }
      setPatch(next);
    }
    connect(!connected);
  }
  function reply(ok: boolean) {
    if (ok) {
      setScene(pending);
      edit("Pulpit", { fader: pending === "Message" ? 0 : -6 });
    }
    report(ok ? "Accepted" : "Rejected");
    request("");
  }
  return (
    <section className="grid min-w-0 max-w-2xl grid-cols-1 gap-4">
      <div className={row}>
        {/* A press begun on a previous connection cannot issue a new request. */}
        <SceneBar
          key={String(lost)}
          label="Service"
          selected={scene}
          scenes={scenes.map((id) => ({ id, label: id, disabled: lost }))}
          onSelect={(id) => {
            request(id);
            report("Waiting");
          }}
        />
        <Switch checked={lost} onChange={disconnect}>
          Loss
        </Switch>
      </div>
      <div className={row}>
        <Button disabled={!pending} onClick={() => reply(true)}>
          Accept
        </Button>
        <Button variant="tonal" disabled={!pending} onClick={() => reply(false)}>
          Reject
        </Button>
      </div>
      <p role="status" className="min-h-10 text-label-large">
        {status} · {pending || scene} · {selected}
      </p>
      <div className={row}>
        <Transport label="Session transport" playing={playing} onPlayChange={play} onStop={() => play(false)} />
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
      <h2 className="text-headline-small">Interface outputs</h2>
      <p>
        Each side uses one channel. Choose a free number to move it. Press L to interrupt or restore the routing
        link.
      </p>
      <Switch key={String(lost)} checked={connected} disabled={lost} onChange={toggleStream}>
        Stream device
      </Switch>
      <div data-density="compact" className="grid min-w-0 grid-cols-1 gap-1 [&_table]:scroll-mb-12">
        <RoutingMatrix
          ref={matrix}
          label="Interface"
          sources={sides}
          destinations={outputs}
          disabled={lost}
          routes={sides.flatMap((source, i) => (i < 2 && !connected ? [] : [{ source, destination: patch[i]! }]))}
          isDisabled={(source, d) =>
            (!connected && source.startsWith("Stream")) ||
            patch.some((v, i) => v === d && sides[i] !== source && (connected || i >= 2))
          }
          onToggle={(source, d, on) => {
            if (on) setPatch(patch.map((v, i) => (sides[i] === source ? d : v)));
          }}
        />
        <p className="min-h-10 text-label-large" role="status">
          {lost ? "Offline" : "Saved"} · Stream {connected ? patch.slice(0, 2).join("/") : "off"} · Radio{" "}
          {patch.slice(2).join("/")}
        </p>
      </div>
      <DecisionReadout label="Decisions" speech="open" duck="music" ride="vocal" />
      <Timeline
        label="Session timeline"
        playhead={0.3}
        clips={[{ id: "talk", lane: "Talk", label: "Sermon", start: 0.2, end: 0.7 }]}
      />
      <p>
        Local rehearsal with fixed readings. Accept a scene to set Pulpit gain. Loss cancels pending recall and
        locks routing. Playback and strip edits stay local.
      </p>
    </section>
  );
}

export function RoutingStudy({ consoleView, ...props }: StudyProps & { consoleView: boolean }) {
  const [routes, setRoutes] = useState<RoutePoint[]>(initial);
  const [compact, density] = useState(false);
  const [touch, size] = useState(false);
  const [rtl, direction] = useState(false);
  const [locked, lock] = useState(false);
  return (
    <StudyLayout {...props} slug="routing-matrix">
      <header className="grid gap-3">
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
          <p>
            Tab between routes and press Space to toggle. Restore resets the two starting sends. The console limits
            each output to one channel.
          </p>
        </>
      )}
      <Usage
        lines={[
          '<RoutingMatrix label="Outputs" sources={sources}',
          "  destinations={destinations} routes={routes}",
          "  onToggle={updateRoute} />",
        ]}
      />
    </StudyLayout>
  );
}
