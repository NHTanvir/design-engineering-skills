---
name: design-eng-router
description: Picks the one or two rule skills that fit a front-end task, so that you don't load all of them. Use when you start to build, fix or review a user interface in HTML and CSS and no more specific skill is loaded yet.
---

# Which skill for which task

Load one skill, two at most. Each one is a page of rules with a source for each rule.

| The task is about | Load |
| --- | --- |
| transitions, keyframes, easing, things that fly or fade in | `motion` |
| hover, focus, pressed, disabled, loading, tooltips, messages | `interaction-states` |
| flexbox, grid, gaps, overflow, sticky, `z-index` | `layout-spacing` |
| font sizes, line length, web fonts, numbers in tables | `typography` |
| colour tokens, dark mode, contrast, native control colours | `theme-colors` |
| inputs, labels, autofill, mobile keyboards, validation | `form-fields` |
| phones, tap targets, notches, browser bars, narrow widths | `touch-responsive` |
| jumping pages, slow images, long lists, slow clicks | `ui-performance` |
| judging an interface that already exists | `review-ui` |

## How to use the rules

1. Follow what the project does already. A rule here doesn't replace its design system.
2. If you break a rule on purpose, say so and why, with the rule id.
3. Each rule has a `verified` month. If a rule about browser support is more than a year old, open its source before you rely on it.
4. Finish with the "Done when" list of the skill. Say which points you could not check.
