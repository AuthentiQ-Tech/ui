import { useEffect, useState } from "react";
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
const errorAction = "bg-surface text-on-surface";
const row = "flex flex-wrap items-center gap-4";
const section = "grid min-w-0 gap-4";
const note = "text-body-medium text-on-surface-variant";
const title = "text-headline-small";

function confirmSave() {
  toast("Take saved.", { duration: 0, label: "Undo", onAction: () => toast("Save undone.") });
}

function Alerts() {
  const initial = [
    { id: 1, message: "License settings could not be saved." },
    { id: 2, message: "Calibration could not reach the engine." },
  ];
  const [alerts, setAlerts] = useState(initial);
  return <section className={section} aria-label="Lab alerts">
    <h2 className={title}>Herald Mix Lab · console alerts</h2>
    <p className={note}>Local simulation. Dismiss one failure by ID. The other stays until you acknowledge it.</p>
    {alerts.map(({id, message}) => <Banner key={id} tone="error" action={
      <Button size="xs" variant="text" className={errorAction} onClick={() => setAlerts(items => items.filter(item => item.id !== id))}>Dismiss</Button>
    }>{message}</Banner>)}
    <div><Button variant="tonal" onClick={() => setAlerts(initial)}>Replay failures</Button></div>
  </section>;
}

function Frame({snack, state, message = "Take saved."}: {snack:boolean; state?:string; message?:string}) {
  const action = <Button variant="text" size="xs" className={snack?"":errorAction} disabled={state==="Disabled"}>{snack?"Undo":"Retry"}</Button>;
  return <div inert data-frame={state}>
    {snack ? <div className="aq-snack"><p className="min-w-0 flex-1 basis-40 wrap-anywhere">{message}</p>{state && action}</div>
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
  useEffect(() => {
    if (!snack) return;
    confirmSave();
    return clearToasts;
  }, [snack]);

  function restart() {
    if (!snack) return replay(n => n + 1);
    clearToasts();
    if (action && !long) return confirmSave();
    toast(long ? "The full rehearsal recording was saved to your session folder." : "Take saved.",
      action ? {duration:0, label:"Show session folder", onAction:() => toast("Session folder opened.")} : {});
  }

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
            <Button variant="text" size="xs" className={tone==="error"?errorAction:"text-current"} onClick={() => change(tone==="success"?"warning":"success")}>
              {tone==="success"?"Turn off":"Enable"}
            </Button>}>{copy[tone]}{long && " Check the session folder before you close this recording."}</Banner>}
        </div>
      </Scene>
      <div className="grid content-center gap-4">
        {!snack && <Choose label="Tone" values={tones} value={tone} change={change}/>}
        <Choose label="Density" values={densities} value={density} change={resize}/>
        <div className={row}>
          <Switch checked={action} onCheckedChange={toggle}>Action</Switch>
          <Switch checked={long} onCheckedChange={lengthen}>Long message</Switch>
          <Switch checked={rtl} onCheckedChange={reverse}>RTL</Switch>
          <Switch checked={still} onCheckedChange={reduce}>Reduced motion</Switch>
        </div>
        <div className={row}>
          <Button onClick={restart}>Replay entry</Button>
          {snack && <><Button variant="tonal" onClick={() => toast("Export finished.")}>Queue export</Button>
            <Button variant="text" onClick={clearToasts}>Clear</Button></>}
        </div>
        <p className={note}>{snack?"Replay applies the message and action settings. Queue an export, then Tab to Undo and press Enter. Timed messages restart after hover and focus leave.":"Tab to the action and press Space. Switch tones quickly to reverse the color transition."}</p>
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
          <p className="text-label-large capitalize">{d} · {snack?"48 px minimum":"Content height"}</p>
          <Frame snack={snack} state="Rest"/>
        </div>)}</div>
    </section>
    <section className={section}>
      <h2 className={title}>Action states</h2>
      <p className={note}>Simulated frames. Only the button responds.{snack?" A live action stays enabled until dismissal.":""}</p>
      <div className="grid min-w-0 gap-5 md:grid-cols-2">
        {["Rest","Hover","Focus","Pressed",...(snack?[]:["Disabled"])].map(state =>
          <div className="grid gap-2" key={state}><p className="text-label-large">{state}</p><Frame snack={snack} state={state}/></div>)}
      </div>
    </section>
    {snack ? <p className={note}>The take and export confirmations above are local proposals. Herald Mix Lab keeps engine errors in the console until dismissed.</p> : <Alerts/>}
    <Usage lines={snack?['<Snackbar />','toast("Take saved.", { label: "Undo", onAction: undo })']:
      ['<Banner tone="error" action={','  <Button variant="text" size="xs" className="bg-surface text-on-surface" onClick={retry}>Retry</Button>', '}>Save failed.</Banner>']}/>
  </StudyLayout>;
}
