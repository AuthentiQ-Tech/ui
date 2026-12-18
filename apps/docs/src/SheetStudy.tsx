import { useRef, useState } from "react";
import { ScrollView, BottomSheet, Button, IconButton, SideSheet, Switch } from "@authentiq-tech/web";
import { CloseIcon } from "@authentiq-tech/icons";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Usage } from "./StudySamples";

const topics = {
  Install: "Choose a workstation and connect the audio interface before opening the console.",
  Onboarding: "Choose the input device, name the channels and check each source.",
  Daily: "Load the saved scene and check the monitor mix before recording.",
  Failover: "Identify the backup source and check its level before switching.",
  Troubleshooting: "If a channel is silent, inspect its input assignment and mute state.",
};
// Sample copy for testing a guide that extends beyond the viewport.
const rehearsal = [
  ["Before rehearsal", "Write down the workstation, interface and scene you are using. Keep a copy of the working setup so the next operator can find it."],
  ["Trace one channel", "Follow the input from its source to the console. Compare the channel label with the source and note which mix receives it."],
  ["Check the recording", "Use a short spoken phrase in the rehearsal recording. Listen back and compare what you hear with the channel you followed."],
  ["Compare the backup", "Locate the backup recording and compare the same phrase. Note any differences between the two recordings."],
  ["Hand over", "Record which scene you checked and where you saved the rehearsal. Leave a note about anything that still needs attention."],
];
const row = "flex flex-wrap items-center gap-4";
const note = "text-body-medium text-on-surface-variant";

export function SheetStudy({ bottom, ...props }: StudyProps & { bottom: boolean }) {
  const Sheet = bottom ? BottomSheet : SideSheet;
  const name = bottom ? "BottomSheet" : "SideSheet";
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState<keyof typeof topics>("Install");
  const article = useRef<HTMLDivElement>(null);
  const [solid, setSolid] = useState(false);
  const [compact, setCompact] = useState(false);
  const [long, setLong] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [rtl, setRtl] = useState(false);
  const [slow, setSlow] = useState(false);
  const [still, setStill] = useState(false);
  const title = long ? "Guide to setting up the main auditorium recording workstation" : "Guide";
  const size = bottom ? "Full width, as tall as the content up to the viewport height." : "Full height, up to 360 px wide.";
  return <StudyLayout {...props} slug={bottom ? "bottom-sheet" : "side-sheet"}>
    <header className="grid gap-2">
      <h1 className="text-display-small wrap-anywhere">{name}</h1>
      <p className="text-body-large">{size} {bottom ? "Rises from the bottom." : "Opens at the end of the reading direction."}</p>
    </header>
    <div data-density={compact ? "compact" : "default"} data-still={still || undefined} className="grid min-w-0 gap-9">
      <section className="grid gap-6 md:grid-cols-2">
        <div className="paper-scene grid min-h-64 content-center justify-items-center gap-4 rounded-extra-large p-5">
          <Button onClick={() => setOpen(true)}>Open guide</Button>
          <output className="rounded-large bg-surface px-4 py-2 text-label-large">Last topic · {topic}</output>
        </div>
        <div className="grid content-center gap-4">
          <h2 className="text-headline-small">Herald Mix Lab · {bottom ? "proposed mobile guide" : "local guide study"}</h2>
          <p className={note}>Drag the handle {bottom ? "down" : rtl ? "left" : "right"} to dismiss, or tap it. Release a short pull to return. Escape also closes the guide. Reopen to return to your topic. Try Full article to scroll the notes.</p>
          <div className={row}>
            <Switch checked={solid} onCheckedChange={setSolid}>Solid</Switch>
            <Switch checked={compact} onCheckedChange={setCompact}>Compact</Switch>
            <Switch checked={long} onCheckedChange={setLong}>Long title</Switch>
            <Switch checked={expanded} onCheckedChange={setExpanded}>Full article</Switch>
            <Switch checked={rtl} onCheckedChange={setRtl}>Right to left</Switch>
            <Switch checked={slow} disabled={still} onCheckedChange={setSlow}>Quarter speed</Switch>
            <Switch checked={still} onCheckedChange={setStill}>Reduced motion</Switch>
          </div>
        </div>
      </section>
      <div data-modal-slow={slow || undefined} dir={rtl ? "rtl" : "ltr"}>
        <Sheet open={open} onOpenChange={setOpen} title={title} solid={solid}>
          <div className="flex h-full max-w-2xl flex-col gap-5">
            <div role="group" aria-label="Guide topics" className="flex shrink-0 flex-wrap gap-2">
              {(Object.keys(topics) as (keyof typeof topics)[]).map(item =>
                <Button key={item} variant="tonal" selected={item === topic} onClick={() => {
                  if (item !== topic) article.current?.scrollTo(0, 0);
                  setTopic(item);
                }}>{item}</Button>)}
            </div>
            <ScrollView role="article" ref={article} aria-label={topic}
              className={expanded ? "min-h-24 rounded-small" : "shrink-0"}
              contentClassName={expanded ? "ps-1 pe-6 py-2" : ""}>
              <h3 aria-live="polite" className="text-title-medium">{topic}</h3>
              <p dir="auto" className="mt-2">{topics[topic]}</p>
              {expanded && rehearsal.map(([heading, copy]) =>
                <section key={heading} dir="auto" className="mt-4 grid gap-1">
                  <h4 className="text-title-small">{heading}</h4>
                  <p>{copy}</p>
                </section>)}
            </ScrollView>
          </div>
        </Sheet>
      </div>
      <section className="grid min-w-0 gap-4">
        <h2 className="text-headline-small">Surface and density</h2>
        <p className={note}>Static views of the same sheet. Compact spacing keeps the 40 px Close target. Try hover, focus and press in the live guide.</p>
        <div className="grid min-w-0 gap-6 md:grid-cols-2" dir={rtl ? "rtl" : "ltr"}>
          {[false,true].map(dense => <figure key={String(dense)} data-density={dense ? "compact" : "default"} className="grid min-w-0 gap-3">
            <figcaption className="text-title-medium">{dense ? "Compact · solid · unavailable" : "Default · paper · selected"}</figcaption>
            <div inert data-ready className={"modal-sample paper-scene grid overflow-hidden rounded-extra-large " + (bottom ? "items-end pt-10" : "justify-items-end ps-6")}>
              <Sheet open={false} onOpenChange={setOpen} title={title} solid={dense}>
                <div className="flex flex-wrap gap-2">
                  <Button variant="tonal" selected>Install</Button>
                  <Button variant="tonal" selected={false} disabled={dense}>Daily</Button>
                </div>
                <p dir="auto" className="mt-4">{dense ? "Daily is unavailable offline." : topics.Install}</p>
              </Sheet>
            </div>
          </figure>)}
        </div>
      </section>
      <section className="grid gap-4">
        <h2 className="text-headline-small">Close button · simulated states</h2>
        <div inert className={row}>
          {["Rest","Hover","Focus","Pressed"].map(frame =>
            <figure key={frame} data-frame={frame} className="grid justify-items-center gap-3 p-2">
              <IconButton aria-label="Close" icon={<CloseIcon/>}/>
              <figcaption className={note}>{frame}</figcaption>
            </figure>)}
        </div>
      </section>
      <Usage lines={["<"+name+' open={open} onOpenChange={setOpen} title="Guide">', "  <GuideTopics topic={topic} onSelect={setTopic} />", "</"+name+">"]}/>
    </div>
  </StudyLayout>;
}
