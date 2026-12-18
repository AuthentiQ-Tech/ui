---
name: Markers
import: import { Markers } from "@authentiq-tech/web/audio"
summary: Jump to timed markers or add a channel lead, section, flag or note.
when: Jump to a cue
category: audio
status: stable
m3: custom
replaces: marker bar
related: Timeline, RecordControls
---

# Markers

## When to use / when not to use

- Use Markers to jump to a named cue.
- Use Timeline to see cues on the lanes.
- Use SceneBar to change the service scene.

## Import

`import { Markers } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Set selectedId to the last accepted jump. Each button reserves a check and exposes aria-current immediately. The fill and ink use default effects. Hover, focus and press use the shared fast state layer and press ripple. Reduced motion keeps the final colors. Disabled or missing onSelect locks activation and removes the jump from Tab order while preserving existing focus. A lock replaces the check while unavailable. The current cue keeps its tint and uses a filled lock. Keep the last file selection during live input. The host supplies empty and error messages.

## Accessibility

Use Tab, then Enter or Space. Each button reads the label and optional formatted time. Its kind icon is decorative. Include the kind in the text when needed.

## Do / Don't

- Do give every marker a short label, such as Sermon start.
- Don't encode the kind only in color. The icon carries it.

## Spec values used

Custom audio control. No AndroidX component token file. Uses surface-container, secondary-container, large corners, label-large and a 3 px inset focus ring. Rows start at 56 px or 48 compact. The 24 px kind icon stays beside the name. Below 16 rem of content width the label-medium time moves underneath.

## Design decisions

The kind selects the icon. Full rows leave space for long notes and keep timestamps aligned. The host maps IDs back to frames. Keep a stable occurrence ID even when two markers share a timestamp and kind. A live lock cancels a press across a return to file input.

Supply `capture` to add markers. The disabled prop locks jumps. Set canMark independently for file input or a live recording. Lead also needs canLead from channel selection. Set both disabled and canMark=false for a fully locked surface. The host handles onMark(kind, note), assigns the frame and supplies the updated list. The generic marker kind is display-only.

Enter or Add note submits a trimmed nonempty note once and returns focus to the field. Supply noteRef for the product shortcut. Put a concise confirmation in feedback between the controls and the field. Keep the field and result visible together when a note is added. Put the source identity on the component key when switching takes so an unsent note cannot leak across them.

Herald Mix Lab uses L for the selected lead channel, B and G for bad and good passages, and N to focus the note field. Enter commits a nonempty note. Keys 1 through 5 mark Worship, Sermon, Prayer, Announcements and Other in order. These shortcuts belong to the product. The host owns these shortcuts and suspends them while text is being entered.

## Replaces in herald-mix-lab

The marker bar capture and jump controls. The menu owns closing after a file jump.
