import { useState } from "react";
import { TopAppBar } from "../../src/components/top-app-bar";

export function BasicTopAppBar() {
  const [raised, setRaised] = useState(false);
  return (
    <div className="max-h-48 overflow-auto" onScroll={event => setRaised(event.currentTarget.scrollTop > 0)}>
      <TopAppBar title="Rehearsal" subtitle="Sunday" className="sticky top-0" scrolled={raised} />
      <p className="min-h-64">Check the monitor mix before the opening cue.</p>
    </div>
  );
}
