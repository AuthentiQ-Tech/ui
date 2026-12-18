import { useState } from "react";
import { Banner } from "../../src/components/banner";
import { Button } from "../../src/components/button";

export function BasicBanner() {
  const [enabled, setEnabled] = useState(false);
  return enabled ? <Banner tone="success">Autosave is on.</Banner> :
    <Banner tone="warning" action={
      <Button variant="text" size="xs" className="text-current" onClick={() => setEnabled(true)}>Enable</Button>
    }>Autosave is off</Banner>;
}
