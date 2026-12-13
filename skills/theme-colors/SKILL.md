---
name: theme-colors
description: Implementation rules for colour tokens, light and dark themes, forced colours and contrast in CSS. Use when you define a palette, add a dark mode or style native controls.
---

# Theme colours

Name colours by their job, like `--surface`, `--text` and `--border`. Components use these names only, so a theme changes values in one place.

## Rules

- [theme-colors.text-contrast] Give text a contrast of at least 4.5:1 against its background, or 3:1 if it is large. Source: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html verified: 2026-12
- [theme-colors.control-contrast] Give icons, input borders and state indicators at least 3:1 against the colours next to them. Source: https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html verified: 2026-12
- [theme-colors.not-color-alone] Show an error, a selection or a link with something besides colour, like text, an icon or an underline. Source: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html verified: 2026-12
- [theme-colors.color-scheme] Declare `color-scheme: light dark` when you support both, so that form controls and scrollbars follow the theme. Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color-scheme verified: 2026-12
- [theme-colors.light-dark] Use `light-dark(light, dark)` for token values only together with `color-scheme`, which decides which of the two applies. Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/light-dark verified: 2026-12
- [theme-colors.forced-colors] Don't draw a border or a focus ring with `box-shadow` alone: in forced colours mode it is set to `none`. Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/forced-colors verified: 2026-12
- [theme-colors.accent-color] Tint native checkboxes, radio buttons, sliders and progress bars with `accent-color` before you rebuild them. Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/accent-color verified: 2026-12

## Tokens for two themes

```css
:root {
  color-scheme: light dark;
  --surface: light-dark(#ffffff, #17171a);
  --text: light-dark(#1c1c21, #f1f1f4);
  --accent: light-dark(#1f4fbf, #9db8ff);
}
body { color: var(--text); background: var(--surface); accent-color: var(--accent); }
```

## Done when

- You measured each pair of text and surface in both themes.
- Scrollbars and inputs are dark in the dark theme.
- In forced colours mode, every control still has an edge and a visible focus.
