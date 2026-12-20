import { Button, OtpInput, Switch } from "@authentiq-tech/web";
import { useRef, useState } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Scene, Usage } from "./StudySamples";

export function OtpStudy(props: StudyProps) {
  const [code, setCode] = useState("");
  const [compact, setCompact] = useState(false);
  const [error, setError] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  return <StudyLayout slug="otp-input" {...props}>
    <header className="grid gap-2">
      <p className="text-label-large text-primary">Inputs / Material 3 Expressive</p>
      <h1 className="text-headline-large sm:text-display-large">OtpInput</h1>
      <p className="text-body-large text-on-surface-variant">Type or paste a sample code. Select a digit to replace it.</p>
    </header>
    <Scene>
      <form noValidate className="grid w-full min-w-0 max-w-sm gap-4" data-density={compact ? "compact" : undefined}
        onSubmit={event => {event.preventDefault(); setError(code.length !== 6); input.current?.focus();}}>
        <OtpInput ref={input} label="Verification code" aria-describedby="otp-hint" value={code}
          onValueChange={next => {setCode(next); setError(false);}} error={error}/>
        <p id="otp-hint" role="status" className={error ? "text-body-medium text-error" : "text-body-medium text-on-surface-variant"}>
          {error ? "Enter all six digits." : code.length === 6 ? "All six digits entered." : "Use six sample digits."}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button type="submit">Check length</Button>
          <Button type="button" variant="text" onClick={()=>{setCode(""); setError(false); input.current?.focus();}}>Clear</Button>
        </div>
      </form>
    </Scene>
    <Switch checked={compact} onCheckedChange={setCompact}>Compact</Switch>
    <section className="grid gap-6 sm:grid-cols-2">
      <OtpInput label="Four digits · read only" length={4} value="" onValueChange={()=>{}} readOnly/>
      <OtpInput label="Verification unavailable" value="" onValueChange={()=>{}} disabled/>
    </section>
    <Usage lines={['import { OtpInput } from "@authentiq-tech/web";', '<OtpInput label="Verification code" value={code} onValueChange={setCode} />']}/>
  </StudyLayout>;
}
