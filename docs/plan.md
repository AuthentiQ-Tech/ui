# Plan

Read this when you need the inventory, the batch order, or a locked decision. Update the status column in the same batch that ships the row. Do not start a component whose icons are still `planned` if that component draws them itself.

## Inventory

Status values: `planned`, `beta`, `stable`. Button, IconButton, and Ripple already ship. Everything else is `planned` until its batch lands.

### Components

| Name | Package | Category | M3 source | Replaces in herald-mix-lab | Priority | Status |
| --- | --- | --- | --- | --- | --- | --- |
| Button | `@authentiq-tech/web` | actions | `ButtonTokens.kt` | `ui/button.tsx` and action buttons | P0 | stable |
| IconButton | `@authentiq-tech/web` | actions | `IconButtonTokens.kt` | icon-only buttons, `ui/toggle.tsx` | P0 | stable |
| Ripple | `@authentiq-tech/web` | actions | state layer press | none | P0 | stable |
| ButtonGroup | `@authentiq-tech/web` | actions | `ButtonGroupTokens.kt` | grouped transport actions | P1 | planned |
| SegmentedButton | `@authentiq-tech/web` | actions | button group, single and multi | `ui/toggle-group.tsx`, inspector scope, monitor taps | P0 | planned |
| Fab | `@authentiq-tech/web` | actions | `FabTokens.kt` | none yet | P2 | planned |
| SplitButton | `@authentiq-tech/web` | actions | expressive split button | none yet | P2 | planned |
| TextField | `@authentiq-tech/web` | inputs | filled and outlined text field tokens | `ui/input.tsx`, `ui/label.tsx`, `ui/field.tsx` | P0 | planned |
| NumberField | `@authentiq-tech/web` | inputs | custom, text field plus unit | numeric inspector fields | P0 | planned |
| Select | `@authentiq-tech/web` | inputs | exposed dropdown menu | `ui/select.tsx`, source and route selects | P0 | planned |
| Combobox | `@authentiq-tech/web` | inputs | search view | preset search | P1 | planned |
| Checkbox | `@authentiq-tech/web` | inputs | `CheckboxTokens.kt` | setup confirm and archive checks | P0 | planned |
| RadioGroup | `@authentiq-tech/web` | inputs | `RadioButtonTokens.kt` | `setup/done-step.tsx` | P0 | planned |
| Switch | `@authentiq-tech/web` | inputs | `SwitchTokens.kt` | `ui/switch.tsx` | P0 | planned |
| Slider | `@authentiq-tech/web` | inputs | `SliderTokens.kt` | `draft-slider.tsx`, `ui/slider.tsx` | P0 | planned |
| Chip | `@authentiq-tech/web` | selection | chip tokens | role chips | P0 | planned |
| Badge | `@authentiq-tech/web` | selection | badge tokens | `ui/badge.tsx` | P0 | planned |
| StatusIndicator | `@authentiq-tech/web` | selection | custom | connection and speech lamps | P0 | planned |
| Tooltip | `@authentiq-tech/web` | selection | plain and rich tooltip | icon hints | P1 | planned |
| Kbd | `@authentiq-tech/web` | selection | custom | shortcut hints | P1 | planned |
| Card | `@authentiq-tech/web` | containment | card tokens | `ui/card.tsx` | P0 | planned |
| Divider | `@authentiq-tech/web` | containment | divider tokens | `ui/separator.tsx` | P0 | planned |
| List | `@authentiq-tech/web` | containment | list tokens | marker, preset, and version lists | P0 | planned |
| DataTable | `@authentiq-tech/web` | containment | custom | `ui/table.tsx`, `channel-table.tsx`, evaluate tables | P0 | planned |
| EmptyState | `@authentiq-tech/web` | containment | custom | `ui/empty.tsx`, inspector empty, crash | P0 | planned |
| Banner | `@authentiq-tech/web` | communication | banner | `ui/alert.tsx`, license, shadow, autosave | P0 | planned |
| Snackbar | `@authentiq-tech/web` | communication | snackbar tokens | transient alerts | P1 | planned |
| Progress | `@authentiq-tech/web` | communication | progress indicator tokens | analysis percent | P1 | planned |
| LoadingIndicator | `@authentiq-tech/web` | communication | `LoadingIndicatorTokens.kt` | rendering waits | P1 | planned |
| Dialog | `@authentiq-tech/web` | overlays | dialog tokens | setup frame, evaluate, tune, calibrate, marker menu | P0 | planned |
| SideSheet | `@authentiq-tech/web` | overlays | navigation drawer / sheet | inspector, settings, guide, versions, license | P0 | planned |
| BottomSheet | `@authentiq-tech/web` | overlays | bottom sheet tokens | none yet | P1 | planned |
| Menu | `@authentiq-tech/web` | overlays | menu tokens | `marker-menu.tsx`, context menus | P0 | planned |
| CommandPalette | `@authentiq-tech/web` | overlays | search | `command-palette.tsx` | P0 | planned |
| Tabs | `@authentiq-tech/web` | navigation | tab tokens | inspector pages, guide sections | P0 | planned |
| TopAppBar | `@authentiq-tech/web` | navigation | top app bar tokens | `top-bar.tsx` frame | P0 | planned |
| NavigationRail | `@authentiq-tech/web` | navigation | navigation rail tokens | docs site nav | P2 | planned |
| Stepper | `@authentiq-tech/web` | navigation | custom | `step-frame.tsx`, `setup-wizard.tsx` | P0 | planned |
| FileDrop | `@authentiq-tech/web` | inputs | custom | calibrate drop target | P1 | planned |
| LevelMeter | `@authentiq-tech/web/audio` | audio | custom | `level-meter.tsx`, `strip-canvas.ts` | P0 | planned |
| GainReductionMeter | `@authentiq-tech/web/audio` | audio | custom | GR overlay in `strip-canvas.ts` | P0 | planned |
| LevelerReadout | `@authentiq-tech/web/audio` | audio | custom | `LevelerReadout` in `level-meter.tsx` | P0 | planned |
| LoudnessMeter | `@authentiq-tech/web/audio` | audio | custom | `bus-canvas.ts`, `bus-readout.tsx`, `tablet-levels.tsx` | P0 | planned |
| Fader | `@authentiq-tech/web/audio` | audio | custom | strip trim slider | P0 | planned |
| Knob | `@authentiq-tech/web/audio` | audio | custom | trim and gain knobs | P0 | planned |
| Pan | `@authentiq-tech/web/audio` | audio | custom | strip pan slider | P0 | planned |
| ValueScrubField | `@authentiq-tech/web/audio` | audio | custom | `param-row.tsx` number inputs | P0 | planned |
| ChannelStrip | `@authentiq-tech/web/audio` | audio | custom | `strip-column.tsx` | P0 | planned |
| StripBank | `@authentiq-tech/web/audio` | audio | custom | `strip-bank.tsx` | P0 | planned |
| TransportToggles | `@authentiq-tech/web/audio` | audio | custom | mute, solo, bypass, link buttons | P0 | planned |
| EqEditor | `@authentiq-tech/web/audio` | audio | custom | `eq-panel.tsx`, `eq-draw.ts` | P0 | planned |
| DynamicsEditor | `@authentiq-tech/web/audio` | audio | custom | `dynamics-panel.tsx`, `dynamics-draw.ts` | P0 | planned |
| SpectrumAnalyzer | `@authentiq-tech/web/audio` | audio | custom | spectrum overlay in `eq-draw.ts` | P0 | planned |
| ParameterRow | `@authentiq-tech/web/audio` | audio | custom | `param-row.tsx`, `stage-readout.tsx` | P0 | planned |
| BusSection | `@authentiq-tech/web/audio` | audio | custom | `bus-section.tsx`, `bus-canvas.ts` | P0 | planned |
| DecisionReadout | `@authentiq-tech/web/audio` | audio | custom | speech, duck, and ride text in `monitor-bar.tsx` | P0 | planned |
| Transport | `@authentiq-tech/web/audio` | audio | custom | `transport-card.tsx`, transport row in `top-bar.tsx` | P0 | planned |
| RecordControls | `@authentiq-tech/web/audio` | audio | custom | `record-bar.tsx` | P0 | planned |
| Markers | `@authentiq-tech/web/audio` | audio | custom | `marker-bar.tsx` | P0 | planned |
| SceneBar | `@authentiq-tech/web/audio` | audio | custom | `scene-bar.tsx` | P0 | planned |
| Timeline | `@authentiq-tech/web/audio` | audio | custom | `timeline-panel.tsx`, `draw-lanes.ts` | P0 | planned |
| MonitorControls | `@authentiq-tech/web/audio` | audio | custom | `monitor-bar.tsx`, `monitor-card.tsx`, calibrate pieces | P0 | planned |
| RoutingMatrix | `@authentiq-tech/web/audio` | audio | custom | `output-routes.tsx` | P0 | planned |

`mix-console.tsx` stays a product layout. It is replaced by composing TopAppBar, SceneBar, Banner, StripBank, SideSheet, Timeline, BusSection, MonitorBar pieces, CommandPalette, Dialog, and Stepper. It is not one library component.

Pure lab logic, not mapped: `format.ts`, `roles.ts`, `console-mark.ts`, `layout.ts`, `fields.ts`, stores, engine clients, schema, i18n.

Lab screens that are product composition, using the components above: `channel-page.tsx`, `mix-page.tsx`, `preset-library.tsx`, `settings-panel.tsx`, `archive-fields.tsx`, `alert-fields.tsx`, `locale-select.tsx`, `license-panel.tsx`, `church-presets.tsx`, `source-select.tsx`, `guide-panel.tsx`, each `setup/*` step, `tablet-page.tsx`, `evaluate-panel.tsx`, `tune-panel.tsx`, `version-panel.tsx`.

### Icons

Package `@authentiq-tech/icons`. Component name is PascalCase plus `Icon`. Filled means a `.filled.svg` ships. Animations name the kind.

UI chrome, batch 3:

| Name | Filled | Animations | Used by | Status |
| --- | --- | --- | --- | --- |
| chevron-down, chevron-up, chevron-left, chevron-right | no | none | Select, menus | shipped |
| check | yes | draw | Checkbox, menus | planned |
| indeterminate | no | none | Checkbox | planned |
| close, clear | no | none | Dialog, TextField | planned |
| menu, more, search | no | none | TopAppBar, CommandPalette | planned |
| add, remove, edit, delete | no | none | lists, FAB examples | planned |
| drag-handle, sort-up, sort-down | no | none | DataTable | planned |
| info, warning, error, success | no | pop | Banner, StatusIndicator | planned |
| help, external-link, copy | no | none | tooltips, docs | planned |
| settings, filter | yes | none | nav, chips | planned |
| visibility, visibility-off | visibility yes | morph | TextField | planned |
| lock | yes | none | license | planned |
| calendar, clock | no | none | schedule fields | planned |
| upload, download, refresh | no | none | file and reload actions | planned |
| undo, redo | no | none | history actions | planned |
| expand, collapse | no | morph | disclosures | planned |
| fullscreen, fullscreen-exit | no | morph | dialog | planned |
| keyboard | no | none | Kbd hints | planned |
| favorite | yes | none | selected nav | planned |
| spinner | no | loop | LoadingIndicator | planned |

Herald Mix, batch 8. Shared names are not repeated in the product list.

| Name | Filled | Animations | Used by | Status |
| --- | --- | --- | --- | --- |
| play | yes | morph `play-pause` | Transport | planned |
| pause | no | morph `play-pause` | Transport | planned |
| stop, seek-back, seek-forward, skip-start | no | none | Transport | planned |
| record | yes | loop | RecordControls | planned |
| loop | yes | none | Transport | planned |
| speaker | no | morph with mute | TransportToggles | planned |
| mute, solo, bypass | yes | mute morphs with speaker | TransportToggles | planned |
| link | yes | morph with unlink | TransportToggles | planned |
| unlink | no | morph with link | TransportToggles | planned |
| mic | yes | morph with mic-off | channel role | planned |
| mic-off | no | morph with mic | channel role | planned |
| speech, vocal, choir, drums, bass, guitar, keys, ambience, playback | no | none | ChannelStrip | planned |
| fader, knob, eq, compressor, expander, limiter, leveler, gate, ducking, automix | no | none | inspector | planned |
| meter | no | loop | meters | planned |
| loudness, spectrum, headphones, stream, broadcast, input, output, routing, bus, scene | no | none | monitor and buses | planned |
| waveform | no | loop | timeline | planned |
| radio | no | loop | on-air | planned |
| marker, marker-lead, marker-bad, marker-good, marker-worship, marker-sermon, marker-prayer, marker-announcements, marker-other, marker-note | no | none | Markers | planned |
| preset, calibrate, evaluate, compare, ab, tune, timeline, history, license | no | none | shell panels | planned |
| cloud-sync | no | loop | settings | planned |
| offline, device, network, disk, tablet, tray, autosave, bug, guide | no | none | shell | planned |

Upcoming products, batch 9. `prayer`, `sermon`, and `worship` are the marker icons. `settings` and `favorite` are the chrome icons.

| Name | Filled | Animations | Used by | Status |
| --- | --- | --- | --- | --- |
| church, pulpit, bible, offering, people, group, family | no | none | church products | planned |
| event, ticket, qr, attendance, announcement | no | none | events | planned |
| notification | yes | none | shell | planned |
| message, email, phone, location, video, camera | no | none | comms | planned |
| live | no | loop | broadcast | planned |
| schedule, report, chart, finance, receipt, document, folder, archive | no | none | records | planned |
| barcode, scan, translate | no | none | capture | planned |
| user, account, sign-in, sign-out, shield, role | no | none | account | planned |
| home, dashboard | yes | none | nav | planned |
| globe | no | none | locale | planned |

### Illustrations

Package `@authentiq-tech/icons/illustrations`. Every row has `enter`. Idle is marked. Batch 10. All `planned`.

Empty: `no-channels`, `no-recordings`, `no-presets`, `no-scenes`, `no-markers`, `no-search-results`, `nothing-to-evaluate`, `no-versions`.

System: `engine-disconnected` (idle), `device-not-found`, `license-expired`, `license-inactive`, `crash`, `update-available`, `permission-needed`.

Setup: `setup-name`, `setup-device`, `setup-link`, `setup-roles`, `setup-soundcheck`, `setup-target`, `setup-record` (idle), `setup-done`.

Inventory: `hero` (idle), `foundations`, `icons-header`, `illustrations-header`.

Generic: `welcome` (idle), `success-state`, `maintenance`, `not-found`, `no-access`.

### Do and don't drawings

Batch 2 draws `style-do` and `style-dont` for the style-guide page. They are teaching figures, not product icons. Status: shipped. `style-do` is `@authentiq-tech/icons` `StyleDoIcon`. `style-dont` is the invalid fixture the pipeline rejects.

## Dependencies

1. Knowledge in this file and `docs/agents/` before any component or SVG.
2. Platform (`Signal`, canvas helper, density, `/audio` export, docs app shell) before features.
3. Docs pipeline before new component docs.
4. Icon pipeline before any drawn icon.
5. UI chrome icons before checkbox, select, text field, menu, and loading.
6. Herald icons before audio components that draw those glyphs.
7. Illustrations before empty states and the stepper examples.
8. Slider and the value-control hook before faders and EQ handles.
9. LevelMeter before ChannelStrip before StripBank.
10. Dialog and Menu before SplitButton and CommandPalette.
11. TopAppBar, NavigationRail, and CommandPalette before the docs shell is replaced.

## Batches

Each batch ends with tests, docs, a minor changeset, a status update here, `pnpm check`, `pnpm test:e2e` once the site exists, and a push to `main`.

| Batch | Ships |
| --- | --- |
| 0 | This file, `docs/agents/*`, `docs/decisions/*` |
| 1 | Platform: AGENTS.md, skill, `/audio`, Signal, canvas theme, density, docs app, Playwright, Pages workflow |
| 1D | Docs pipeline, example files, `docs:lint`, JSON, llms.txt, pre-rendered pages, `search`, `show`, `mcp` |
| 2 | Icons package, animation engine, do/don't SVGs |
| 3 | UI chrome icons |
| 4 | Button selected, ButtonGroup, SegmentedButton, Fab |
| 5 | Checkbox, RadioGroup, Switch, Badge, StatusIndicator, Kbd |
| 6 | TextField, NumberField, Tooltip, Card, Divider |
| 7 | Slider, Select, Combobox, Chip |
| 8 | Herald icons |
| 9 | Product icons |
| 10 | Illustrations |
| 11 | List, DataTable, EmptyState, Banner, FileDrop |
| 12 | Snackbar, Progress, LoadingIndicator |
| 13 | Dialog, Menu, SideSheet, BottomSheet, CommandPalette, SplitButton |
| 14 | Tabs, TopAppBar, NavigationRail, Stepper, docs shell |
| 15 | Value controls, LevelMeter, GainReductionMeter, LevelerReadout, LoudnessMeter |
| 16 | Fader, Knob, Pan, ValueScrubField, TransportToggles, ParameterRow |
| 17 | ChannelStrip, StripBank, touch size, benchmark |
| 18 | SpectrumAnalyzer, EqEditor, DynamicsEditor |
| 19 | BusSection, DecisionReadout, Transport, RecordControls, Markers, SceneBar |
| 20 | Timeline, MonitorControls, RoutingMatrix |
| 21 | Showcase, inventory, evals, report |

## Decisions

Locked records live in [decisions/](decisions/). Do not re-open them. Supersede with a new file.

- Audio components ship from `@authentiq-tech/web/audio`. [0001](decisions/0001-audio-components-in-the-library.md)
- One web package, three entries. [0002](decisions/0002-one-web-package-subpaths.md)
- `Signal` plus `requestAnimationFrame`. No per-frame React state. [0003](decisions/0003-realtime-signal.md)
- `data-density="compact"` and `size="touch"`. [0004](decisions/0004-density.md)
- Meter zones use existing roles. [0005](decisions/0005-meter-color-roles.md)
- Pre-rendered Pages routes plus `404.html`. [0006](decisions/0006-pages-routing.md)
- `@authentiq-tech/icons` plus an illustrations subpath. [0007](decisions/0007-icons-package.md)
- SVG and motion tokens. No Lottie. [0008](decisions/0008-icon-animation.md)
- High contrast collapses tone-2. [0009](decisions/0009-high-contrast-tones.md)
- One 24 px icon grid. [0010](decisions/0010-single-icon-grid.md)
- Generated docs, 8 KB agents block, `when` ≤ 48, `summary` ≤ 160. [0011](decisions/0011-docs-pipeline.md)
- `search`, `show`, and stdio MCP. [0012](decisions/0012-cli-search-and-mcp.md)
- Live, commit, tapers, keyboard. [0013](decisions/0013-value-control-contract.md)
- No virtualizer until the benchmark misses. [0014](decisions/0014-no-virtualizer.md)
- Radix for behavior, `cmdk` for the palette. [0015](decisions/0015-behavior-dependencies.md)

Component docs use this heading order: When to use / when not to use, Import, Examples, Props, Variants and states, Accessibility, Data and real-time (only for live components), Do / Don't, Spec values used, Design decisions, Replaces in herald-mix-lab.

## Blockers

None yet.

## Report

Filled in batch 21.
