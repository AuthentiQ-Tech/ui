import { ReviewGallery } from "./ReviewGallery";
import { BackIcon, CheckIcon } from "@authentiq-tech/icons";
import { ScrollView, Button, Checkbox, Select, SegmentedButton, Switch, themeAttributes, type ThemeAttributeOptions } from "@authentiq-tech/web";
import { useEffect, useState } from "react";

interface PaperProps {
  theme: ThemeAttributeOptions;
  setTheme: (theme: ThemeAttributeOptions) => void;
  back: () => void;
}

export function PaperPage({ theme, setTheme, back }: PaperProps) {
  const [raised, setRaised] = useState(true);
  const [solid, setSolid] = useState(false);
  const [selected, setSelected] = useState(false);
  const contrast = theme.contrast === "high" || theme.contrast === "medium";
  return (
    <div {...themeAttributes(theme)} className="paper-study bg-surface text-on-surface">
      <ScrollView aria-label="Paper documentation" className="h-dvh" viewportClassName="aq-doc-page">
        <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-8">
          <nav aria-label="Review" className="flex flex-wrap items-center justify-between gap-3 py-5">
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="text" leadingIcon={<BackIcon />} onClick={back}>AuthentiQ UI</Button>
              <a className="focus-ring text-label-large text-primary" href="#visual-reference">Visual reference</a>
              <a className="focus-ring text-label-large text-primary" href="#corrections">Before and after</a>
              <a className="focus-ring text-label-large text-primary" href={import.meta.env.BASE_URL + "components/button/"}>Button</a>
              <a className="focus-ring text-label-large text-primary" href={import.meta.env.BASE_URL + "components/icon-button/"}>IconButton</a>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <Switch checked={theme.mode === "dark"} onChange={e => setTheme({...theme, mode: e.target.checked ? "dark" : "light"})}>Dark</Switch>
              <Switch checked={contrast} onChange={e => setTheme({...theme, contrast: e.target.checked ? "high" : "standard"})}>High contrast</Switch>
            </div>
          </nav>
          <main>
            <div className="flex flex-wrap items-end justify-between gap-5 pt-6 pb-7">
              <div>
                <p className="text-label-large text-primary">Foundations / Material 3 Expressive</p>
                <h1 className="mt-2 text-display-medium sm:text-display-large">Soft paper</h1>
              </div>
              <SegmentedButton aria-label="Surface finish" selection="single" value={contrast || solid ? "solid" : "paper"}
                disabled={contrast} items={[{value:"paper",label:"Paper"},{value:"solid",label:"Solid"}]}
                onValueChange={v => setSolid(v === "solid")} />
            </div>
            <div className="paper-scene flex items-center rounded-extra-large-increased p-5 sm:p-14">
              <section className="aq-paper w-full max-w-sm rounded-extra-large p-6 sm:p-8"
                data-raised={raised || undefined} data-solid={solid || undefined}>
                <div className="paper-stack" aria-hidden="true"><i/><i/><i/></div>
                <h2 className="mt-6 text-headline-medium" aria-live="polite">{raised ? "Raised" : "Flat"} {contrast || solid ? "surface" : "paper"}</h2>
                <p className="mt-2 text-body-large">
                  {contrast ? "A solid fill keeps the text clear without adding a border." :
                    solid ? "The opaque surface hides every ridge behind it." : "The ridges soften into a wash of color. The words stay sharp."}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <Button className="w-20" onClick={() => setRaised(!raised)}>{raised ? "Lower" : "Raise"}</Button>
                  <Button className="w-26" selected={selected} variant="tonal" leadingIcon={selected ? <CheckIcon/> : undefined}
                    onClick={() => setSelected(!selected)}>Select</Button>
                  <Button variant="text" disabled>Disabled</Button>
                </div>
              </section>
            </div>
            <div className="mt-7 grid gap-6 sm:grid-cols-3">
              <section><h2 className="text-title-medium">Surface</h2><p className="mt-2 text-body-medium text-on-surface-variant">Compare paper with solid. Paper uses a 78% surface tint over 18px of blur where supported.</p></section>
              <section><h2 className="text-title-medium">Depth</h2><p className="mt-2 text-body-medium text-on-surface-variant">Raise and lower the sheet. The shadow fades away, leaving a borderless sheet.</p></section>
              <section><h2 className="text-title-medium">Motion</h2><p className="mt-2 text-body-medium text-on-surface-variant">Hold a button, release it, then toggle Select. Try Tab and Space to check keyboard feedback.</p></section>
            </div>
            <VisualReference/>
            <ReviewGallery/>
            <footer className="mt-10 flex flex-wrap items-center justify-between gap-4">
              <Switch checked={theme.theme === "herald-mix"} onChange={e => setTheme({...theme, theme:e.target.checked ? "herald-mix" : "default"})}>Herald Mix theme</Switch>
              <a className="focus-ring text-label-large text-primary underline" href={import.meta.env.DEV ? new URL("../../../packages/web/docs/foundations/paper.md", import.meta.url).href : import.meta.env.BASE_URL + "foundations/paper/index.md"}>Read the style guide</a>
            </footer>
          </main>
        </div>
      </ScrollView>
    </div>
  );
}

function VisualReference() {
  useEffect(() => {
    if (window.location.hash === "#visual-reference") document.getElementById("visual-reference")?.scrollIntoView();
  }, []);
  const [monitor, setMonitor] = useState("stereo");
  const [armed, setArmed] = useState(true);
  const [input, setInput] = useState("mic");
  const [saved, setSaved] = useState(false);
  const examples = [
    ["Button", "button", "Hold to change the corners. Release and watch the check appear inside the same width.",
      <Button variant="tonal" className="w-32" selected={saved} onClick={()=>setSaved(!saved)}
        leadingIcon={saved ? <CheckIcon/> : undefined}>Save</Button>],
    ["Checkbox", "checkbox", "Hover over the words. The whole label responds to a click, while the halo stays with the mark.",
      <Checkbox checked={armed} onChange={e=>setArmed(e.target.checked)}>Arm track</Checkbox>],
    ["SegmentedButton", "segmented-button", "Switch channels and reverse midway. The ends stay round and the selection travels inside them.",
      <SegmentedButton aria-label="Channels" selection="single" value={monitor} onValueChange={setMonitor}
        items={[{value:"mono",label:"Mono"},{value:"stereo",label:"Stereo"}]}/>],
    ["Select", "select", "Open the list and use the arrows. The saved choice keeps its check until you confirm.",
      <Select label="Input" value={input} onValueChange={setInput}
        items={[{value:"mic",label:"Microphone"},{value:"line",label:"Line in"}]}/>],
  ] as const;
  return <section id="visual-reference" className="mt-14 scroll-mt-6">
    <p className="text-label-large text-primary">Approved components</p>
    <h2 className="mt-2 text-headline-large">Visual reference</h2>
    <div className="mt-6 grid gap-x-8 gap-y-7 md:grid-cols-2">
      {examples.map(([name,slug,detail,control])=><article key={slug} className="grid min-w-0 content-start gap-3">
        <div className="grid min-h-32 place-items-center rounded-extra-large bg-surface-container-low p-5">{control}</div>
        <h3 className="text-title-medium"><a className="focus-ring text-primary" href={import.meta.env.BASE_URL+"components/"+slug+"/"}>{name} ↗</a></h3>
        <p className="text-body-medium text-on-surface-variant">{detail}</p>
      </article>)}
    </div>
  </section>;
}
