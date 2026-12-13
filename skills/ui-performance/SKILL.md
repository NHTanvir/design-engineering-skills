---
name: ui-performance
description: Implementation rules for layout shift, hero images, lazy loading, long lists and slow clicks. Use when a page jumps while loading, shows its main image late or reacts slowly.
---

# UI performance

Measure first, on a slow phone or with a throttled CPU. Then fix the largest number.

## Rules

- [ui-performance.media-dimensions] Set `width` and `height` on images and videos, or reserve the space with `aspect-ratio`, so that nothing jumps when they load. Source: https://web.dev/articles/optimize-cls verified: 2026-12
- [ui-performance.shift-budget] Keep the Cumulative Layout Shift of a page at 0.1 or less for three out of four page loads. Source: https://web.dev/articles/cls verified: 2026-12
- [ui-performance.hero-priority] Set `fetchpriority="high"` on the one image that is the largest thing on the first screen. Source: https://web.dev/articles/optimize-lcp verified: 2026-12
- [ui-performance.hero-not-lazy] Don't put `loading="lazy"` on images of the first screen, only on those further down. Source: https://web.dev/articles/lcp-lazy-loading verified: 2026-12
- [ui-performance.content-visibility] Give long sections below the first screen `content-visibility: auto` together with `contain-intrinsic-size`, so that the scrollbar doesn't jump. Source: https://web.dev/articles/content-visibility verified: 2026-12
- [ui-performance.will-change] Use `will-change` as a last resort for a problem that you measured, and remove it when the change is over. Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/will-change verified: 2026-12
- [ui-performance.read-then-write] Read all sizes first and change styles after that: mixing both in a loop forces a new layout each time. Source: https://web.dev/articles/avoid-large-complex-layouts-and-layout-thrashing verified: 2026-12
- [ui-performance.interaction-budget] Show the next frame within 200 ms after a click, tap or key press. Source: https://web.dev/articles/inp verified: 2026-12
- [ui-performance.long-tasks] Split work that blocks the main thread for longer than 50 ms. Source: https://web.dev/articles/optimize-long-tasks verified: 2026-12

## Images

```html
<img src="hero.avif" width="1200" height="675" alt="..." fetchpriority="high">
<img src="third-section.avif" width="800" height="600" alt="..." loading="lazy">
```

```css
img { max-width: 100%; height: auto; }
```

The attributes give the ratio, the CSS gives the size.

## Done when

- Reloading with a slow network moves no text.
- The main image is not lazy and not a CSS background.
- You compared numbers before and after the change.
