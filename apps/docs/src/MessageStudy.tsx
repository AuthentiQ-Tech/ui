import { useEffect, useRef, useState } from "react";
import { Banner, Button, clearToasts, Snackbar, Switch, toast } from "@authentiq-tech/web";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Choose, Scene, Usage } from "./StudySamples";

const tones = ["info", "success", "warning", "error"] as const;
const copy = {
  info: "Autosave runs every minute.",
  success: "Autosave is on.",
  warning: "Autosave is off.",
  error: "Autosave failed.",
};
const densities = ["default", "compact"] as const;
const row = "flex flex-wrap items-center gap-4";
const section = "grid min-w-0 gap-4";
const note = "text-body-medium text-on-surface-variant";
const title = "text-headline-small";

const failures = [
  "License settings could not be saved.",
  "Calibration could not reach the engine.",
  "Presets could not be loaded.",
  "Versions could not be listed.",
  "The calibration beep did not start.",
  "License checkout did not open.",
];

function Alerts() {
  const [alerts, setAlerts] = useState([0, 1]);
  const next = useRef(2);
  const controls = useRef(new Map<number, HTMLButtonElement>());
  const replay = useRef<HTMLButtonElement>(null);
  function dismiss(id: number) {
    const index = alerts.indexOf(id);
    const neighbor = alerts[index + 1] ?? alerts[index - 1];
    (neighbor === undefined ? replay.current : controls.current.get(neighbor))?.focus();
    setAlerts(items => items.filter(item => item !== id));
  }
  return <section className={section} aria-label="Lab alerts">
    <h2 className={title}>Herald Mix Lab · console alerts</h2>
    <p className={note}>Local simulation. Dismiss one alert or add failures until the oldest rolls off. The console keeps the latest five.</p>
    {alerts.map(id => <Banner key={id} tone="error" action={
      <Button size="xs" variant="text" aria-label={`Dismiss alert ${id + 1}`}
        ref={button => { if (button) controls.current.set(id, button); else controls.current.delete(id); }}
        onClick={() => dismiss(id)}>Dismiss</Button>
    }><strong>Error</strong> · {failures[id % failures.length]}</Banner>)}
    <div className={row}>
      <Button variant="tonal" onClick={() => {
        const id = next.current++;
        setAlerts(items => [...items.slice(-4), id]);
      }}>Add failure</Button>
      <Button variant="text" ref={replay} onClick={() => { next.current = 2; setAlerts([0,1]); }}>Replay failures</Button>
    </div>
  </section>;
}

function Frame({snack, state, message = "Take saved."}: {snack:boolean; state?:string; message?:string}) {
  const action = <Button variant="text" size="xs" disabled={state==="Disabled"}>{snack?"Undo":"Retry"}</Button>;
  return <div inert data-frame={state}>
    {snack ? <div className="aq-snack mx-auto max-w-md"><p className="min-w-0 flex-1 basis-40 wrap-anywhere">{message}</p>{state && action}</div>
      : <Banner tone="error" action={action}>Save failed.</Banner>}
  </div>;
}

export function MessageStudy({snack, ...props}: StudyProps & {snack:boolean}) {
  const [tone, change] = useState<typeof tones[number]>("warning");
  const [density, resize] = useState<typeof densities[number]>("default");
  const [still, reduce] = useState(false);
  const [rtl, reverse] = useState(false);
  const [long, lengthen] = useState(false);
  const [action, toggle] = useState(true);
  const [play, replay] = useState(0);
  const [timed, setTimed] = useState(false);
  useEffect(() => {
    if (!snack) return;
    const message = long ? "The full rehearsal recording was saved to your session folder." : "Take saved.";
    toast(message, action ? {
      duration: timed ? 4000 : 0,
      label: long ? "Show session folder" : "Undo",
      onAction: () => toast(long ? "Session folder opened." : "Save undone."),
    } : {});
    return clearToasts;
  }, [snack, action, long, timed, play]);

  const name = snack ? "Snackbar" : "Banner";
  return <StudyLayout {...props} slug={snack?"snackbar":"banner"}>
    <header className="grid gap-2">
      <p className="text-label-large text-primary">Communication / {name}</p>
      <h1 className="text-headline-large sm:text-display-large">{name}</h1>
      <p className={note}>{snack?"Confirm a completed action. Give each message its own time on screen.":"Keep a condition visible beside the task it affects."}</p>
    </header>
    <section aria-label="Playground" className="grid min-w-0 gap-7 lg:grid-cols-2">
      <Scene>
        <div data-density={density} data-still={still||undefined} className="w-full min-w-0" dir={rtl?"rtl":"ltr"}>
          {snack ? <Snackbar className="mx-auto"/> : <Banner key={play} tone={tone} action={action &&
            <Button variant="text" size="xs" onClick={() => change(tone==="success"?"warning":"success")}>
              {tone==="success"?"Turn off":tone==="error"?"Retry":tone==="info"?"Save now":"Enable"}
            </Button>}>{copy[tone]}{long && " Check the session folder before you close this recording."}</Banner>}
        </div>
      </Scene>
      <div className="grid content-center gap-4">
        <h2 className={title}>{snack ? "Recording saved" : "Autosave"}</h2>
        {!snack && <Choose label="Tone" values={tones} value={tone} change={change}/>}
        <Choose label="Density" values={densities} value={density} change={resize}/>
        <div className={row}>
          <Switch checked={action} onCheckedChange={toggle}>Action</Switch>
          {snack && <Switch disabled={!action} checked={!action || timed} onCheckedChange={setTimed}>Timed</Switch>}
          <Switch checked={long} onCheckedChange={lengthen}>Long message</Switch>
          <Switch checked={rtl} onCheckedChange={reverse}>RTL</Switch>
          <Switch checked={still} onCheckedChange={reduce}>Reduced motion</Switch>
        </div>
        <div className={row}>
          <Button onClick={() => replay(n => n + 1)}>Replay entry</Button>
          {snack && <><Button variant="tonal" onClick={() => toast("Export finished.")}>Queue export</Button>
            <Button variant="text" onClick={clearToasts}>Clear</Button></>}
        </div>
        <p className={note}>{snack?"Queue an export behind the current message. Timed messages last four seconds. Hover, focus or a hidden tab pauses the clock. Replay and message settings reset the queue.":"Switch tones quickly to reverse the icon tint. With Action on, Tab to the button and press Space."}</p>
      </div>
    </section>
    <section className={section}>
      <h2 className={title}>{snack?"Message length":"Tones"}</h2>
      <div className="grid min-w-0 gap-4 md:grid-cols-2">
        {snack ? <><Frame snack/><Frame snack state="Rest" message="The recording was saved to the shared rehearsal folder."/></> :
          tones.map(t => <Banner tone={t} key={t}><strong className="capitalize">{t}</strong> · {copy[t]}</Banner>)}
      </div>
    </section>
    <section className={section}>
      <h2 className={title}>Density</h2>
      <div className="grid min-w-0 gap-4 md:grid-cols-2">{densities.map(d =>
        <div key={d} className="grid gap-2" data-density={d}>
          <p className="text-label-large capitalize">{d} · {snack?"48 px minimum":d==="default"?"56 px with action":"48 px with action"}</p>
          <Frame snack={snack} state="Rest"/>
        </div>)}</div>
    </section>
    <section className={section}>
      <h2 className={title}>Action states</h2>
      <p className={note}>Simulated frames of the action button.{snack?" A live action stays enabled until dismissal.":""}</p>
      <div className="grid min-w-0 gap-5 md:grid-cols-2">
        {["Rest","Hover","Focus","Pressed",...(snack?[]:["Disabled"])].map(state =>
          <div className="grid gap-2" key={state}><p className="text-label-large">{state}</p><Frame snack={snack} state={state}/></div>)}
      </div>
    </section>
    {snack ? <p className={note}>The take and export confirmations are local proposals. Tab to Undo and press Enter to advance the queue. Herald Mix Lab keeps engine errors in the console until dismissed.</p> : <Alerts/>}
    <Usage lines={snack?['<Snackbar />','toast("Take saved.", { label: "Undo", onAction: undo })']:
      ['<Banner tone="error" action={','  <Button variant="text" size="xs" onClick={retry}>Retry</Button>', '}>Save failed.</Banner>']}/>
  </StudyLayout>;
}
