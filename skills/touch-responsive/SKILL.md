---
name: touch-responsive
description: Implementation rules for touch targets, hover on touch screens, notches, mobile browser bars and narrow widths. Use when a page has to work on phones and tablets or behaves differently there.
---

# Touch and small screens

Ask what the device can do, not which device it is. A laptop can have a touch screen and a tablet can have a mouse.

## Rules

- [touch-responsive.target-size] Make pointer targets at least 24 by 24 CSS pixels, or leave enough space around smaller ones. Source: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html verified: 2026-12
- [touch-responsive.hover-media] Put hover effects inside `@media (hover: hover)`: many phones only imitate hover after a long tap. Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/hover verified: 2026-12
- [touch-responsive.dynamic-viewport] Use `100svh` or `100dvh` instead of `100vh` for full-height parts, because mobile browsers show and hide their toolbars. Source: https://web.dev/blog/viewport-units verified: 2026-12
- [touch-responsive.safe-area] Add `env(safe-area-inset-bottom)` and its siblings to the padding of bars at the edge of the screen. Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/env verified: 2026-12
- [touch-responsive.touch-action] Set `touch-action: manipulation` on controls that people tap quickly, to switch off double-tap zoom there and keep pinch zoom. Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/touch-action verified: 2026-12
- [touch-responsive.keep-zoom] Never write `user-scalable=no` in the viewport tag: it stops people with low vision from zooming. Source: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport verified: 2026-12
- [touch-responsive.scroll-chaining] Set `overscroll-behavior: contain` on a drawer or a list that scrolls, so that the page behind it stays where it is. Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overscroll-behavior verified: 2026-12
- [touch-responsive.reflow] Lay out content so that it needs no sideways scrolling at a width of 320 CSS pixels. Source: https://www.w3.org/WAI/WCAG22/Understanding/reflow.html verified: 2026-12
- [touch-responsive.act-on-up] Run an action on `click`, not on `pointerdown`, so that people can slide off a control to cancel. Source: https://www.w3.org/WAI/WCAG22/Understanding/pointer-cancellation.html verified: 2026-12

## A bar at the bottom of the screen

```css
.bar {
  position: sticky;
  inset-block-end: 0;
  padding: 0.75rem 1rem calc(0.75rem + env(safe-area-inset-bottom, 0px));
}
@media (hover: hover) { .bar button:hover { background: var(--hover); } }
```

On iPhones this also needs `viewport-fit=cover` in the viewport tag.

## Done when

- Nothing important is behind the browser bar or the home indicator.
- After a tap, no button stays in its hover colour.
- The page has no sideways scrollbar at 320 pixels.
