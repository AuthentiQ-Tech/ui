import { useState } from "react";
import { OtpInput } from "@authentiq-tech/web";

export function BasicOtpInput() {
  const [code, setCode] = useState("");
  return <OtpInput label="Verification code" value={code} onValueChange={setCode} />;
}
