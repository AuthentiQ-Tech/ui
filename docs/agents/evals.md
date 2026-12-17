# Doc evals

Read this when you check that an agent can finish a task without guessing. A lookup is one CLI command or one file open. The agents block is already in context and does not count. The cap is two lookups.

## Rules

- Record the expected outcome, the file or command that answers it, and the lookup count.
- If a task needs more than two lookups, change the index, the search corpus, or the doc, then re-count.
- Counts below are the target. Batch 21 fills the measured count after `authentiq-ui search` and `show` exist.

## Commands

- `pnpm exec authentiq-ui search <query>`
- `pnpm exec authentiq-ui show <Component>`

## Files

| Task | Expected outcome | Answers it | Lookups |
| --- | --- | --- | --- |
| Add a mute toggle to a channel strip. | Use `TransportToggles` kind `mute`, or `IconButton` with `MuteIcon` and `selected`. | `authentiq-ui search mute` | 1, measured in batch 21 |
| Show an empty state when there are no recordings. | Use `EmptyState` and `NoRecordingsIllustration`. | `authentiq-ui search recordings` | 1, measured in batch 21 |
| Wire a meter to a 30 Hz signal. | Pass a `Signal` to `LevelMeter`. Do not `setState` per frame. | `authentiq-ui show LevelMeter` | 1, measured in batch 21 |
| Find the icon for on-air. | `RadioIcon` from `@authentiq-tech/icons`. | `authentiq-ui search on-air` | 1, measured in batch 21 |
| Pick the button for a destructive confirm. | `Button` variant that uses the error roles. Do not use a filled primary button. | `authentiq-ui search destructive` | 1, measured in batch 21 |
| Add a labeled text field with an error. | `TextField` with `label` and `error`. | `authentiq-ui show TextField` | 1, measured in batch 21 |
| Open a side sheet for an inspector. | `SideSheet`, modal or standard. | `authentiq-ui show SideSheet` | 1, measured in batch 21 |
| Choose compact density for a console and touch size for a tablet. | `data-density="compact"` on the console. `size="touch"` on meters and faders. | [realtime.md](realtime.md) is the wrong file. Use `authentiq-ui search density` | 1, measured in batch 21 |
| Reset a fader to 0 dB. | Double-click, Alt+click, or Home/End through `defaultValue`. | `authentiq-ui show Fader` | 1, measured in batch 21 |
| Recolor an icon with the primary role. | `<MicIcon tone1="primary" />`. | `authentiq-ui search tone1` | 1, measured in batch 21 |
| Find which component replaces the lab draft slider. | `Slider` plus the live/commit contract. | `authentiq-ui search draft slider` | 1, measured in batch 21 |
| Look up the Tailwind utility for the warning role. | `bg-warning` and `text-warning`. | `authentiq-ui search warning` | 1, measured in batch 21 |
