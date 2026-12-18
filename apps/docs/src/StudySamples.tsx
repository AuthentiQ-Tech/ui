import { Button, Card } from "@authentiq-tech/web";
import type { ReactNode } from "react";

const section = "grid min-w-0 gap-4";
const title = "text-headline-small";

export function Choose<T extends string>({label, values, value, change}: {
  label:string; values:readonly T[]; value:T; change:(v:T)=>void;
}) {
  return <div role="group" aria-label={label} className="flex flex-wrap gap-2">
    {values.map(v=><Button key={v} className="capitalize" variant="tonal" selected={value===v} onClick={()=>change(v)}>{v==="sm" ? "Small":v}</Button>)}
  </div>;
}

export function Scene({children}: {children:ReactNode}) {
  return <div className="paper-scene grid min-w-0 place-items-center rounded-extra-large-increased p-4 sm:p-8">
    <Card variant="paper" className="grid min-h-64 w-full min-w-0 content-center justify-items-center gap-5 rounded-extra-large px-6">
      {children}
    </Card>
  </div>;
}

export function Usage({lines}:{lines:(string|false)[]}) {
  return <section className={section}><h2 className={title}>Usage</h2>
    <pre className="overflow-auto rounded-large bg-surface-container-low p-5 text-body-medium"><code>{lines.filter(Boolean).join("\n")}</code></pre>
  </section>;
}
