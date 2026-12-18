import { useRef, useState } from "react";
import { Button, Dialog, ScrollView, Switch, type ScrollViewProps } from "@authentiq-tech/web";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Choose, Usage } from "./StudySamples";

const tracks = ["Overture", "Morning light", "Still water", "The crossing", "Interlude", "Open sky",
  "Slow dance", "Paper boats", "First snow", "Nightfall", "Afterglow", "Encore"];
const row = "flex flex-wrap items-center gap-3";

function SetList({ axis, short }: { axis: ScrollViewProps["axis"]; short: boolean }) {
  const horizontal = axis === "horizontal";
  return <ol className={horizontal ? "flex gap-3 p-6" : "px-6 py-2"}>
    {tracks.slice(0, short ? 1 : tracks.length).map((name, i) =>
      <li key={name} className={horizontal
        ? "grid w-40 gap-3 rounded-large bg-surface-container p-4 compact:gap-2"
        : "flex min-h-14 items-center gap-4 compact:min-h-12"}>
        <span className="text-label-medium tabular-nums text-primary">{String(i+1).padStart(2,"0")}</span>
        <span className="min-w-0 grow wrap-anywhere text-title-medium">{name}</span>
        {axis === "both" && <span className="flex w-xl justify-around text-body-medium text-on-surface-variant">
          <span>Take {i%3+1}</span><span>{90+i*2} BPM</span><span>48 kHz</span><span>Stereo</span>
        </span>}
        <span className="text-body-medium tabular-nums text-on-surface-variant">{2+i%4}:{String(i*13%60).padStart(2,"0")}</span>
      </li>)}
  </ol>;
}

export function ScrollStudy(props: StudyProps) {
  const [axis, setAxis] = useState<"vertical"|"horizontal"|"both">("vertical");
  const [bars, setBars] = useState<"auto"|"always"|"hidden">("auto");
  const [compact, setCompact] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [rtl, setRtl] = useState(false);
  const [short, setShort] = useState(false);
  const [plain, setPlain] = useState(false);
  const [still, setStill] = useState(false);
  const [slow, setSlow] = useState(false);
  const [open, setOpen] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);

  function replay() {
    const node = viewport.current;
    if (!node) return;
    const reset = node.scrollTop > 0 || Math.abs(node.scrollLeft) > 0;
    node.scrollTo({
      top: reset ? 0 : node.scrollHeight,
      left: reset ? 0 : node.scrollWidth * (rtl ? -1 : 1),
      behavior: still || matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }
  return <StudyLayout slug="scroll-view" {...props}>
    <section className="grid min-w-0 gap-4">
      <h1 className="text-display-small">ScrollView</h1>
      <p className="text-body-large">Scroll the set list, then open the dialog. The list should stay in place.</p>
      <div className={plain ? "" : "paper-scene rounded-extra-large p-3 sm:p-8"}>
        <div data-scroll-study="" data-density={compact ? "compact" : "default"} dir={rtl ? "rtl" : "ltr"}
          data-still={still || undefined} data-slow={slow || undefined}
          className={"mx-auto grid max-w-2xl grid-cols-1 gap-4 p-4 sm:p-6 " + (plain ? "" : "aq-paper rounded-extra-large")}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-title-large">Set list</h2>
            <span dir="auto" className="text-label-large text-on-surface-variant">{short ? "1 track" : "12 tracks"}</span>
          </div>
          <ScrollView aria-label="Set list" ref={viewport} disabled={disabled} axis={axis} bars={bars} dir={rtl ? "rtl" : "ltr"}
            className={(axis === "horizontal" ? "h-44 " : "h-60 compact:h-52 ") + "rounded-large " + (plain ? "" : "bg-surface")}>
            <SetList axis={axis} short={short}/>
          </ScrollView>
          <div className={row}>
            <Button variant="tonal" disabled={disabled || (short && axis !== "both")} onClick={replay}>Replay scroll</Button>
            <Button variant="text" onClick={()=>setOpen(true)}>Open dialog</Button>
          </div>
        </div>
      </div>
      <Dialog open={open} onOpenChange={setOpen} title="Set list">
        <ScrollView aria-label="Dialog tracks" className="max-h-48 rounded-medium bg-surface">
          <SetList axis="vertical" short={false}/>
        </ScrollView>
      </Dialog>
      <div className={row}>
        <Choose label="Axis" values={["vertical","horizontal","both"]} value={axis} change={setAxis}/>
        <Choose label="Bars" values={["auto","always","hidden"]} value={bars} change={setBars}/>
      </div>
      <div className={row}>
        <Switch checked={short} onCheckedChange={setShort}>One track</Switch>
        <Switch checked={compact} onCheckedChange={setCompact}>Compact</Switch>
        <Switch checked={rtl} onCheckedChange={setRtl}>Right to left</Switch>
        <Switch checked={disabled} onCheckedChange={setDisabled}>Disabled</Switch>
        <Switch checked={slow} disabled={still} onCheckedChange={setSlow}>Quarter speed</Switch>
        <Switch checked={still} onCheckedChange={setStill}>Reduced motion</Switch>
        <Switch checked={plain} onCheckedChange={setPlain}>Plain surface</Switch>
      </div>
      <p className="text-body-medium text-on-surface-variant">Tab to the list and use the arrow keys, or drag the thumb. Quarter speed slows the thumb’s appearance. Scrolling follows your input.</p>
    </section>
    <section className="grid gap-4">
      <h2 className="text-headline-small">Overlay states</h2>
      <p className="text-body-medium">Simulated states · The 6 px thumb narrows to 4 px in compact layouts. Its target stays 24 px wide.</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {["Rest","Compact","Hover","Focus","Dragging","Disabled"].map(frame =>
          <figure key={frame} className="grid min-w-0 gap-2">
            <figcaption className="text-label-large">{frame}</figcaption>
            <div inert data-scroll-frame={frame} data-density={frame==="Compact" ? "compact" : "default"}>
              <ScrollView aria-label={frame} disabled={frame==="Disabled"} bars={frame==="Rest" ? "auto" : "always"}
                contentClassName="compact:py-2" className="h-32 rounded-large bg-surface-container-low">
                <SetList axis="vertical" short={false}/>
              </ScrollView>
            </div>
          </figure>)}
      </div>
    </section>
    <Usage lines={['import { ScrollView } from "@authentiq-tech/web"',
      '<ScrollView aria-label="Set list" className="h-60" contentClassName="p-6"',
      '  axis="'+axis+'" bars="'+bars+'"'+(disabled ? ' disabled' : '')+(rtl ? ' dir="rtl"' : '')+'>',
      '  {tracks}', '</ScrollView>']}/>
  </StudyLayout>;
}
