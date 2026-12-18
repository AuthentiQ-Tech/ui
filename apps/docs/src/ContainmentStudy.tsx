import { CheckIcon, HeadphonesIcon, MicIcon, MusicIcon, RefreshIcon } from "@authentiq-tech/icons";
import { SetupRecordIllustration } from "@authentiq-tech/icons/illustrations";
import { Button, Card, Divider, Switch, type CardProps, type DividerProps } from "@authentiq-tech/web";
import { useState } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";

const surfaces = ["filled", "elevated", "outlined", "paper"] as const;
const rules = ["full", "inset", "middle"] as const;
const axes = ["horizontal", "vertical"] as const;
const modes = ["Static", "Action", "Toggle"] as const;
const note = "text-body-medium text-on-surface-variant";
const scene = "paper-scene grid min-w-0 place-items-center rounded-extra-large-increased p-5 sm:p-9";
const section = "grid min-w-0 gap-4";
const row = "flex flex-wrap items-center gap-4";
const tile = "grid min-w-0 content-center gap-4 rounded-extra-large bg-surface-container-low p-5";
const title = "text-headline-small";

function Choices<T extends string>({label, values, value, change}: {
  label:string; values:readonly T[]; value:T; change:(v:T)=>void;
}) {
  return <div role="group" aria-label={label} className="flex flex-wrap gap-2">
    {values.map(v => <Button key={v} variant="tonal" className="capitalize" selected={v === value} onClick={() => change(v)}>{v}</Button>)}
  </div>;
}

function Session({art, long, ...props}: CardProps & {art?:boolean; long?:boolean}) {
  const selected = props.action?.selected;
  return <Card {...props}>
    {art && <SetupRecordIllustration animate={false} hover={false} className="mx-auto mb-3 h-32 w-full" aria-hidden="true"/>}
    <div className="flex items-center gap-3">
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-secondary-container text-on-secondary-container">
        <HeadphonesIcon animate={false}/>
      </span>
      <div className="min-w-0 grow">
        <p className="wrap-anywhere text-title-medium">{long ? "Sunday evening rehearsal · Full band and room microphones" : "Sunday mix"}</p>
        <p className="text-body-medium text-on-surface-variant">8 tracks · 24 min</p>
      </div>
      {selected !== undefined && <span aria-hidden="true" className="session-check grid size-6 shrink-0 place-items-center rounded-full bg-primary text-on-primary">
        <CheckIcon animate={false} className="size-4"/>
      </span>}
    </div>
  </Card>;
}

function Cards({standard}: {standard:React.ReactNode}) {
  const [variant, setVariant] = useState<typeof surfaces[number]>("paper");
  const [size, setSize] = useState<"default"|"sm">("default");
  const [mode, setMode] = useState<typeof modes[number]>("Toggle");
  const [chosen, choose] = useState(false);
  const [disabled, disable] = useState(false);
  const [solid, setSolid] = useState(false);
  const [long, setLong] = useState(false);
  const [count, setCount] = useState(0);
  const [lift, setLift] = useState(false);
  const action = mode === "Static" ? undefined : mode === "Toggle" ?
    {label:"Select Sunday mix", selected:chosen, onPress:()=>choose(!chosen)} :
    {label:"Open Sunday mix", onPress:()=>setCount(n=>n+1)};
  const code = [`<Card variant="${variant}" size="${size}"`, disabled && "  disabled",
    variant === "paper" && solid && "  data-solid",
    mode === "Action" && '  action={{ label: "Open Sunday mix", onPress: openMix }}',
    mode === "Toggle" && '  action={{ label: "Select Sunday mix", selected, onPress: () => setSelected(!selected) }}',
    ">", '  <h3 className="text-title-medium">Sunday mix</h3>', '  <p>8 tracks · 24 min</p>', "</Card>"].filter(Boolean).join("\n");
  return <>
    <section aria-label="Playground" className="grid gap-7 lg:grid-cols-2">
      <div className={scene}>
        <Session art long={long} className="w-full max-w-sm" variant={variant} size={size}
          {...(action && {action})} disabled={disabled} data-solid={variant === "paper" && solid || undefined}/>
      </div>
      <div className="grid content-center gap-5">
        <Choices label="Surface" values={surfaces} value={variant} change={setVariant}/>
        <Choices label="Padding" values={["default","sm"] as const} value={size} change={setSize}/>
        <Choices label="Interaction" values={modes} value={mode} change={setMode}/>
        <div className={row}>
          <Switch checked={disabled} onChange={e=>disable(e.target.checked)}>Disabled</Switch>
          <Switch checked={long} onChange={e=>setLong(e.target.checked)}>Long title</Switch>
          {variant === "paper" && <Switch checked={solid} onChange={e=>setSolid(e.target.checked)}>Solid paper</Switch>}
        </div>
        <output className={note}>{disabled ? "Disabled · All actions are unavailable." : mode === "Static" ? "Static · Only controls inside the card can receive focus." :
          mode === "Toggle" ? `${chosen ? "Selected" : "Unselected"} · Press Enter or Space to toggle.` : `Open Sunday mix · ${count} activations in this demo.`}</output>
      </div>
    </section>
    <section aria-label="Variants" className={section}>
      <h2 className={title}>Surfaces</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {surfaces.map(v=><figure key={v} className={v === "paper" ? "paper-swatch grid gap-4 rounded-extra-large p-5" : tile}>
          <Session variant={v} size={size}/>
          <figcaption className="text-label-large capitalize">{v}</figcaption>
        </figure>)}
      </div>
    </section>
    <section aria-label="Sizes" className={section}>
      <h2 className={title}>Content spacing</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {(["sm","default"] as const).map(v=><figure key={v} className={tile}>
          <Session variant={variant} size={v}/><figcaption className={note}>{v === "sm" ? "Small · 12 px" : "Default · 16 px"}</figcaption>
        </figure>)}
      </div>
    </section>
    <section aria-label="States" className={section}>
      <h2 className={title}>Interaction states</h2>
      <p className={note}>Only a single action gets a state layer. Use a static card around independent buttons and switches.</p>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {["Static","Enabled","Hover","Focus","Pressed","Selected","Disabled","Selected disabled"].map(frame=>
          <figure key={frame} className={tile}>
            <div inert data-card-frame={frame}>
              <Session variant={variant} size={size} disabled={frame.toLowerCase().includes("disabled")}
                {...(frame !== "Static" && {action:{label:frame, selected:frame.startsWith("Selected"), onPress:()=>undefined}})}/>
            </div>
            <figcaption className={note}>{frame}</figcaption>
          </figure>)}
      </div>
    </section>
    <section aria-label="Motion" className={section}>
      <h2 className={title}>Motion</h2>
      <p className={note}>Switch surfaces to compare tint and shadow. Hold the card to soften the press, then release to toggle selection.</p>
      <div className={row}>
        <Session className="w-full max-w-xs" variant={lift ? "elevated" : "filled"} action={{label:"Toggle mix", selected:chosen, onPress:()=>choose(!chosen)}}/>
        <Button leadingIcon={<RefreshIcon/>} onClick={()=>setLift(!lift)}>Switch surface</Button>{standard}
      </div>
    </section>
    <Usage code={code}/>
  </>;
}

function RuleSample({orientation="horizontal", variant="full", decorative=false, short}: DividerProps & {short?:boolean}) {
  const vertical = orientation === "vertical";
  return <div className={vertical ? "flex items-center justify-evenly gap-2" : "grid justify-items-center gap-4"}>
    <span className="inline-flex items-center gap-2 text-label-large"><MicIcon animate={false}/>Voice</span>
    <Divider variant={variant} orientation={orientation} decorative={decorative}
      className={vertical ? short ? "h-12" : "h-32" : short ? "w-2/3" : "w-full"}/>
    <span className="inline-flex items-center gap-2 text-label-large"><MusicIcon animate={false}/>Music</span>
  </div>;
}

function Rules({standard}: {standard:React.ReactNode}) {
  const [orientation, setAxis] = useState<typeof axes[number]>("horizontal");
  const [variant, setVariant] = useState<typeof rules[number]>("middle");
  const [short, setShort] = useState(false);
  const [decorative, setDecorative] = useState(false);
  const [rtl, setRtl] = useState(false);
  const [replay, setReplay] = useState<typeof rules[number]>("full");
  const vertical = orientation === "vertical";
  const code = [`<Divider orientation="${orientation}" variant="${variant}"`,
    decorative && "  decorative", (vertical || short) && `  className="${vertical ? short ? "h-12" : "h-32" : "w-2/3"}"`, "/>"].filter(Boolean).join("\n");
  return <>
    <section aria-label="Playground" className="grid gap-7 lg:grid-cols-2">
      <div className={scene}>
        <Card variant="paper" dir={rtl ? "rtl":"ltr"} className="grid min-h-56 w-full content-center">
          <RuleSample {...{orientation,variant,decorative,short}}/>
        </Card>
      </div>
      <div className="grid content-center gap-5">
        <Choices label="Orientation" values={axes} value={orientation} change={setAxis}/>
        <Choices label="Insets" values={rules} value={variant} change={setVariant}/>
        <div className={row}>
          <Switch checked={short} onChange={e=>setShort(e.target.checked)}>Short</Switch>
          <Switch checked={decorative} onChange={e=>setDecorative(e.target.checked)}>Decorative</Switch>
          <Switch checked={rtl} onChange={e=>setRtl(e.target.checked)}>Right to left</Switch>
        </div>
        <output className={note}>{decorative ? "Decorative · Hidden from assistive technology." : `Semantic · Exposed as a ${orientation} separator.`} Both stay out of the tab order.</output>
      </div>
    </section>
    <section aria-label="Variants" className={section}>
      <h2 className={title}>Full length and insets</h2>
      <p className={note}>Inset trims the start edge. Middle trims both ends. Each inset is 16 px, capped at a quarter of the available length on short rules.</p>
      {axes.map(axis=><div key={axis} className="grid gap-4 md:grid-cols-3">
        {rules.map(v=><figure key={v} className={tile}>
          <div dir={rtl ? "rtl":"ltr"}><RuleSample orientation={axis} variant={v} decorative/></div>
          <figcaption className="text-center text-label-medium capitalize">{axis} · {v}</figcaption>
        </figure>)}
      </div>)}
    </section>
    <section aria-label="Sizes" className={section}>
      <h2 className={title}>One weight, flexible length</h2>
      <p className={note}>The rule stays 1 px thick. Use the parent width for lists and a fixed height between controls.</p>
      <div className={tile}>
        <Divider decorative/><span className={note}>Full width</span>
        <div className={row}>{[["h-6",24],["h-12",48],["h-24",96]].map(([cls,px])=>
          <div key={px} className="flex items-center gap-4"><Divider decorative orientation="vertical" className={String(cls)}/><span className={note}>{px} px</span></div>)}</div>
      </div>
    </section>
    <section aria-label="States and motion" className={section}>
      <h2 className={title}>States and motion</h2>
      <p className={note}>A separator stays still on hover, focus and press. Cycle the insets to see the endpoints move while the labels hold their positions. Reduced motion applies the new length immediately.</p>
      <div className={tile}><RuleSample orientation={orientation} variant={replay} decorative/></div>
      <div className={row}>
        <Button leadingIcon={<RefreshIcon/>} onClick={()=>setReplay(replay === "full" ? "inset" : replay === "inset" ? "middle" : "full")}>Cycle insets</Button>
        <output className="text-label-large capitalize">{replay}</output>{standard}
      </div>
    </section>
    <Usage code={code}/>
  </>;
}

function Usage({code}:{code:string}) {
  return <section className={section}><h2 className={title}>Usage</h2>
    <pre className="overflow-auto rounded-large bg-surface-container-low p-5 text-body-medium"><code>{code}</code></pre>
  </section>;
}

function Transport() {
  const [live, setLive] = useState(false);
  const [loop, setLoop] = useState(false);
  return <section aria-label="Transport" className={section}>
    <h2 className={title}>Herald Mix · Transport</h2>
    <p className={note}>This excerpt uses a 24-second recording at 48 kHz. Live input hides the duration and Loop. Narrow screens omit the decorative divider.</p>
    <Card variant="filled" className="grid gap-4">
      <div className={row}>
        <span className="font-mono text-body-medium tabular-nums">0:08.50{!live && " / 0:24.00"}</span>
        {!live && <>
          <Divider decorative orientation="vertical" className="hidden h-6 sm:block"/>
          <Switch checked={loop} onChange={e=>setLoop(e.target.checked)}>Loop</Switch>
        </>}
      </div>
    </Card>
    <div className={row}>
      <Switch checked={live} onChange={e=>setLive(e.target.checked)}>Live input</Switch>
      {!live && <output className="font-mono text-body-medium text-primary">onLoop({String(loop)}, 0, 1152000)</output>}
    </div>
  </section>;
}

export function ContainmentStudy({divider,...props}:StudyProps & {divider:boolean}) {
  const standard = <Switch checked={props.theme.motion === "standard"} onChange={e=>props.setTheme({...props.theme,motion:e.target.checked ? "standard":"expressive"})}>Standard motion</Switch>;
  return <StudyLayout slug={divider ? "divider":"card"} {...props}>
    <header className="grid gap-2">
      <p className="text-label-large text-primary">Containment / Material 3 Expressive</p>
      <h1 className="text-headline-large sm:text-display-large">{divider ? "Divider":"Card"}</h1>
      <p className="text-body-large text-on-surface-variant">{divider ? "Separate related rows or adjacent controls with a single quiet line." : "Group a session’s details on one surface, or give the entire card a single action."}</p>
    </header>
    {divider ? <Rules standard={standard}/> : <Cards standard={standard}/>}
    <Transport/>
  </StudyLayout>;
}
