# Soft paper handover

Read this when starting or closing a sweep session. Follow [AGENTS.md](../../AGENTS.md) and the [review guide and sequence](soft-paper.md).

**Ready for pair 12 · Slider and Stepper only**

- Borderless paper and pairs 1–11 through Select and Combobox are approved. Keep Ripple at quarter speed.
- Review [Slider](../../packages/web/src/components/slider.tsx) against [value controls](value-controls.md) and [Herald Mix Lab](herald-mix-lab-mapping.md). Preserve scalar and range values, marks, orientation, taper and live, commit and cancel behavior.
- [Stepper](../../packages/web/src/components/stepper.tsx) shows setup progress with `aria-current="step"`. Preserve its navigation semantics.
- Replace the existing pages in [App.tsx](../../apps/docs/src/App.tsx) using [PickerStudy](../../apps/docs/src/PickerStudy.tsx) as a reference. Show all variants, sizes, applicable states and replayable transitions.
- Verify direct loads at `/ui/components/slider/` and `/ui/components/stepper/`. Start a fresh preview if needed.
- Pair 11 passed `pnpm check` and `pnpm test:e2e` (390 browser tests). No known blockers.

Commit the work locally in focused commits. Rewrite this same file with current results and status, retain this instruction and commit the handover separately. Show both live docs links and stop for approval. Pair 13 (List including ListItem and DataTable) waits for that approval.
