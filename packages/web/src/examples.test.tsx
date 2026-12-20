import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BasicBadge } from "../examples/badge/basic";
import { BasicCard } from "../examples/card/basic";
import { BasicBanner } from "../examples/banner/basic";
import { BasicBottomSheet } from "../examples/bottom-sheet/basic";
import { BasicCommandPalette } from "../examples/command-palette/basic";
import { BasicDialog } from "../examples/dialog/basic";
import { BasicChip } from "../examples/chip/basic";
import { BasicDataTable } from "../examples/data-table/basic";
import { BasicEmptyState } from "../examples/empty-state/basic";
import { BasicFileDrop } from "../examples/file-drop/basic";
import { BasicList } from "../examples/list/basic";
import { BasicMenu } from "../examples/menu/basic";
import { BasicLoadingIndicator } from "../examples/loading-indicator/basic";
import { BasicProgress } from "../examples/progress/basic";
import { BasicSideSheet } from "../examples/side-sheet/basic";
import { BasicSnackbar } from "../examples/snackbar/basic";
import { BasicChannelStrip } from "../examples/channel-strip/basic";
import { BasicFader } from "../examples/fader/basic";
import { BasicGainReductionMeter } from "../examples/gain-reduction-meter/basic";
import { BasicKnob } from "../examples/knob/basic";
import { BasicLevelMeter } from "../examples/level-meter/basic";
import { BasicLevelerReadout } from "../examples/leveler-readout/basic";
import { BasicLoudnessMeter } from "../examples/loudness-meter/basic";
import { BasicPan } from "../examples/pan/basic";
import { BasicParameterRow } from "../examples/parameter-row/basic";
import { BasicTransportToggles } from "../examples/transport-toggles/basic";
import { BasicValueScrubField } from "../examples/value-scrub-field/basic";
import { BasicNavigationRail } from "../examples/navigation-rail/basic";
import { BasicSplitButton } from "../examples/split-button/basic";
import { BasicStepper } from "../examples/stepper/basic";
import { BasicStripBank } from "../examples/strip-bank/basic";
import { BasicSpectrumAnalyzer } from "../examples/spectrum-analyzer/basic";
import { BasicEqEditor } from "../examples/eq-editor/basic";
import { BasicDynamicsEditor } from "../examples/dynamics-editor/basic";
import { BasicBusSection } from "../examples/bus-section/basic";
import { BasicDecisionReadout } from "../examples/decision-readout/basic";
import { BasicTransport } from "../examples/transport/basic";
import { BasicRecordControls } from "../examples/record-controls/basic";
import { BasicMarkers } from "../examples/markers/basic";
import { BasicSceneBar } from "../examples/scene-bar/basic";
import { BasicTimeline } from "../examples/timeline/basic";
import { BasicMonitorControls } from "../examples/monitor-controls/basic";
import { BasicRoutingMatrix } from "../examples/routing-matrix/basic";
import { BasicTabs } from "../examples/tabs/basic";
import { BasicTopAppBar } from "../examples/top-app-bar/basic";
import { BasicCombobox } from "../examples/combobox/basic";
import { BasicSelect } from "../examples/select/basic";
import { BasicSlider } from "../examples/slider/basic";
import { BasicDivider } from "../examples/divider/basic";
import { BasicNumberField } from "../examples/number-field/basic";
import { BasicOtpInput } from "../examples/otp-input/basic";
import { BasicTextField } from "../examples/text-field/basic";
import { ErrorTextField } from "../examples/text-field/error";
import { PlainTooltip } from "../examples/tooltip/plain";
import { RichTooltip } from "../examples/tooltip/rich";
import { BasicButton } from "../examples/button/basic";
import { BasicCheckbox } from "../examples/checkbox/basic";
import { BasicKbd } from "../examples/kbd/basic";
import { BasicRadioGroup } from "../examples/radio-group/basic";
import { BasicStatusIndicator } from "../examples/status-indicator/basic";
import { BasicSwitch } from "../examples/switch/basic";
import { DestructiveButton } from "../examples/button/destructive";
import { DisabledButton } from "../examples/button/disabled";
import { ToggleButton } from "../examples/button/toggle";
import { ConnectedButtonGroup } from "../examples/button-group/connected";
import { StandardButtonGroup } from "../examples/button-group/standard";
import { BasicFab } from "../examples/fab/basic";
import { BasicIconButton } from "../examples/icon-button/basic";
import { ToggleIconButton } from "../examples/icon-button/toggle";
import { MultipleSegmentedButton } from "../examples/segmented-button/multiple";
import { SingleSegmentedButton } from "../examples/segmented-button/single";

describe("doc examples", () => {
  it("renders the button and icon button examples", () => {
    render(
      <>
        <BasicButton />
        <DisabledButton />
        <DestructiveButton />
        <ToggleButton />
        <ConnectedButtonGroup />
        <StandardButtonGroup />
        <SingleSegmentedButton />
        <MultipleSegmentedButton />
        <BasicFab />
        <BasicCheckbox />
        <BasicRadioGroup />
        <BasicSwitch />
        <BasicBadge />
        <BasicStatusIndicator />
        <BasicKbd />
        <BasicOtpInput />
        <BasicTextField />
        <ErrorTextField />
        <div data-testid="number-example"><BasicNumberField /></div>
        <PlainTooltip />
        <RichTooltip />
        <BasicCard />
        <BasicDivider />
        <BasicSlider />
        <BasicSelect />
        <BasicCombobox />
        <BasicChip />
        <BasicList />
        <BasicDataTable />
        <BasicEmptyState arm={() => undefined} />
        <BasicBanner />
        <BasicFileDrop />
        <BasicSnackbar />
        <BasicProgress />
        <BasicLoadingIndicator />
        <BasicDialog />
        <BasicMenu />
        <BasicSideSheet />
        <BasicBottomSheet />
        <BasicCommandPalette />
        <BasicSplitButton />
        <BasicTabs />
        <BasicTopAppBar />
        <BasicNavigationRail />
        <BasicStepper />
        <BasicLevelMeter />
        <BasicGainReductionMeter />
        <BasicLevelerReadout />
        <BasicLoudnessMeter />
        <BasicFader />
        <BasicKnob />
        <BasicPan />
        <BasicValueScrubField />
        <BasicTransportToggles />
        <BasicParameterRow />
        <BasicChannelStrip />
        <BasicStripBank />
        <BasicSpectrumAnalyzer />
        <BasicEqEditor />
        <BasicDynamicsEditor />
        <BasicBusSection />
        <BasicDecisionReadout />
        <BasicTransport />
        <BasicRecordControls />
        <BasicMarkers />
        <BasicSceneBar />
        <BasicTimeline />
        <BasicMonitorControls />
        <BasicRoutingMatrix />
        <BasicIconButton />
        <ToggleIconButton />
      </>,
    );
    const save = screen.getByRole("button", { name: "Save" });
    const sending = screen.getByRole("button", { name: "Sending" });
    const destructive = screen.getByRole("button", { name: "Delete take" });
    expect(save).toHaveProperty("disabled", false);
    expect(sending).toHaveProperty("disabled", true);
    expect(destructive.className).toContain("bg-error");
    expect(screen.getByRole("button", { name: "Favorite" }).getAttribute("aria-pressed")).toBe("false");
    expect(screen.getByRole("group", { name: "Transport" })).toBeTruthy();
    expect(screen.getByRole("radio", { name: "Input" }).getAttribute("aria-checked")).toBe("true");
    expect(screen.getByRole("button", { name: "Add member" })).toHaveProperty("disabled", false);
    expect(screen.getByRole("button", { name: "Settings" })).toHaveProperty("disabled", false);
    const mute = screen.getAllByRole("button", { name: "Mute" }).find((button) => button.hasAttribute("data-toggle"));
    expect(mute?.getAttribute("aria-pressed")).toBe("false");
    expect(screen.getByRole("checkbox", { name: "Archive the take" })).toHaveProperty("checked", false);
    expect(screen.getByRole("radio", { name: "Analog" })).toHaveProperty("checked", true);
    expect(screen.getByRole("switch", { name: "Show meters" })).toHaveProperty("checked", false);
    expect(screen.getByText("3", { selector: ".aq-badge.bg-error .aq-number" })).toBeTruthy();
    expect(screen.getByText("Connected")).toBeTruthy();
    expect(screen.getByText("Shift").tagName).toBe("KBD");
    expect(screen.getByRole("textbox", { name: "Session" })).toHaveProperty("value", "");
    expect(screen.getByText("Name the session")).toBeTruthy();
    expect(within(screen.getByTestId("number-example")).getByRole("textbox", { name: "Gain" })).toHaveProperty("value", "0");
    expect(screen.getByRole("button", { name: "Channel" })).toHaveProperty("disabled", false);
    expect(screen.getByText("Sunday mix")).toBeTruthy();
    expect(screen.getByRole("separator")).toBeTruthy();
    expect(screen.getByRole("slider", { name: "Studio monitor level" }).getAttribute("aria-valuenow")).toBe("-20");
    expect(screen.getByRole("button", { name: /Source/ }).textContent).toContain("Mic");
    expect(screen.getByRole("combobox", { name: "Preset" })).toHaveProperty("value", "Hall");
    expect(screen.getByRole("button", { name: "Vocal" }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("button", { name: /Lead vocal/ }).getAttribute("aria-current")).toBe("true");
    expect(screen.getByRole("cell", { name: "Main" })).toBeTruthy();
    expect(screen.getByText("No recordings")).toBeTruthy();
    expect(screen.getByText("Autosave is off")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Save take" })).toBeTruthy();
    expect(screen.getByRole("progressbar", { name: "Analysis" }).getAttribute("aria-valuenow")).toBe("40");
    expect(screen.getByRole("status", { name: "Rendering" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Review take" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Marker menu" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Open inspector" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Open levels" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Open commands" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Publish" })).toBeTruthy();
    expect(screen.getByRole("tab", { name: "Mix" }).getAttribute("aria-selected")).toBe("true");
    expect(screen.getByText("Rehearsal")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Board" }).getAttribute("aria-current")).toBe("page");
    expect(screen.getByRole("button", { name: "Name" }).getAttribute("aria-current")).toBe("step");
    expect(screen.getByRole("meter", { name: "Vocal" }).getAttribute("aria-valuenow")).toBe("-18");
    expect(screen.getByRole("meter", { name: "Compressor" }).getAttribute("aria-valuenow")).toBe("6");
    expect(screen.getByText("−3.2 dB")).toBeTruthy();
    expect(screen.getByText("−16.0 LUFS")).toBeTruthy();
    expect(screen.getByRole("slider", { name: "Trim 1" }).getAttribute("aria-valuenow")).toBe("-3");
    expect(screen.getByText("-3 dB")).toBeTruthy();
    expect(screen.getByRole("slider", { name: "Pan" }).getAttribute("aria-valuetext")).toBe("center");
    expect(screen.getAllByRole("slider", { name: "Threshold" }).some((node) => node.textContent === "-6.0 dB")).toBe(true);
    expect(screen.getByRole("group", { name: "Vocal channel" })).toBeTruthy();
    expect(screen.getByRole("slider", { name: "Glue threshold" }).getAttribute("aria-valuetext")).toBe("-10.0 dB");
    expect(screen.getByRole("button", { name: "Pulpit" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Aisle" })).toBeTruthy();
    expect(screen.getByRole("img", { name: "Vocal spectrum" })).toBeTruthy();
    expect(screen.getByRole("slider", { name: "Presence" })).toBeTruthy();
    expect(screen.getByRole("slider", { name: "Ratio" }).getAttribute("aria-valuetext")).toBe("4:1");
    expect(screen.getByRole("meter", { name: "House" })).toBeTruthy();
    expect(screen.getByRole("status", { name: "Decisions" }).textContent).toContain("Speech Active");
    expect(screen.getByRole("group", { name: "Session transport" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Record" })).toBeTruthy();
    expect(screen.getByRole("button", { name: /Sermon start\s*0:12/ })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Welcome" }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("group", { name: "Session timeline" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Calibrate" })).toBeTruthy();
    expect(screen.getByRole("checkbox", { name: "Pulpit to House" })).toBeTruthy();
    expect(screen.getByLabelText(/Drop or choose a recording/)).toBeTruthy();
  });
});
