import { RuleTester } from "eslint";
import { describe, expect, it } from "vitest";
import { findViolations } from "../src/classes";
import { noForeignUi } from "../src/rules/no-foreign-ui";
import { noInlineSvg } from "../src/rules/no-inline-svg";
import { noRawDesignValues } from "../src/rules/no-raw-design-values";

RuleTester.describe = describe;
RuleTester.it = it;
RuleTester.itOnly = it.only;

const tester = new RuleTester({
  languageOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
    parserOptions: { ecmaFeatures: { jsx: true } },
  },
});

tester.run("no-foreign-ui", noForeignUi, {
  valid: [
    'import { Button } from "@authentiq-tech/web";',
    'import { useState } from "react";',
    { code: 'import * as Slot from "@radix-ui/react-slot";', options: [{ allow: ["@radix-ui/react-slot"] }] },
  ],
  invalid: [
    { code: 'import { Dialog } from "@radix-ui/react-dialog";', errors: [{ messageId: "foreign" }] },
    { code: 'import { Button } from "@/components/ui/button";', errors: [{ messageId: "foreign" }] },
    { code: 'import { Button } from "../components/ui/button";', errors: [{ messageId: "foreign" }] },
    { code: 'import Button from "@mui/material/Button";', errors: [{ messageId: "foreign" }] },
    { code: 'export { Button } from "@heroui/react";', errors: [{ messageId: "foreign" }] },
    { code: 'const m = import("antd");', errors: [{ messageId: "foreign" }] },
    { code: 'import { Mic } from "lucide-react";', errors: [{ messageId: "icon" }] },
    { code: 'import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";', errors: [{ messageId: "icon" }] },
  ],
});

tester.run("no-inline-svg", noInlineSvg, {
  valid: ['const icon = <span data-testid="icon" />;', 'import { StyleDoIcon } from "@authentiq-tech/icons";'],
  invalid: [{ code: "const icon = <svg viewBox=\"0 0 24 24\" />;", errors: [{ messageId: "inline" }] }],
});

tester.run("no-raw-design-values", noRawDesignValues, {
  valid: [
    'const a = <div className="bg-surface-container-low text-on-surface rounded-medium p-4 gap-2" />;',
    'const a = <div className={cn("text-body-medium", active && "bg-primary text-on-primary")} />;',
    'const a = <div className="hover:bg-primary-container [&_svg]:size-5 data-[state=open]:shadow-level2" />;',
    'const a = <div className="rounded-[inherit] transition-[border-radius,background-color]" />;',
    'const a = <div className="bg-on-surface/12 text-on-surface/38 rounded-full shadow-level1" />;',
    'const s = "text-sm bg-blue-500"; // not a class context',
  ],
  invalid: [
    { code: 'const a = <div className="bg-blue-500" />;', errors: [{ messageId: "palette" }] },
    { code: 'const a = <div className="text-sm text-gray-700" />;', errors: [{ messageId: "text-size" }, { messageId: "palette" }] },
    { code: 'const a = <div className="rounded-lg shadow-md" />;', errors: [{ messageId: "radius" }, { messageId: "shadow" }] },
    { code: 'const a = <div className="p-[13px]" />;', errors: [{ messageId: "arbitrary" }] },
    { code: 'const a = <div className="bg-[#ff0000]" />;', errors: [{ messageId: "arbitrary" }] },
    { code: 'const a = <div className="dark:bg-surface-container-high" />;', errors: [{ messageId: "dark-override" }] },
    { code: 'const a = <div className={cn("p-4", { "text-red-600": error })} />;', errors: [{ messageId: "palette" }] },
    { code: "const a = <div className={`flex ${x ? \"rounded-xl\" : \"\"}`} />;", errors: [{ messageId: "radius" }] },
    { code: 'const v = cva("rounded-md", { variants: { tone: { danger: "bg-red-500" } } });', errors: [{ messageId: "radius" }, { messageId: "palette" }] },
  ],
});

describe("findViolations", () => {
  it("treats bracketed variants as variants, not values", () => {
    expect(findViolations("data-[state=open]:bg-primary-container [&>svg]:size-6")).toEqual([]);
  });
  it("catches important and negative forms", () => {
    expect(findViolations("!bg-white -mt-[3px]").map((v) => v.kind)).toEqual(["palette", "arbitrary"]);
  });
});
