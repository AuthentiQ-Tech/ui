# Plan

Read this when you need the inventory, the batch order, or a locked decision. Update the status column in the same batch that ships the row. Do not start a component whose icons are still `planned` if that component draws them itself.

## Inventory

Status values: `planned`, `beta`, `stable`. Shipping status is independent of the [soft paper review sequence](agents/soft-paper.md). Check the [rolling handover](agents/soft-paper-handover.md) for approval and the next pair.

### Components

| Name | Package | Category | M3 source | Replaces in herald-mix-lab | Priority | Status |
| --- | --- | --- | --- | --- | --- | --- |
| Button | `@authentiq-tech/web` | actions | `ButtonTokens.kt` | `ui/button.tsx` and action buttons | P0 | stable |
| IconButton | `@authentiq-tech/web` | actions | `IconButtonTokens.kt` | icon-only buttons, `ui/toggle.tsx` | P0 | stable |
| Ripple | `@authentiq-tech/web` | actions | state layer press | none | P0 | stable |
| ButtonGroup | `@authentiq-tech/web` | actions | `ButtonGroupTokens.kt` | grouped transport actions | P1 | stable |
| SegmentedButton | `@authentiq-tech/web` | actions | button group, single and multi | `ui/toggle-group.tsx`, inspector scope, monitor taps | P0 | stable |
| Fab | `@authentiq-tech/web` | actions | `FabTokens.kt` | none yet | P2 | stable |
| SplitButton | `@authentiq-tech/web` | actions | expressive split button | none yet | P2 | stable |
| TextField | `@authentiq-tech/web` | inputs | filled and outlined text field tokens | `ui/input.tsx`, `ui/label.tsx`, `ui/field.tsx` | P0 | stable |
| NumberField | `@authentiq-tech/web` | inputs | custom, text field plus unit | numeric inspector fields | P0 | stable |
| Select | `@authentiq-tech/web` | inputs | exposed dropdown menu | `ui/select.tsx`, source and route selects | P0 | stable |
| Combobox | `@authentiq-tech/web` | inputs | searchable listbox | proposed channel role search | P1 | stable |
| Checkbox | `@authentiq-tech/web` | inputs | `CheckboxTokens.kt` | setup confirm and archive checks | P0 | stable |
| RadioGroup | `@authentiq-tech/web` | inputs | `RadioButtonTokens.kt` | `setup/done-step.tsx` | P0 | stable |
| Switch | `@authentiq-tech/web` | inputs | `SwitchTokens.kt` | `ui/switch.tsx` | P0 | stable |
| Slider | `@authentiq-tech/web` | inputs | `SliderTokens.kt` | `draft-slider.tsx`, `ui/slider.tsx` | P0 | stable |
| Chip | `@authentiq-tech/web` | selection | chip tokens | role filter example only | P0 | stable |
| Badge | `@authentiq-tech/web` | selection | BadgeTokens.kt + custom text | top bar and recorder readouts | P0 | stable |
| StatusIndicator | `@authentiq-tech/web` | selection | custom | connection and speech lamps | P0 | stable |
| Tooltip | `@authentiq-tech/web` | selection | plain and rich tooltip | icon hints | P1 | stable |
| Kbd | `@authentiq-tech/web` | selection | custom | shortcut hints | P1 | stable |
| Card | `@authentiq-tech/web` | containment | card tokens | `ui/card.tsx` | P0 | stable |
| Divider | `@authentiq-tech/web` | containment | divider tokens | `ui/separator.tsx` | P0 | stable |
| List | `@authentiq-tech/web` | containment | list tokens | marker, preset, and version lists | P0 | stable |
| DataTable | `@authentiq-tech/web` | containment | custom | `ui/table.tsx`, `channel-table.tsx`, evaluate tables | P0 | stable |
| EmptyState | `@authentiq-tech/web` | containment | custom | `ui/empty.tsx`, inspector empty, crash | P0 | stable |
| Banner | `@authentiq-tech/web` | communication | banner | `ui/alert.tsx`, license, shadow, autosave | P0 | stable |
| Snackbar | `@authentiq-tech/web` | communication | snackbar tokens | transient alerts | P1 | stable |
| Progress | `@authentiq-tech/web` | communication | progress indicator tokens | analysis percent | P1 | stable |
| LoadingIndicator | `@authentiq-tech/web` | communication | `LoadingIndicatorTokens.kt` | rendering waits | P1 | stable |
| ScrollView | `@authentiq-tech/web` | layout | custom | bounded overflow | P0 | stable |
| Dialog | `@authentiq-tech/web` | overlays | dialog tokens | setup frame, evaluate, tune, calibrate, marker menu | P0 | stable |
| SideSheet | `@authentiq-tech/web` | overlays | navigation drawer / sheet | inspector, settings, guide, versions, license | P0 | stable |
| BottomSheet | `@authentiq-tech/web` | overlays | bottom sheet tokens | none yet | P1 | stable |
| Menu | `@authentiq-tech/web` | overlays | menu tokens | category commands only, marker dialog stays separate | P0 | stable |
| CommandPalette | `@authentiq-tech/web` | overlays | search | `command-palette.tsx` | P0 | stable |
| Tabs | `@authentiq-tech/web` | navigation | tab tokens | inspector pages, guide sections | P0 | stable |
| TopAppBar | `@authentiq-tech/web` | navigation | top app bar tokens | `top-bar.tsx` frame | P0 | stable |
| NavigationRail | `@authentiq-tech/web` | navigation | navigation rail tokens | docs site nav | P2 | stable |
| Stepper | `@authentiq-tech/web` | navigation | custom | `step-frame.tsx`, `setup-wizard.tsx` | P0 | stable |
| FileDrop | `@authentiq-tech/web` | inputs | custom | calibrate drop target | P1 | stable |
| LevelMeter | `@authentiq-tech/web/audio` | audio | custom | `level-meter.tsx`, `strip-canvas.ts` | P0 | stable |
| GainReductionMeter | `@authentiq-tech/web/audio` | audio | custom | GR overlay in `strip-canvas.ts` | P0 | stable |
| LevelerReadout | `@authentiq-tech/web/audio` | audio | custom | `LevelerReadout` in `level-meter.tsx` | P0 | stable |
| LoudnessMeter | `@authentiq-tech/web/audio` | audio | custom | `bus-canvas.ts`, `bus-readout.tsx`, `tablet-levels.tsx` | P0 | stable |
| Fader | `@authentiq-tech/web/audio` | audio | custom | strip trim slider | P0 | stable |
| Knob | `@authentiq-tech/web/audio` | audio | custom | trim and gain knobs | P0 | stable |
| Pan | `@authentiq-tech/web/audio` | audio | custom | strip pan slider | P0 | stable |
| ValueScrubField | `@authentiq-tech/web/audio` | audio | custom | `param-row.tsx` compressor slider | P0 | stable |
| ChannelStrip | `@authentiq-tech/web/audio` | audio | custom | `strip-column.tsx` | P0 | stable |
| StripBank | `@authentiq-tech/web/audio` | audio | custom | `strip-bank.tsx` | P0 | stable |
| TransportToggles | `@authentiq-tech/web/audio` | audio | custom | mute, solo, bypass, link buttons | P0 | stable |
| EqEditor | `@authentiq-tech/web/audio` | audio | custom | `eq-panel.tsx`, `eq-draw.ts` | P0 | stable |
| DynamicsEditor | `@authentiq-tech/web/audio` | audio | custom | `dynamics-panel.tsx`, `dynamics-draw.ts` | P0 | stable |
| SpectrumAnalyzer | `@authentiq-tech/web/audio` | audio | custom | spectrum overlay in `eq-draw.ts` | P0 | stable |
| ParameterRow | `@authentiq-tech/web/audio` | audio | custom | `param-row.tsx`, `stage-readout.tsx` | P0 | stable |
| BusSection | `@authentiq-tech/web/audio` | audio | custom | `bus-section.tsx`, `bus-canvas.ts` | P0 | stable |
| DecisionReadout | `@authentiq-tech/web/audio` | audio | custom | speech, duck, and ride text in `monitor-bar.tsx` | P0 | stable |
| Transport | `@authentiq-tech/web/audio` | audio | custom | `transport-card.tsx`, transport row in `top-bar.tsx` | P0 | stable |
| RecordControls | `@authentiq-tech/web/audio` | audio | custom | `record-bar.tsx` | P0 | stable |
| Markers | `@authentiq-tech/web/audio` | audio | custom | `marker-bar.tsx` | P0 | stable |
| SceneBar | `@authentiq-tech/web/audio` | audio | custom | `scene-bar.tsx` | P0 | stable |
| Timeline | `@authentiq-tech/web/audio` | audio | custom | `timeline-panel.tsx`, `draw-lanes.ts` | P0 | stable |
| MonitorControls | `@authentiq-tech/web/audio` | audio | custom | `monitor-bar.tsx`, `monitor-card.tsx`, calibrate pieces | P0 | stable |
| RoutingMatrix | `@authentiq-tech/web/audio` | audio | custom | `output-routes.tsx` | P0 | stable |

`mix-console.tsx` stays a product layout. It is replaced by composing TopAppBar, SceneBar, Banner, StripBank, SideSheet, Timeline, BusSection, MonitorBar pieces, CommandPalette, Dialog, and Stepper. It is not one library component.

Pure lab logic, not mapped: `format.ts`, `roles.ts`, `console-mark.ts`, `layout.ts`, `fields.ts`, stores, engine clients, schema, i18n.

Lab screens that are product composition, using the components above: `channel-page.tsx`, `mix-page.tsx`, `preset-library.tsx`, `settings-panel.tsx`, `archive-fields.tsx`, `alert-fields.tsx`, `locale-select.tsx`, `license-panel.tsx`, `church-presets.tsx`, `source-select.tsx`, `guide-panel.tsx`, each `setup/*` step, `tablet-page.tsx`, `evaluate-panel.tsx`, `tune-panel.tsx`, `version-panel.tsx`.

### Icons

Review 8 is approved and covers the last 26 catalog icons. Mix Lab draws the selected channel’s frequency spectrum in the EQ inspector and sends the service report to the address in alert settings. Gate and Knob remain shared audio controls. Event and Announcement are independent of the pointed timeline markers. All 189 base icons now use 1.5-unit strokes. The 18 selected variants keep their fills.

Review 7 is approved and covers Mix Lab commands, settings, connection states, navigation, account access, editing and feedback. Check the command palette in `mix-console.tsx`, the settings panel and top bar for matching actions. The QR icon opens pairing instructions. Display the generated code separately for scanning.

Review 5 is approved and covers the nine Mix Lab marker kinds and the generic marker, timeline and waveform, six recording controls, scene storage and recall, crossfade, preset transfers and version management. Marker IDs and shortcuts follow `record/marker-bar.tsx` and `lib/use-marker-keys.ts`.

Review 4 is approved and covers every ID in the channel role selector, the Music group, both audio source kinds, Mic, Mic Off, Input and Output. The manifest records `channelRole` and `sourceKind` from `channels/roles.ts` and `source/source-select.tsx`. Playback is a role within the mix. A recording folder is a source for the entire session.

Review 3 is approved and covers 21 line icons for Herald Mix Lab. The strip controls in `strips/strip-column.tsx` inform Fader, Pan, Speaker, Mute, Solo, Bypass and Meter. The inspector fields and dynamics plots inform EQ, Compressor, Expander, Limiter, Leveler, Ducking and Automix. The monitor and bus panels inform Headphones, Loudness, Stream, Radio, Bus, Routing and Calibrate. These are symbols for existing controls and readouts. They leave the product’s plots and text labels in place.

The refresh uses single-color line icons and same-hue tinted illustrations. Review 1 covers Home, Back, Play, Pause and Setup Device. Filled variants follow their base drawing. Review 1 is approved. Review 2 is approved and covers Check, Chevron Down, Chevron Up, Loop, Record, Stop, Link, Unlink, Setup Link and Setup Record. Mix Lab uses text controls for Loop and Record/Stop. Its setup wizard confirms stereo pairs and records a test take. Review each group before drawing the next.

Herald Mix Lab currently uses Lucide Play and Pause in `shell/top-bar.tsx` and `transport/transport-card.tsx`. Back corresponds to the wizard’s previous step. Setup Device corresponds to the 48 kHz input choice in `setup/device-step.tsx`. These two are proposed artwork for existing actions. Home demonstrates root navigation across products. The remaining Lucide imports in `ui/select.tsx` are Check for the selected option, ChevronDown for opening or scrolling down and ChevronUp for scrolling up.


Package `@authentiq-tech/icons`. Component name is PascalCase plus `Icon`. Filled means a `.filled.svg` ships. Animations name the kind.

UI chrome, batch 3:

| Name | Filled | Animations | Used by | Status |
| --- | --- | --- | --- | --- |
| chevron-down, chevron-up | no | morph | Select, menus | shipped |
| chevron-left, chevron-right | no | morph | Select, menus | shipped |
| check | yes | draw | Checkbox, menus | shipped |
| indeterminate | no | none | Checkbox | shipped |
| close, clear | no | close morphs with menu | Dialog, TextField | shipped |
| menu, more, search | no | menu morphs with close | TopAppBar, CommandPalette | shipped |
| add, remove, edit, delete | no | none | lists, FAB examples | shipped |
| drag-handle, sort-up, sort-down | no | none | DataTable | shipped |
| info, warning, error, success | no | pop | Banner, StatusIndicator | shipped |
| help, external-link, copy | no | none | tooltips, docs | shipped |
| settings, filter | yes | none | nav, chips | shipped |
| visibility, visibility-off | visibility yes | morph | TextField | shipped |
| lock | yes | none | license | shipped |
| calendar, clock | no | none | schedule fields | shipped |
| upload, download, refresh | no | none | file and reload actions | shipped |
| undo, redo | no | none | history actions | shipped |
| expand, collapse | no | morph | disclosures | shipped |
| fullscreen, fullscreen-exit | no | morph | dialog | shipped |
| keyboard | no | none | Kbd hints | shipped |
| favorite | yes | none | selected nav | shipped |
| spinner | no | loop | LoadingIndicator | shipped |

Herald Mix, batch 8. Shared names are not repeated in the product list.

| Name | Filled | Animations | Used by | Status |
| --- | --- | --- | --- | --- |
| play | yes | morph `play-pause` | Transport | shipped |
| pause | no | morph `play-pause` | Transport | shipped |
| stop | no | morph with record | Transport, RecordControls | shipped |
| seek-back, seek-forward, skip-start | no | none | Transport | shipped |
| record | yes | morph with stop | RecordControls | shipped |
| loop | yes | none | Transport | shipped |
| speaker | yes | morph with mute | TransportToggles | shipped |
| mute, solo, bypass | yes | mute morphs with speaker | TransportToggles | shipped |
| link | yes | morph with unlink | TransportToggles | shipped |
| unlink | no | morph with link | TransportToggles | shipped |
| mic | yes | morph with mic-off | channel role | shipped |
| mic-off | no | morph with mic | channel role | shipped |
| speech-lead, kick, overheads, ignore | no | none | channel role selector | beta |
| music, recording-folder | no | none | monitor group, file source | beta |
| input, output | no | morph | audio signal direction | beta |
| speech, vocal, choir, drums, bass, guitar, keys, ambience, playback | no | none | ChannelStrip | shipped |
| pan | no | none | stereo position | beta |
| compressor, expander | no | paired transfer curves | dynamics inspector | beta |
| fader, knob, eq, limiter, leveler, gate, ducking, automix | no | none | inspector | shipped |
| meter | no | loop | meters | shipped |
| loudness, spectrum, headphones, stream, broadcast, routing, bus, scene | no | none | monitor and buses | shipped |
| waveform | no | loop | timeline | shipped |
| recording-label, arm-channel, open-take, dropout, stems | no | none | RecordBar | beta |
| scene-base, crossfade | no | none | SceneBar | beta |
| scene-store, scene-recall | no | paired | SceneBar | beta |
| preset-import, preset-export | no | paired | PresetLibrary | beta |
| preset-load, restore | no | none | PresetLibrary, VersionPanel | beta |
| radio | no | loop | on-air | shipped |
| marker, marker-lead, marker-bad, marker-good, marker-worship, marker-sermon, marker-prayer, marker-announcements, marker-other, marker-note | no | none | Markers | shipped |
| preset, calibrate, evaluate, compare, ab, tune, timeline, history, license | no | none | shell panels | shipped |
| inspector, save, connected, shadow-mode | no | none | shell | beta |
| failover, launch-at-login, access-token | no | none | settings | beta |
| cloud-sync | no | loop | settings | shipped |
| offline, device, network, disk, tablet, tray, autosave, bug, guide | no | none | shell | shipped |

Upcoming products, batch 9. `prayer`, `sermon`, and `worship` are the marker icons. `settings` and `favorite` are the chrome icons.

| Name | Filled | Animations | Used by | Status |
| --- | --- | --- | --- | --- |
| church, pulpit, bible, offering, people, group, family | no | none | church products | shipped |
| event, ticket, qr, attendance, announcement | no | none | events | shipped |
| notification | yes | none | shell | shipped |
| message, email, phone, location, video, camera | no | none | comms | shipped |
| live | no | loop | broadcast | shipped |
| schedule, report, chart, finance, receipt, document, folder, archive | no | none | records | shipped |
| barcode, scan, translate | no | none | capture | shipped |
| user, account, sign-in, sign-out, shield, role | no | none | account | shipped |
| home | yes | morph with back | nav | shipped |
| back | no | morph with home | previous view | beta |
| dashboard | yes | none | nav | shipped |
| globe | no | none | locale | shipped |

### Illustrations

Review 9 is approved and covers Hero, Foundations, Icons Header and Illustrations Header. The visual review is complete. All 239 assets are approved, including 189 line icons, 18 selected variants and 32 illustrations. More and Drag Handle use larger dots at small sizes. No Channels and Update Available use cutouts so the indicators survive high contrast.

Review 6 is approved with the corrected 45° No Search Results handle and covers the remaining five setup steps, eight empty states, seven system states and five shared scenes. The setup sequence follows the Mix Lab wizard, ending in service preset selection. Device, Link and Record keep their approved drawings. Each entry has a searchable meaning and an illustration group. The inventory illustrations are separate.

Package `@authentiq-tech/icons/illustrations`. Every row has `enter`. Idle is marked. Batch 10. All `shipped`.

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

Read this when you need the measured result of the library. Written after batch 21. `pnpm check` and `pnpm test:e2e` both exited 0.

### Counts

64 documented components including Ripple.

| Category | Count |
| --- | --- |
| actions | 7 |
| audio | 24 |
| communication | 4 |
| containment | 5 |
| inputs | 9 |
| layout | 1 |
| navigation | 4 |
| overlays | 5 |
| selection | 5 |

Icon manifest: 181 icon rows (180 components plus the teaching don't file), 18 filled forms, 27 animated icons, 32 illustrations (all 32 animated). The manifest has 213 entries.

### Tests

| Suite | Result |
| --- | --- |
| `@authentiq-tech/eslint-plugin` | 31 passed |
| `@authentiq-tech/tokens` | 7 passed |
| `@authentiq-tech/ui` | 15 passed |
| `@authentiq-tech/icons` | 4 passed |
| `@authentiq-tech/web` | 109 passed (69 files) |
| Playwright | 122 passed, Chromium and WebKit, after the inventory page was added |

48-strip median frame time, from `e2e/benchmark.spec.ts`: Chromium 0.3 ms, WebKit 1 ms. Both are under the 33 ms budget. The strip bank reports a frame even when a paint throws, and it keeps scheduling the next frame until unmount.

The agents block has an 8192-byte limit. Check the generated size during build. Component filenames resolve under the docs root’s `components/` directory.

Evals: all 12 tasks in [agents/evals.md](agents/evals.md) resolved in one lookup. `on-air` matches `RadioIcon` through its tag. `tone1` matches the theming doc, which shows `<MicIcon tone1="primary" />`. `draft slider` matches Slider. `recordings` returns `NoRecordingsIllustration` and EmptyState.

### Built files

Package dist: `packages/web/dist/components.json`, `llms.txt`, `llms-full.txt`, and `docs/components/*.md`; `packages/tokens/dist/tokens.json`; `packages/icons/dist/manifest.json`.

The docs build copies `llms.txt`, `llms-full.txt`, `components.json`, and `tokens.json` to the site root (`/ui/llms.txt` and the same names for the other three). Each pre-rendered page has a sibling `index.md`. `docs/INVENTORY.md` is generated by the web docs build. The site serves it at `/ui/INVENTORY.md` and `/ui/inventory/`.

### What is partial

- The `m3-create-icon` skill was not created. Icon and illustration rules live in [agents/icons.md](agents/icons.md) and [agents/illustrations.md](agents/illustrations.md). The component skill is `packages/web/skills/m3-create-component`.
- BusSection is a labeled row of level meters. It does not draw a sparkline.
- The icon and illustration pages are static grids with animation off, so the snapshots stay still. They do not offer size 16–48, tone pickers, a filled toggle, an animation preview, or click-to-copy. Playwright snapshotted both grids in light, dark, and high contrast, in Chromium and WebKit.
- There is no React Native icon generator. The SVGs stay free of HTML-only features so a later generator can read them.
- Playwright does not open every component route. The unit tests cover those components. The browser check of the showcase confirmed scene select, play becoming pause, and record becoming stop recording.

### Tokens and architecture

No new tokens in batch 21. The locked shape is unchanged: one web package with `.`, `./audio`, and `./server`; `Signal` and one animation frame for meters; `@authentiq-tech/icons` with an illustrations subpath. The radio icon now carries the `on-air` tag.

### Owner steps

Do not publish by hand.

- In the GitHub repo settings, set Pages to deploy from GitHub Actions.
- Add a trusted npm publisher for `@authentiq-tech/icons`. The other packages already need the same kind of publisher before `changeset publish` can release them.
