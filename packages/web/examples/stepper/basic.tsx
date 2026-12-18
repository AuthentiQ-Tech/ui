import { SetupDeviceIllustration, SetupNameIllustration, SetupRolesIllustration } from "@authentiq-tech/icons/illustrations";
import { useState } from "react";
import { Stepper } from "../../src/components/stepper";

const setup = [
  { value: "device", label: "Device" },
  { value: "name", label: "Name" },
  { value: "roles", label: "Roles" },
];

export function BasicStepper() {
  const [value, setValue] = useState("name");
  const art =
    value === "device" ? (
      <SetupDeviceIllustration className="w-14" />
    ) : value === "roles" ? (
      <SetupRolesIllustration className="w-14" />
    ) : (
      <SetupNameIllustration className="w-14" />
    );
  return (
    <div className="flex flex-col items-center gap-4">
      <Stepper label="Setup" steps={setup.map(step => ({ ...step, disabled: step.value === "roles" && value === "name" }))} value={value} onValueChange={setValue} />
      {art}
    </div>
  );
}
