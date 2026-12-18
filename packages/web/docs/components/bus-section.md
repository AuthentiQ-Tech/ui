---
name: BusSection
import: import { BusSection } from "@authentiq-tech/web/audio"
summary: A labeled row of bus meters.
when: Show bus meters
category: audio
status: stable
m3: custom
replaces: bus section
related: LevelMeter, StripBank
---

# BusSection

## When to use / when not to use

- Use BusSection for the output buses under the mix.
- Use StripBank for the channel strips.
- Use LevelMeter for one meter on its own.

## Import

`import { BusSection } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Each bus shows its meter and its name. The section is a group named by `label`.

## Accessibility

The section is a group. Each meter keeps its own name, which is the bus name.

## Do / Don't

- Do name the section, such as Outputs.
- Don't put channel faders in the bus row. Those belong on ChannelStrip.

## Spec values used

Custom. The section is surface-container-low, padding 12, rounded medium. The title is title-small. Bus names are label-small.

## Design decisions

The meters are LevelMeter, so bus levels follow the same scale, zones, and canvas paint as the strips.

## Replaces in herald-mix-lab

The bus section under the console.
