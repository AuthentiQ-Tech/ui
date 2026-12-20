// The review layout and browser coverage share this list.
function pair<A extends string, B extends string>(a: A, first: string, b: B, second: string) {
  return {
    [a]: { label: first, peer: b, peerLabel: second },
    [b]: { label: second, peer: a, peerLabel: first },
  } as Record<A | B, { label: string; peer: A | B; peerLabel: string }>;
}

export const studies = {
  "routing-matrix": { label: "RoutingMatrix", peer: "checkbox", peerLabel: "Checkbox" },
  ...pair("timeline", "Timeline", "markers", "Markers"),
  ...pair("transport", "Transport", "record-controls", "RecordControls"),
  ...pair("bus-section", "BusSection", "monitor-controls", "MonitorControls"),
  ...pair("dynamics-editor", "DynamicsEditor", "decision-readout", "DecisionReadout"),
  ...pair("spectrum-analyzer", "SpectrumAnalyzer", "eq-editor", "EqEditor"),
  ...pair("channel-strip", "ChannelStrip", "strip-bank", "StripBank"),
  ...pair("parameter-row", "ParameterRow", "transport-toggles", "TransportToggles"),
  "scroll-view": { label: "ScrollView", peer: "dialog", peerLabel: "Dialog" },
  ...pair("pan", "Pan", "value-scrub-field", "ValueScrubField"),
  ...pair("fader", "Fader", "knob", "Knob"),
  ...pair("loudness-meter", "LoudnessMeter", "leveler-readout", "LevelerReadout"),
  ...pair("level-meter", "LevelMeter", "gain-reduction-meter", "GainReductionMeter"),
  ...pair("top-app-bar", "TopAppBar", "scene-bar", "SceneBar"),
  ...pair("tabs", "Tabs", "navigation-rail", "NavigationRail"),
  ...pair("side-sheet", "SideSheet", "bottom-sheet", "BottomSheet"),
  ...pair("dialog", "Dialog", "command-palette", "CommandPalette"),
  ...pair("progress", "Progress", "loading-indicator", "LoadingIndicator"),
  ...pair("banner", "Banner", "snackbar", "Snackbar"),
  ...pair("empty-state", "EmptyState", "file-drop", "FileDrop"),
  ...pair("list", "List", "data-table", "DataTable"),
  ...pair("slider", "Slider", "stepper", "Stepper"),
  ...pair("select", "Select", "combobox", "Combobox"),
  "otp-input": { label: "OtpInput", peer: "text-field", peerLabel: "TextField" },
  ...pair("text-field", "TextField", "number-field", "NumberField"),
  ...pair("tooltip", "Tooltip", "kbd", "Kbd"),
  ...pair("badge", "Badge", "status-indicator", "StatusIndicator"),
  ...pair("switch", "Switch", "chip", "Chip"),
  ...pair("checkbox", "Checkbox", "radio-group", "RadioGroup"),
  ...pair("card", "Card", "divider", "Divider"),
  ...pair("split-button", "SplitButton", "menu", "Menu"),
  ...pair("button", "Button", "icon-button", "IconButton"),
  ...pair("ripple", "Ripple", "fab", "FAB"),
  ...pair("button-group", "ButtonGroup", "segmented-button", "SegmentedButton"),
};
