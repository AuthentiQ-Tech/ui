import { SetupDeviceIllustration, SetupNameIllustration, SetupRolesIllustration } from "@authentiq-tech/icons/illustrations";
import { useState } from "react";
import { Stepper } from "../../src/components/stepper";

const setup = [
  { value: "name", label: "Name" },
  { value: "device", label: "Device" },
  { value: "roles", label: "Roles" },
];

export function BasicStepper() {
  const [value, setValue] = useState("name");
  const art =
    value === "device" ? (
      <SetupDeviceIllustration className="w-40" />
    ) : value === "roles" ? (
      <SetupRolesIllustration className="w-40" />
    ) : (
      <SetupNameIllustration className="w-40" />
    );
  return (
    <div className="flex flex-col items-start gap-4">
      <Stepper label="Setup" steps={setup.map(step => ({ ...step, disabled: step.value === "roles" && value === "name" }))} value={value} onValueChange={setValue} />
      {art}
    </div>
  );
}
