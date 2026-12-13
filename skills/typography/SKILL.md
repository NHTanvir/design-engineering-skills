---
name: typography
description: Implementation rules for font sizes, line length, line height, web fonts and numbers in tables. Use when you set up a type scale, load a web font or fix text that is hard to read or jumps while loading.
---

# Typography

Pick few sizes and use them everywhere. Read a real paragraph at the final width before you decide.

## Rules

- [typography.relative-size] Set font sizes in `rem` or `em`, not `px`, so that text follows the font size that the user chose in the browser. Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-size verified: 2026-12
- [typography.unitless-line-height] Give `line-height` a number without a unit, so that each element multiplies its own font size. Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/line-height verified: 2026-12
- [typography.paragraph-line-height] Use a line height of at least 1.5 for body text. Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/line-height verified: 2026-12
- [typography.line-length] Keep lines of running text at 80 characters or less, for example with `max-width: 65ch`. Source: https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html verified: 2026-12
- [typography.clamp-range] In `clamp()` for font sizes, make the maximum a relative length of at least twice the minimum, so that zooming still enlarges the text. Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/clamp verified: 2026-12
- [typography.fallback-metrics] Match the fallback font to the web font with `size-adjust` in its `@font-face`, so that the text doesn't move when the web font arrives. Source: https://web.dev/articles/css-size-adjust verified: 2026-12
- [typography.tabular-numbers] Use `font-variant-numeric: tabular-nums` for numbers in columns, timers and counters, so that all digits have the same width. Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-numeric verified: 2026-12
- [typography.balance-headings] Use `text-wrap: balance` for headings and other short texts only: browsers stop balancing after a small number of lines. Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-wrap verified: 2026-12

## A start

```css
body { font-size: 1rem; line-height: 1.6; }
p, li { max-width: 65ch; }
h1, h2, h3 { line-height: 1.2; text-wrap: balance; }
td.number { font-variant-numeric: tabular-nums; text-align: end; }
```

## Done when

- Text grows when you raise the default font size in the browser settings.
- A slow connection shows readable text first, and nothing jumps when the font arrives.
- Headings look right with 2 words and with 12.
