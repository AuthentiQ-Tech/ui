import { AddIcon, RefreshIcon } from "@authentiq-tech/icons";
import { Button, Fab, IconButton, Ripple, Switch, type FabProps } from "@authentiq-tech/web";
import { useRef, useState } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";

const variants = [
  ["primary", "Primary"],
  ["primary-container", "Primary container"],
  ["secondary-container", "Secondary container"],
] as const;
const sizes = [["sm", 40, 24], ["md", 56, 24], ["lg", 80, 28], ["xl", 96, 36]] as const;
const hosts = ["Wide", "Round", "Square"] as const;
type Tone = NonNullable<FabProps["variant"]>;
type Size = NonNullable<FabProps["size"]>;
type Host = typeof hosts[number];
const hostStyle = {
  Wide: "h-24 w-full max-w-xs rounded-extra-large",
  Round: "size-40 rounded-full",
  Square: "size-40 rounded-extra-large",
};
const colors = {
  primary: "bg-primary text-on-primary",
  "primary-container": "bg-primary-container text-on-primary-container",
  "secondary-container": "bg-secondary-container text-on-secondary-container",
};

function RippleHost({host, tone, disabled}: {host: Host; tone: Tone; disabled: boolean}) {
  return (
    <button type="button" disabled={disabled} data-disabled={disabled || undefined}
      className={`study-ripple-host state-layer focus-ring cursor-pointer text-label-large disabled:cursor-default disabled:bg-on-surface/12 disabled:text-on-surface/38 ${hostStyle[host]} ${colors[tone]}`}>
      <Ripple disabled={disabled}/>
      Press anywhere
    </button>
  );
}

function FabGrid({ choose }: {choose: (tone: Tone, size: Size) => void}) {
  return (
    <section aria-label="All FAB combinations">
      <h2 className="text-headline-small">Variants and sizes</h2>
      <p className="mt-2 text-body-medium text-on-surface-variant">Choose a sample to load it in the playground. Measurements show the button and icon in pixels.</p>
      {variants.map(([tone, label]) => (
        <div key={tone} className="mt-4 grid items-center gap-4 rounded-extra-large bg-surface-container-low p-5 sm:grid-cols-5">
          <h3 className="text-title-medium">{label}</h3>
          <div className="grid grid-cols-2 items-end gap-5 sm:col-span-4 sm:grid-cols-4">
            {sizes.map(([size, side, glyph]) => (
              <figure key={size} className="grid justify-items-center gap-4">
                <Fab variant={tone} size={size} aria-label={`Preview ${label} ${size}`} icon={<AddIcon animate={false}/>}
                  onClick={() => choose(tone, size)}/>
                <figcaption className="text-label-medium">{size.toUpperCase()} · {side} / {glyph}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

function RippleExamples() {
  return (
    <section>
      <h2 className="text-headline-small">One wave, different controls</h2>
      <p className="mt-2 text-body-medium text-on-surface-variant">Ripple takes its bounds and color from its parent. These controls already include it. Try pressing near an edge.</p>
      <div className="mt-4 flex flex-wrap items-center justify-around gap-6 rounded-extra-large bg-surface-container-low p-6">
        <Button size="md">Button</Button>
        <IconButton size="md" variant="tonal" aria-label="Add" icon={<AddIcon/>}/>
        <Fab aria-label="Add item" variant="primary-container" size="lg" icon={<AddIcon/>}/>
        <Button disabled>Disabled</Button>
      </div>
    </section>
  );
}

export function FeedbackStudy({fab, ...props}: StudyProps & {fab: boolean}) {
  const [tone, setTone] = useState<Tone>(fab ? "primary" : "primary-container");
  const [size, setSize] = useState<Size>("md");
  const [host, setHost] = useState<Host>("Wide");
  const [disabled, setDisabled] = useState(false);
  const [large, setLarge] = useState(false);
  const [slow, setSlow] = useState(true);
  const stage = useRef<HTMLDivElement>(null);
  const { theme, setTheme } = props;
  const frames = fab ? ["Enabled", "Hover", "Focus", "Pressed", "Disabled"] : ["Rest", "Contact", "Spread", "Hold", "Release"];
  // Replay the same input path without firing the host's action or moving focus.
  function replay(fraction: number) {
    const target = stage.current?.querySelector("button");
    if (!target || target.disabled) return;
    const box = target.getBoundingClientRect();
    const point = { clientX: box.left + box.width * fraction, clientY: box.top + box.height / 2, bubbles: true, isPrimary: true };
    target.dispatchEvent(new PointerEvent("pointerdown", point));
    target.dispatchEvent(new PointerEvent("pointerup", point));
  }
  const source = fab
    ? `import { Fab } from "@authentiq-tech/web";
import { AddIcon } from "@authentiq-tech/icons";

export function AddTrack({ onAdd }: { onAdd: () => void }) {
  return (
    <Fab aria-label="Add track" icon={<AddIcon />}
      variant="${tone}" size="${size}"${disabled ? " disabled" : ""} onClick={onAdd} />
  );
}`
    : `import { Ripple } from "@authentiq-tech/web";

// Inside a custom library control
export function PressTarget() {
  return (
    <button type="button"${disabled ? " disabled" : ""}
      className="state-layer focus-ring ${hostStyle[host]} ${colors[tone]}">
      <Ripple${disabled ? " disabled" : ""} />
      Press anywhere
    </button>
  );
}`;
  return (
    <StudyLayout {...props} slug={fab ? "fab" : "ripple"}>
      <header className="pt-3">
        <p className="text-label-large text-primary">Actions / Material 3 Expressive</p>
        <h1 className="mt-2 text-display-medium sm:text-display-large">{fab ? "FAB" : "Ripple"}</h1>
        <p className="mt-2 text-body-large text-on-surface-variant">
          {fab ? "Give the main action a place above the content. Use one floating action button per view." :
            "A press starts a wave at the point of contact. The surface keeps it inside its corners."}
        </p>
      </header>
      <section aria-label="Playground" className="grid items-stretch gap-7 lg:grid-cols-2">
        <div className="paper-scene grid min-w-0 place-items-center rounded-extra-large-increased p-4 sm:p-8">
          <div ref={stage} data-raised="" className="aq-paper grid min-h-64 w-full place-items-center rounded-extra-large p-5"
            data-normal-ripple={!slow || undefined}>
            {fab ? <Fab aria-label="Add track" icon={<AddIcon animate={false}/>} variant={tone} size={size} disabled={disabled}/> :
              <RippleHost host={host} tone={tone} disabled={disabled}/>}
          </div>
        </div>
        <div className="flex flex-col justify-center gap-5">
          <fieldset>
            <legend className="mb-3 text-title-medium">{fab ? "Variant" : "Surface color"}</legend>
            <div className="flex flex-wrap gap-2">
              {variants.map(([value, label]) => <Button key={value} selected={tone === value} variant="tonal" onClick={() => setTone(value)}>{label}</Button>)}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-3 text-title-medium">{fab ? "Size" : "Surface shape"}</legend>
            <div className="flex flex-wrap gap-2">
              {fab ? sizes.map(([value, pixels]) => <Button key={value} selected={size === value} variant="tonal" onClick={() => setSize(value)}>{value.toUpperCase()} · {pixels}</Button>) :
                hosts.map(value => <Button key={value} selected={host === value} variant="tonal" onClick={() => setHost(value)}>{value}</Button>)}
            </div>
          </fieldset>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Switch checked={disabled} onChange={e => setDisabled(e.target.checked)}>Disabled</Switch>
            <Switch checked={slow} onChange={e => setSlow(e.target.checked)}>Slow ripple (¼ speed)</Switch>
          </div>
          <p className="text-body-medium text-on-surface-variant">{fab ?
            "Hover to lift, hold to settle, then release. Change size to see the shape and icon move together." :
            "Try a quick tap, a long press, or several taps. Press Space or Enter for a centered wave."}</p>
          <div className="flex flex-wrap gap-2">
            <Button disabled={disabled} leadingIcon={<RefreshIcon/>} onClick={() => replay(.5)}>Replay ripple</Button>
            {!fab && <Button disabled={disabled} variant="text" onClick={() => replay(.12)}>From left edge</Button>}
          </div>
        </div>
      </section>
      {fab ? <FabGrid choose={(value, next) => {setTone(value); setSize(next);}}/> : <RippleExamples/>}
      <section aria-label="States">
        <h2 className="text-headline-small">{fab ? "Interaction states" : "Wave progression"}</h2>
        <p className="mt-2 text-body-medium text-on-surface-variant">{fab ?
          "The current size and color in five states. A floating action performs a single action without selection or dragging." :
          "Still frames show how the wave grows and fades. Hover, focus and selection belong to the parent control."}</p>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {frames.map(frame => (
            <figure key={frame} className="grid justify-items-center gap-3 rounded-large bg-surface-container-low px-2 py-5">
              <div inert data-frame={frame} className="grid min-h-28 place-items-center">
                {fab ? <Fab aria-label={frame} variant={tone} size={size} disabled={frame === "Disabled"} icon={<AddIcon animate={false}/>}/> :
                  <div className={`relative size-24 overflow-hidden rounded-extra-large ${colors[tone]}`}>
                    {frame !== "Rest" && <span className="aq-ripple-wave"/>}
                  </div>}
              </div>
              <figcaption className="text-label-medium">{frame}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section>
        <h2 className="text-headline-small">Motion</h2>
        <p className="mt-2 max-w-3xl text-body-medium text-on-surface-variant">{fab ?
          "The spatial spring resizes the button. A separate effects curve blends color and shadow. High contrast removes the shadow." :
          "The wave expands and fades at quarter speed by default. Turn off Slow ripple to compare the original speed. Move outside the control to release it early."}
          {" "}Reduced motion keeps the state layer and skips the wave.</p>
        {fab && <div className="mt-4 flex flex-wrap items-center gap-5">
          <div className="grid size-28 place-items-center">
            <Fab aria-label="Resize sample" size={large ? "xl" : "sm"} variant={tone}
              icon={<AddIcon animate={false}/>} onClick={() => setLarge(!large)}/>
          </div>
          <Button variant="tonal" onClick={() => setLarge(!large)}>Resize preview</Button>
          <Switch checked={theme.motion === "standard"} onChange={e => setTheme({...theme, motion: e.target.checked ? "standard" : "expressive"})}>Standard motion</Switch>
        </div>}
      </section>
      <section>
        <h2 className="text-headline-small">Usage</h2>
        <pre className="mt-4 overflow-auto rounded-large bg-surface-container-low p-5 text-body-medium"><code>{source}</code></pre>
      </section>
    </StudyLayout>
  );
}
