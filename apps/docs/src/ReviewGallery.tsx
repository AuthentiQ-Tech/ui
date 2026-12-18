import { useEffect } from "react";
import meterBefore from "../../../packages/web/docs/review/meterBefore.png";
import meterAfter from "../../../packages/web/docs/review/meterAfter.png";
import gainBefore from "../../../packages/web/docs/review/gainBefore.png";
import gainAfter from "../../../packages/web/docs/review/gainAfter.png";
import iconBefore from "../../../packages/web/docs/review/iconBefore.png";
import iconAfter from "../../../packages/web/docs/review/iconAfter.png";
import emptyBefore from "../../../packages/web/docs/review/emptyBefore.png";
import emptyAfter from "../../../packages/web/docs/review/emptyAfter.png";
import panBefore from "../../../packages/web/docs/review/panBefore.png";
import panAfter from "../../../packages/web/docs/review/panAfter.png";
import stripBefore from "../../../packages/web/docs/review/stripBefore.png";
import stripAfter from "../../../packages/web/docs/review/stripAfter.png";
import bankBefore from "../../../packages/web/docs/review/bankBefore.png";
import bankAfter from "../../../packages/web/docs/review/bankAfter.png";
import eqBefore from "../../../packages/web/docs/review/eqBefore.png";
import eqAfter from "../../../packages/web/docs/review/eqAfter.png";

import switchBefore from "../../../packages/web/docs/review/switchBefore.png";
import switchAfter from "../../../packages/web/docs/review/switchAfter.png";

const cases = [
  ["One reading, one rail", "level-meter", meterBefore, meterAfter, 320, 168,
    "A half cap and two reduction lines", "A full clip cap and one shared rail",
    "The red cap now spans the whole strip. Two purple lines repeated one compressor reading. A single rounded rail now serves both channels."],
  ["Keep the next row still", "leveler-readout", gainBefore, gainAfter, 270, 192,
    "Choir rises when the sign disappears", "Choir holds its position",
    "Compare the two readings in each panel. At 238 px the shorter number let the name unwrap. Reserving the value width keeps Choir from moving 15 px."],
  ["Keep the button in place", "top-app-bar", iconBefore, iconAfter, 290, 268,
    "Pause moves to another row", "Play and Pause share one position",
    "In this 258 px header, Pause needs more space than Play. Reserve both labels before the icon changes so the same target stays under the pointer."],
  ["Leave room to recover", "empty-state", emptyBefore, emptyAfter, 216, 280,
    "The button falls outside the panel", "The folder and action both fit",
    "The folder fits in both panels. Only the compact illustration leaves enough room for the full action in a 184 × 248 px slot."],
  ["Check one step past center", "pan", panBefore, panAfter, 240, 136,
    "At +0.01 the left rail touches the focus ring", "Both rails leave equal space for the focused handle",
    "Look at the left edge of the ring. At zero and both limits the gap looked right. One step to the right revealed that the left rail still reached the center. Both ends now clear the handle by the same amount."],
  ["Follow the action to its result", "transport-toggles", stripBefore, stripAfter, 320, 436,
    "Channel status moves from below the controls to beside them", "Both statuses share a column and Restore stays in place",
    "Compare the top and bottom examples in each panel. Unmuting shortened the message and pulled Restore up 84 px. Reserve room for the longest result before the first press."],
  ["Reveal the affected item", "strip-bank", bankBefore, bankAfter, 216, 196,
    "Speech stays visible while Choir clips out of view", "Choir is in view with the red cap above its meter",
    "Clip input 3 at 320 px. Both banks register the same peak. Only the second reveals Choir. The action keeps focus and Pulpit remains selected until you choose a different channel."],
  ["Check what shows through", "eq-editor", eqBefore, eqAfter, 352, 192,
    "The curve crosses the center of the locked handle", "The locked handle stays solid over the curve",
    "Look inside the gray dot. Lowering its opacity exposed the line underneath. Mixing its color against the plot surface keeps the same quiet tone and hides the line."],
  ["Leave room for focus", "dynamics-editor", switchBefore, switchAfter, 228, 52,
    "The focus ring touches the L in Live", "Three pixels separate the ring from the label box",
    "In Compact, focus Live with the keyboard. The ring extends 5 px beyond the track. A 4 px gap let it touch the label. An 8 px gap keeps the first letter clear."],
] as const;

export function ReviewGallery() {
  useEffect(() => {
    if (location.hash === "#corrections") document.getElementById("corrections")?.scrollIntoView();
  }, []);
  return (
    <section id="corrections" aria-labelledby="gallery-title" className="mt-14 scroll-mt-6">
      <p className="text-label-large text-primary">Visual review</p>
      <h2 id="gallery-title" className="mt-2 text-headline-large">Before and after</h2>
      <p className="mt-3 max-w-2xl text-body-medium text-on-surface-variant">
        Earlier designs and their corrections in matching slots. These captures keep the same light theme as you change the page settings.
      </p>
      <div className="mt-8 grid gap-10">
        {cases.map(([title, slug, before, after, width, height, problem, result, detail]) => (
          <article key={slug} className="grid min-w-0 items-center gap-5 lg:grid-cols-3">
            <div>
              <h3 className="text-title-large">{title}</h3>
              <p className="mt-2 text-body-medium text-on-surface-variant">{detail}</p>
              <a className="focus-ring mt-3 inline-block text-label-large text-primary"
                href={import.meta.env.BASE_URL + "components/" + slug + "/"}>Try {slug.replaceAll("-", " ")} ↗</a>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
              {[["Before", before, problem], ["After", after, result]].map(([label, src, alt]) => (
                <figure key={label} className="flex min-w-0 flex-col gap-2">
                  <figcaption className="text-label-large">{label}</figcaption>
                  <div className="grid grow place-items-center rounded-large bg-surface-container-low p-2">
                    <img loading="lazy" width={width} height={height} className="h-auto max-w-full rounded-medium" src={src} alt={alt}/>
                  </div>
                </figure>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
