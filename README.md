# design-engineering-skills — compact, sourced UI design engineering skills for AI coding agents

[![CI](https://github.com/NHTanvir/design-engineering-skills/actions/workflows/ci.yml/badge.svg)](https://github.com/NHTanvir/design-engineering-skills/actions/workflows/ci.yml)
[![Node 22 | 24](https://img.shields.io/badge/node-22%20%7C%2024-3c873a)](package.json)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

Ten small skills with 67 implementation rules for HTML and CSS, made for coding agents and the people who review their work. Each rule is one sentence with an id, a link to the page that supports it, and the month in which that page was read.

## Install

```bash
npx skills add NHTanvir/design-engineering-skills
```

In Claude Code you can also add it as a plugin:

```
/plugin marketplace add NHTanvir/design-engineering-skills
/plugin install design-engineering@design-engineering-skills
```

Or copy the folders you want from `skills/` into `.claude/skills/`. The skills are Markdown only: no scripts, no dependencies.

## Use

Ask your agent for the work as usual, or name a skill: "Use motion and fix the dialog animation". `design-eng-router` picks the right skill if you don't. A rule looks like this:

```
- [motion.transform-traps-fixed] Keep `position: fixed` elements out of any ancestor with a `transform`, because that ancestor becomes their containing block. Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transform verified: 2026-12
```

Ask "Review src/signup with review-ui" to get findings from P0 to P3, each with the rule id and its source.

| Skill | Rules | For |
| --- | --- | --- |
| [`motion`](skills/motion/SKILL.md) | 8 | easing, duration, reduced motion, fill mode |
| [`interaction-states`](skills/interaction-states/SKILL.md) | 8 | focus, hover, disabled, expanded, loading, messages |
| [`layout-spacing`](skills/layout-spacing/SKILL.md) | 8 | flexbox, grid, sticky, stacking, overflow |
| [`typography`](skills/typography/SKILL.md) | 8 | sizes, line length, web fonts, numbers |
| [`theme-colors`](skills/theme-colors/SKILL.md) | 7 | contrast, dark mode, forced colours |
| [`form-fields`](skills/form-fields/SKILL.md) | 10 | labels, autofill, mobile keyboards, validation |
| [`touch-responsive`](skills/touch-responsive/SKILL.md) | 9 | tap targets, hover, notches, browser bars |
| [`ui-performance`](skills/ui-performance/SKILL.md) | 9 | layout shift, hero image, lazy loading, slow clicks |
| [`review-ui`](skills/review-ui/SKILL.md) | | steps, severity and report format for a review |
| [`design-eng-router`](skills/design-eng-router/SKILL.md) | | which skill fits which task |

The largest skill is 3.2 KB, so loading one costs little context.

### Demos

Open these files in a browser to see a rule at work:

- [motion.fill-mode-traps-fixed](fixtures/motion.fill-mode-traps-fixed.html)
- [layout-spacing.flex-min-width](fixtures/layout-spacing.flex-min-width.html)
- [layout-spacing.sticky-overflow](fixtures/layout-spacing.sticky-overflow.html)
- [ui-performance.media-dimensions](fixtures/ui-performance.media-dimensions.html)

### Validator

`scripts/validate.mjs` checks the pack in CI. It needs only Node 22.18 or newer:

```console
$ node scripts/validate.mjs --links
66 sources asked, 0 with a problem
8 skills with 67 rules: 0 error(s), 0 warning(s)
```

| Check | Limit |
| --- | --- |
| Frontmatter | name is the folder name, the description says "Use when" |
| Size of a `SKILL.md` | 200 lines, 8192 bytes |
| Rule | one line with id, text up to 260 characters, https source, month |
| Ids | unique, start with the skill name, and every mentioned id exists |
| Links | exist and stay inside the skill folder |
| Files in `skills/` | Markdown only, no symbolic links |
| Plugin manifests | valid, same version as `package.json`, source folder exists |
| Month older than 12 months | a warning, not an error |

Exit codes: 0 no errors, 1 errors, 2 wrong use. `--links` also asks every source over the network, so CI doesn't use it. A link that answers 200 can still have changed its content: the month tells you when a rule was last compared with its source.

## When to use something else

Use [emilkowalski/skills](https://github.com/emilkowalski/skills) if you want one designer's animation taste, recipes for Expo and React Native, or a Swift skill. This pack has less to say about taste: it covers layout, states, forms and colour as well as motion, and only with rules that a source supports.

## Questions

**Why does `position: fixed` break inside an animated parent?** An ancestor with a `transform` becomes the containing block for fixed elements. With `animation-fill-mode: forwards` or `both` this stays after the animation has ended, even if the last frame is `none`. Use `backwards`, or move the fixed element out. The [demo](fixtures/motion.fill-mode-traps-fixed.html) shows both.

**Why does my iPhone zoom in when I tap an input?** Safari on iOS does this if the font size of the input is below 16 px. Make the text larger. Don't switch off zoom in the viewport tag.

**How do I make animations respect `prefers-reduced-motion`?** Put movement inside `@media (prefers-reduced-motion: no-preference)`, so that the still version is the default. The `motion` skill has an example.

## Limits

- The rules are for HTML and CSS in browsers. There is nothing about React Native, Swift or single component libraries.
- The validator checks the form of a rule. Whether a source supports it was compared against the text of the page in December 2026, and needs a person to repeat it.
- The demos were measured in Chrome on Linux. The iOS rules come from their sources and were not tried on a phone.
- It was not measured how much the skills improve the output of an agent. CI runs on Linux only.

## Contributing

```bash
npm run check
node scripts/validate.mjs --links
```

A new rule needs a source that says what the rule says. Open it, read it, and write the current month. Ids are never reused.

## License

[MIT](LICENSE)
